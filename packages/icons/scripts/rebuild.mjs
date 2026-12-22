// One command after drawing or changing an icon: check the drawings in source/, build
// the SVGs from them, then write lib/ and COVERAGE.md. It needs nothing but the repository.
//
//   pnpm icons                                       check and write
//   pnpm --filter @booki-aui/icons rebuild --check   fail if a drawing breaks a rule or a file is out of date
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { compileAll, readStyle, staleFiles, writeAll } from "./drawing.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

try {
  const files = compileAll(root, readStyle(readFileSync(join(root, "..", "..", "icons.yaml"), "utf8")));
  const stale = check ? staleFiles(root, files) : writeAll(root, files);
  if (check && stale.length) throw new Error(`Out of date: ${stale.join(", ")}. Run: pnpm icons`);
  console.log(`${Object.keys(files).length} drawings checked, ${stale.length} SVG files changed.`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
try {
  execFileSync(process.execPath, [join(root, "scripts", "generate.mjs"), ...(check ? ["--check"] : [])], {
    stdio: "inherit",
  });
} catch {
  process.exit(1); // generate.mjs has said why
}
