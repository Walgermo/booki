import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import * as accounting from "./accounting.js";
import * as auditing from "./auditing.js";
import * as base from "./base.js";
import * as root from "./index.js";
import * as sales from "./sales.js";

/**
 * The controls are in the same layers as @booki-aui/core: `base` for every
 * industry, and accounting, auditing and sales on top of it. The base never
 * uses a domain, here or in core, so an app outside accounting takes none of it.
 */
const SRC = path.dirname(new URL(import.meta.url).pathname);
const CORE = path.join(SRC, "../../core/src");
const DOMAINS = ["accounting", "auditing", "sales"] as const;
type Layer = "base" | (typeof DOMAINS)[number];

/** What a file loads at run time: its own modules (relative to src) and other packages' entries. */
function importsOf(dir: string, file: string): { local: string[]; packages: string[] } {
  const text = readFileSync(path.join(dir, `${file}.ts`), "utf8");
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

describe("the controls' layers", () => {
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
