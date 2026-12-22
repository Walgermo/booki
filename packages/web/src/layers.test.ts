import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The generated packages have the layers of @booki-aui/primitives. Vue, Svelte
 * and Solid have no test runner of their own, so their sources are read here.
 */
const PACKAGES = path.resolve(import.meta.dirname, "../..");
const DOMAINS = ["accounting", "auditing", "sales"] as const;
const LAYERS = ["base", ...DOMAINS] as const;
const FRAMEWORKS = ["web", "vue", "svelte", "solid"];

const read = (pkg: string, file: string) => readFileSync(path.join(PACKAGES, pkg, "src", `${file}.ts`), "utf8");

/** What a file loads: modules beside it, and modules of @booki-aui/primitives. */
function importsOf(pkg: string, file: string) {
  const local: string[] = [];
  const primitives: string[] = [];
  for (const m of read(pkg, file).matchAll(/^(?:import|export)(\s+type\b)?(?:[^;"]*?from)?\s*"([^"]+)"/gm)) {
    if (m[1]) continue;
    const specifier = m[2]!;
    if (specifier.startsWith("./")) local.push(specifier.slice(2).replace(/\.js$/, ""));
    else if (specifier === "@booki-aui/primitives") primitives.push("index");
    else if (specifier.startsWith("@booki-aui/primitives/")) primitives.push(specifier.split("/")[2]!);
  }
  return { local, primitives };
}

/** Every module of `pkg` a file reaches, and every primitives module on the way. */
function reach(pkg: string, file: string) {
  const local = new Set<string>();
  const primitives = new Set<string>();
  const queue = [file];
  while (queue.length) {
    const found = importsOf(pkg, queue.pop()!);
    found.primitives.forEach((module) => primitives.add(module));
    for (const next of found.local) {
      if (local.has(next)) continue;
      local.add(next);
      queue.push(next);
    }
  }
  return { local, primitives };
}

describe.each(FRAMEWORKS)("@booki-aui/%s's layers", (pkg) => {
  it("puts every module in one layer, and the root is the base", () => {
    const owner = new Map<string, string>();
    for (const layer of LAYERS) {
      for (const module of importsOf(pkg, layer).local) {
        expect(owner.get(module), `${module} is in ${owner.get(module)} and ${layer}`).toBeUndefined();
        owner.set(module, layer);
      }
    }
    const modules = readdirSync(path.join(PACKAGES, pkg, "src"))
      .filter((file) => file.endsWith(".ts") && !file.includes(".test."))
      .map((file) => file.replace(/\.ts$/, ""))
      .filter((file) => file !== "index" && !(LAYERS as readonly string[]).includes(file));
    expect([...owner.keys()].sort()).toEqual(modules.sort());
    // Only the line that re-exports the base: no name of its own, and no domain's.
    expect(importsOf(pkg, "index").local).toEqual(["base"]);
    expect(
      read(pkg, "index")
        .split("\n")
        .filter((line) => /^(import|export)\b/.test(line)),
    ).toEqual(['export * from "./base.js";']);
  });

  it("gives each control the layer its definition has in @booki-aui/primitives", () => {
    for (const layer of LAYERS) {
      const members = new Set(importsOf("primitives", layer).local);
      for (const module of importsOf(pkg, layer).local) {
        // The agent's bridge and cursor are no control; they belong to the base.
        if (module === "agent" || module === "agent-cursor") {
          expect(layer).toBe("base");
          continue;
        }
        for (const definition of importsOf(pkg, module).primitives) {
          expect(members.has(definition), `${module} is in ${layer}, but ${definition} is not`).toBe(true);
        }
      }
    }
  });

  it("keeps the base free of every domain", () => {
    const base = reach(pkg, "base");
    // On through primitives: what a base control's definition loads in turn.
    const primitives = new Set(base.primitives);
    for (const module of base.primitives) reach("primitives", module).local.forEach((next) => primitives.add(next));
    expect(primitives.has("index"), "base uses the whole of @booki-aui/primitives").toBe(false);
    for (const domain of DOMAINS) {
      for (const module of importsOf(pkg, domain).local)
        expect(base.local.has(module), `base reaches ${module}, which is ${domain}`).toBe(false);
      for (const module of [domain, ...importsOf("primitives", domain).local])
        expect(primitives.has(module), `base reaches primitives' ${module}, which is ${domain}`).toBe(false);
    }
  });

  it("has each layer in its package exports", () => {
    const { exports } = JSON.parse(readFileSync(path.join(PACKAGES, pkg, "package.json"), "utf8"));
    for (const layer of LAYERS)
      expect(exports[`./${layer}`]).toEqual({ types: `./dist/${layer}.d.ts`, default: `./dist/${layer}.js` });
  });
});

describe("importing @booki-aui/web", () => {
  // Imports some 250 modules once each: about 2 s, and 5.4 s measured under load, where the default limit is 5 s.
  it("registers the base's tags and no domain's", async () => {
    const root = await import("./index.js");
    expect(Object.keys(root).sort()).toEqual(Object.keys(await import("./base.js")).sort());
    expect(customElements.get("booki-data-table")).toBeDefined();
    expect(customElements.get("booki-agent-cursor")).toBeDefined();
    for (const tag of ["booki-voucher-composer", "booki-audit-findings", "booki-deal-pipeline"])
      expect(customElements.get(tag), `${tag} is registered`).toBeUndefined();
    await import("./accounting.js");
    expect(customElements.get("booki-voucher-composer")).toBeDefined();
  }, 60_000);
});
