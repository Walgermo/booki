import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import * as accounting from "./accounting.js";
import * as auditing from "./auditing.js";
import * as base from "./base.js";
import * as everything from "./index.js";
import * as messages from "./messages.js";
import * as sales from "./sales.js";
import * as accountingServer from "./accounting-server.js";
import * as auditingServer from "./auditing-server.js";
import * as salesServer from "./sales-server.js";
import * as baseServer from "./server-base.js";
import * as server from "./server.js";

/**
 * Core is in layers: `base` for every industry, and a domain on top of it for
 * each of accounting, auditing and sales. A domain may use the base; the base
 * never uses a domain, so an app outside accounting takes none of it.
 */
const SRC = path.dirname(new URL(import.meta.url).pathname);
const LAYERS = { base: "base.ts", accounting: "accounting.ts", auditing: "auditing.ts", sales: "sales.ts" } as const;

/**
 * The modules a file imports or re-exports at run time, as paths relative to
 * src (without `.ts`). `import type` and `export type` load nothing, so they
 * are left out.
 */
function importsOf(file: string): string[] {
  const text = readFileSync(path.join(SRC, `${file}.ts`), "utf8");
  return [...text.matchAll(/^(?:import|export)(\s+type\b)?[^;]*?from "(\.{1,2}\/[^"]+)\.js"/gm)]
    .filter((m) => !m[1])
    .map((m) => path.posix.normalize(path.posix.join(path.posix.dirname(file), m[2]!)));
}

/** Every module a file reaches through its imports, itself left out. */
function reach(file: string): Set<string> {
  const seen = new Set<string>();
  const queue = [file];
  while (queue.length) {
    for (const next of importsOf(queue.pop()!)) {
      if (seen.has(next)) continue;
      seen.add(next);
      queue.push(next);
    }
  }
  seen.delete(file);
  return seen;
}

const members = (layer: keyof typeof LAYERS) => importsOf(LAYERS[layer].slice(0, -3));

describe("core's layers", () => {
  it("puts each module in one layer only", () => {
    const owner = new Map<string, string>();
    for (const layer of Object.keys(LAYERS) as (keyof typeof LAYERS)[]) {
      for (const module of members(layer)) {
        expect(owner.get(module), `${module} is in ${owner.get(module)} and ${layer}`).toBeUndefined();
        owner.set(module, layer);
      }
    }
  });

  it("keeps the base free of every domain", () => {
    const reached = reach("base");
    for (const domain of ["accounting", "auditing", "sales"] as const) {
      for (const module of members(domain)) {
        expect(reached.has(module), `base reaches ${module}, which is ${domain}`).toBe(false);
      }
    }
  });

  it("keeps the whole message catalogue out of the base", () => {
    const reached = reach("base");
    for (const catalogue of ["messages", "messages-en", "messages-nb", "msg"]) {
      expect(reached.has(catalogue), `base reaches ${catalogue}`).toBe(false);
    }
  });

  it("keeps the domains apart", () => {
    for (const domain of ["accounting", "auditing", "sales"] as const) {
      const reached = reach(domain);
      for (const other of (["accounting", "auditing", "sales"] as const).filter((d) => d !== domain)) {
        for (const module of members(other)) {
          expect(reached.has(module), `${domain} reaches ${module}, which is ${other}`).toBe(false);
        }
      }
    }
  });

  it("gives the root exactly what the layers give together, the standard policy and the messages", () => {
    const together = new Set([
      "standardPolicy",
      ...Object.keys(messages),
      ...Object.keys(base),
      ...Object.keys(accounting),
      ...Object.keys(auditing),
      ...Object.keys(sales),
    ]);
    expect(new Set(Object.keys(everything))).toEqual(together);
  });

  it("keeps the base server guard free of every domain", () => {
    const reached = reach("server-base");
    for (const domain of ["accounting", "auditing", "sales"] as const) {
      for (const module of members(domain)) {
        expect(reached.has(module), `server-base reaches ${module}, which is ${domain}`).toBe(false);
      }
    }
  });

  it("keeps each domain's server guards to that domain and the base", () => {
    for (const domain of ["accounting", "auditing", "sales"] as const) {
      const reached = reach(`${domain}-server`);
      for (const other of (["accounting", "auditing", "sales"] as const).filter((d) => d !== domain)) {
        for (const module of members(other)) {
          expect(reached.has(module), `${domain}-server reaches ${module}, which is ${other}`).toBe(false);
        }
      }
    }
  });

  it("gives @booki-aui/core/server exactly what the server layers give together", () => {
    const together = new Set([
      ...Object.keys(baseServer),
      ...Object.keys(accountingServer),
      ...Object.keys(auditingServer),
      ...Object.keys(salesServer),
    ]);
    expect(new Set(Object.keys(server))).toEqual(together);
  });
});
