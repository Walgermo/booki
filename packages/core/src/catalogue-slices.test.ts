import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { EN } from "./messages-en.js";

/**
 * The English catalogue is put together from one file per code prefix
 * (msg-<prefix>.ts), so a module loads only the sentences it can say. These
 * checks keep it that way: a new sentence goes in its prefix's file.
 */
const SRC = path.dirname(new URL(import.meta.url).pathname);
const slices = readdirSync(SRC).filter((name) => /^msg-[a-z-]+\.ts$/.test(name) && name !== "msg-check.ts");

describe("the catalogue's slices", () => {
  it("messages-en.ts holds no sentence of its own, only the slices", () => {
    const text = readFileSync(path.join(SRC, "messages-en.ts"), "utf8");
    expect(text.match(/^ {2}"[^"]+":/gm) ?? []).toEqual([]);
  });

  it("every slice holds one prefix's codes, and together they are the catalogue", () => {
    const seen = new Set<string>();
    for (const name of slices) {
      // Only the English objects: a slice may also carry its Norwegian twin.
      const english = [
        ...readFileSync(path.join(SRC, name), "utf8").matchAll(/^export const \w+_EN = \{\n([\s\S]*?)^\}/gm),
      ]
        .map((m) => m[1]!)
        .join("\n");
      const codes = [...english.matchAll(/^ {2}"([^"]+)":/gm)].map((m) => m[1]!);
      const prefixes = new Set(codes.map((code) => code.split(".")[0]));
      // The older slices predate the rule: amount, table and agent input carry one domain under two prefixes.
      if (!["msg-amount.ts", "msg-agent-input.ts", "msg-agent-status.ts", "msg-locale.ts"].includes(name)) {
        expect([...prefixes], name).toEqual([name.slice(4, -3).replace(/-more$/, "")]);
      }
      for (const code of codes) {
        expect(seen.has(code), `${code} is in two slices`).toBe(false);
        seen.add(code);
      }
    }
    for (const code of Object.keys(EN)) expect(seen.has(code), `${code} is in no slice`).toBe(true);
  });
});
