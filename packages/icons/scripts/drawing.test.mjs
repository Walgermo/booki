import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  compileAll,
  compileDrawing,
  lintDrawing,
  parseDrawing,
  readStyle,
  staleFiles,
  tracePath,
  writeAll,
} from "./drawing.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const style = readStyle(readFileSync(join(root, "..", "..", "icons.yaml"), "utf8"));
const svgs = (dir) => readdirSync(dir).filter((file) => file.endsWith(".svg"));

const BODY = '<circle cx="12" cy="12" r="9.25"/><circle cx="12" cy="12" r="9.25" data-role="silhouette"/>';
const svg = (inner, attrs = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"${attrs}>${inner}</svg>`;
const lint = (inner, attrs) => lintDrawing("sample", parseDrawing(svg(inner, attrs)), style).join("\n");

test("the command runs, and finds the drawings, the SVGs and lib/ in step", () => {
  const out = execFileSync(process.execPath, [join(root, "scripts", "rebuild.mjs"), "--check"], { encoding: "utf8" });
  assert.match(out, /drawings checked, 0 SVG files changed/);
});

test("the SVGs built from the drawings alone are the ones in the package, byte for byte", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "booki-icons-"));
  t.after(() => rmSync(dir, { recursive: true }));
  cpSync(join(root, "source"), join(dir, "source"), { recursive: true });
  const files = compileAll(dir, style);
  writeAll(dir, files);
  assert.deepEqual(svgs(dir).sort(), svgs(root).sort());
  for (const file of svgs(root))
    assert.equal(readFileSync(join(dir, file), "utf8"), readFileSync(join(root, file), "utf8"), file);

  // An edited SVG, and one whose drawing is gone, are found and put right.
  writeFileSync(join(dir, "bank.svg"), "<svg/>");
  writeFileSync(join(dir, "removed.svg"), "<svg/>");
  assert.deepEqual(staleFiles(dir, files), ["bank.svg", "removed.svg"]);
  writeAll(dir, files);
  assert.deepEqual(staleFiles(dir, files), []);
});

test("a filled icon is solid; any other has a tint under its lines", () => {
  const build = (attrs) => compileDrawing(parseDrawing(svg(BODY, attrs)), style);
  assert.match(build(' data-style="filled"'), /<g fill="currentColor"><circle/);
  assert.match(build(), /<g fill="currentColor" stroke="none" opacity="0\.2"><circle[^>]*\/><\/g><circle/);
  assert.doesNotMatch(build(), /data-/);
});

test("a drawing that keeps the rules has no problems", () => {
  assert.equal(lint(BODY), "");
});

test("each rule catches a drawing that breaks it", () => {
  assert.match(lint(`${BODY}<path d="M8 12h8" stroke="#f00"/>`), /sets stroke; a source holds geometry only/);
  assert.match(lint(BODY, ' fill="red"'), /<svg> sets fill/);
  assert.match(lint(`${BODY}<text x="4"/>`), /<text> 3 is not a shape/);
  assert.match(lint('<path d="M8 12h8"/>'), /nothing is tinted/);
  assert.match(lint('<path d="M8 12h8v4" data-role="silhouette"/>'), /not closed/);
  assert.match(lint(`${BODY}<path d="M1 12h8"/>`), /within 0\.25 of the edge/);
  assert.match(lint(`${BODY}<path d="M8 8l8 4"/>`), /a line at 27°/);
  assert.match(lint(`${BODY}<rect x="8" y="8" width="8" height="8" rx="3"/>`), /rx 3; the corners are 1\.5 or 1/);
  assert.match(lint(`${BODY}<path d="M8 8l8"/>`), /short of numbers/);
  assert.match(lint(BODY.replace("/>", ' data-role="shade"/>')), /unknown data-role "shade"/);
  assert.throws(() => parseDrawing(svg(`<g>${BODY}</g>`)), /only self-closed shapes/);
});

test("a waiver needs a rule and a reason", () => {
  const slanted = `${BODY}<path d="M8 8l8 4"/>`;
  assert.equal(lint(slanted, ' data-waive-angle="the slope is what the object looks like"'), "");
  assert.match(lint(slanted, ' data-waive-angle=""'), /needs a reason/);
  assert.match(lint(BODY, ' data-waive-colour="it looks better in red"'), /waives no rule/);
});

test("a path is measured where it goes, not at its control points", () => {
  const xs = (d) => tracePath(d).points.map(([x]) => x);
  assert.ok(Math.abs(Math.max(...xs("M12 4A8 8 0 0 1 12 20")) - 20) < 0.01);
  assert.ok(Math.abs(Math.max(...xs("M12 4a8 8 0 0116 0")) - 28) < 0.01); // flags written without spaces
  assert.ok(Math.max(...xs("M4 4C20 4 20 20 4 20")) < 16.01);
  assert.deepEqual(tracePath("m2 2 4 0v4z").points.at(-1), [2, 2]);
});
