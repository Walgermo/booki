import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** What this example may use: Booki's base, and the look. No accounting, auditing or sales. */
const BASE = new Set([
  "@booki-aui/core",
  "@booki-aui/core/base",
  "@booki-aui/core/server",
  "@booki-aui/core/base/server",
  "@booki-aui/react",
  "@booki-aui/react/base",
  "@booki-aui/styles",
]);

const root = path.resolve(__dirname, "..");
const folders = ["app", "components", "lib", "test"];
const files = folders.flatMap((folder) =>
  readdirSync(path.join(root, folder), { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(tsx?|css)$/.test(file))
    .map((file) => path.join(folder, file)),
);

/** Every Booki entry a file imports, statically or not: `from "…"`, `import("…")`, `import "…"`, `@import "…"`. */
const entriesOf = (source: string) =>
  [...source.matchAll(/(?:from|import)\s*\(?\s*["'](@booki-aui\/[^"']+)["']/g)].map((match) => match[1]!);

describe("the workshop uses Booki's base alone", () => {
  it("imports no domain, and no entry beside the base", () => {
    const outside = files.flatMap((file) =>
      entriesOf(readFileSync(path.join(root, file), "utf8"))
        .filter((entry) => !BASE.has(entry))
        .map((entry) => `${file}: ${entry}`),
    );
    expect(outside).toEqual([]);
  });

  it("reads the imports it checks", () => {
    const found = new Set(files.flatMap((file) => entriesOf(readFileSync(path.join(root, file), "utf8"))));
    for (const entry of ["@booki-aui/core", "@booki-aui/core/server", "@booki-aui/react", "@booki-aui/styles"]) {
      expect(found).toContain(entry);
    }
    const domain = ["@booki-aui", "react", "accounting"].join("/");
    for (const line of [`import { X } from "${domain}";`, `await import("${domain}")`, `import "${domain}";`]) {
      expect(entriesOf(line)).toEqual([domain]);
    }
  });
});
