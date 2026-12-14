import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import * as accounting from "./accounting.js";
import * as auditing from "./auditing.js";
import * as base from "./base.js";
import * as root from "./index.js";
import * as sales from "./sales.js";

/**
 * The React controls are in the same layers as @booki-aui/core and
 * @booki-aui/primitives: `base` for every industry, and accounting, auditing
 * and sales on top of it. The base never uses a domain, here, in primitives or
 * in core, so an app outside accounting takes none of it.
 */
const SRC = path.dirname(new URL(import.meta.url).pathname);
const CORE = path.join(SRC, "../../core/src");
const PRIMITIVES = path.join(SRC, "../../primitives/src");
const DOMAINS = ["accounting", "auditing", "sales"] as const;
type Layer = "base" | (typeof DOMAINS)[number];

/** What a file loads at run time: its own modules (relative to src) and other packages' entries. */
function importsOf(dir: string, file: string): { local: string[]; packages: string[] } {
  const tsx = path.join(dir, `${file}.tsx`);
  const text = readFileSync(existsSync(tsx) ? tsx : path.join(dir, `${file}.ts`), "utf8");
  const local: string[] = [];
  const packages: string[] = [];
  // `import type` and `export type` load nothing, so they are left out.
  for (const m of text.matchAll(/^(?:import|export)(\s+type\b)?(?:[^;"]*?from)?\s*"([^"]+)"/gm)) {
    if (m[1]) continue;
    const specifier = m[2]!;
    if (specifier.startsWith("."))
      local.push(path.posix.normalize(path.posix.join(path.posix.dirname(file), specifier.replace(/\.js$/, ""))));
    else packages.push(specifier);
  }
  return { local, packages };
}

/** Every module of this package a file reaches, and every other package's entry on the way. */
function reach(file: string): { local: Set<string>; packages: Set<string> } {
  const local = new Set<string>();
  const packages = new Set<string>();
  const queue = [file];
  while (queue.length) {
    const found = importsOf(SRC, queue.pop()!);
    found.packages.forEach((entry) => packages.add(entry));
    for (const next of found.local) {
      if (local.has(next)) continue;
      local.add(next);
      queue.push(next);
    }
  }
  local.delete(file);
  return { local, packages };
}

const members = (layer: Layer) => importsOf(SRC, layer).local;
const coreMembers = (layer: Layer) => importsOf(CORE, layer).local;
const primitivesMembers = (layer: Layer) => importsOf(PRIMITIVES, layer).local;

describe("the React controls' layers", () => {
  it("puts each control in one layer only", () => {
    const owner = new Map<string, Layer>();
    for (const layer of ["base", ...DOMAINS] as const) {
      for (const module of members(layer)) {
        expect(owner.get(module), `${module} is in ${owner.get(module)} and ${layer}`).toBeUndefined();
        owner.set(module, layer);
      }
    }
  });

  it("keeps the base free of every domain's controls", () => {
    const reached = reach("base").local;
    for (const domain of DOMAINS) {
      for (const module of members(domain)) {
        expect(reached.has(module), `base reaches ${module}, which is ${domain}`).toBe(false);
      }
    }
  });

  it("keeps the base free of every domain in core", () => {
    const entries = reach("base").packages;
    for (const domain of DOMAINS) {
      for (const module of coreMembers(domain)) {
        expect(
          entries.has(`@booki-aui/core/${module}`),
          `base uses @booki-aui/core/${module}, which is ${domain}`,
        ).toBe(false);
        expect(entries.has(`@booki-aui/core/${domain}`), `base uses @booki-aui/core/${domain}`).toBe(false);
      }
    }
    expect(entries.has("@booki-aui/core"), "base uses the whole of @booki-aui/core").toBe(false);
  });

  it("keeps the base free of every domain in primitives", () => {
    const entries = reach("base").packages;
    for (const domain of DOMAINS) {
      for (const module of primitivesMembers(domain)) {
        expect(
          entries.has(`@booki-aui/primitives/${module}`),
          `base uses @booki-aui/primitives/${module}, which is ${domain}`,
        ).toBe(false);
      }
      expect(entries.has(`@booki-aui/primitives/${domain}`), `base uses @booki-aui/primitives/${domain}`).toBe(false);
    }
    expect(entries.has("@booki-aui/primitives"), "base uses the whole of @booki-aui/primitives").toBe(false);
  });

  it("keeps the message catalogue and every domain's sentences out of the base", () => {
    // Static imports only: say.ts and booki-agent.ts fetch the catalogue when a Norwegian screen needs it.
    const coreReach = (files: string[]) => {
      const seen = new Set(files);
      const queue = [...files];
      while (queue.length) {
        for (const next of importsOf(CORE, queue.pop()!).local) {
          if (seen.has(next)) continue;
          seen.add(next);
          queue.push(next);
        }
      }
      return seen;
    };
    const slices = (reached: Set<string>) => [...reached].filter((module) => module.startsWith("msg-"));
    const shared = coreReach(["base"]);
    // "field." is every field's sentences, a name or a code as much as an account number.
    const owned = slices(coreReach([...DOMAINS])).filter((slice) => !shared.has(slice) && slice !== "msg-field");
    expect(owned).toContain("msg-voucher");
    const entries = [...reach("base").packages];
    for (const catalogue of ["messages", "msg"]) {
      expect(entries, "base loads the whole catalogue").not.toContain(`@booki-aui/core/${catalogue}`);
    }
    for (const slice of owned) {
      const entry = `@booki-aui/core/msg/${slice.slice("msg-".length)}`;
      expect(entries, `base loads ${entry}, which is a domain's`).not.toContain(entry);
    }
  });

  it("lets the base controls read only the base of a locale profile", () => {
    // A booking app gives the base alone (`BookiBaseLocale`): its controls must not lean on accounting's part.
    const types = readFileSync(path.join(CORE, "locale/types.ts"), "utf8");
    const block = (name: string) => types.slice(types.indexOf(`export type ${name} = {`)).split("\n};")[0]!;
    const sections = [...block("BookiAccountingLocale").matchAll(/^  (\w+)\??:/gm)]
      .map((m) => m[1]!)
      .filter((k) => k !== "copy");
    const words = [...block("BookiAccountingCopy").matchAll(/^  (\w+)\??:/gm)].map((m) => m[1]!);
    expect(sections).toContain("tax");
    expect(words).toContain("postVoucher");
    const read = new RegExp(`profile\\.(?:(${sections.join("|")})\\b|copy\\.(${words.join("|")})\\b)`);
    for (const file of ["base", ...reach("base").local]) {
      const tsx = path.join(SRC, `${file}.tsx`);
      const text = readFileSync(existsSync(tsx) ? tsx : path.join(SRC, `${file}.ts`), "utf8");
      const found = read.exec(text);
      expect(found?.[0], `${file} reads ${found?.[0]}, which is accounting's`).toBeUndefined();
    }
  });

  it("names each export in one layer", () => {
    const layers = { base, accounting, auditing, sales };
    const seen = new Map<string, string>();
    for (const [layer, entry] of Object.entries(layers)) {
      for (const name of Object.keys(entry)) {
        expect(seen.get(name), `${name} is in ${seen.get(name)} and ${layer}`).toBeUndefined();
        seen.set(name, layer);
      }
    }
  });

  it("gives the root exactly the base", () => {
    expect(Object.keys(root).sort()).toEqual(Object.keys(base).sort());
    // The types too: the root may re-export nothing but the base.
    const source = readFileSync(path.join(SRC, "index.ts"), "utf8");
    expect([...source.matchAll(/^export [^\n]*/gm)].map(String)).toEqual(['export * from "./base.js";']);
  });
});
