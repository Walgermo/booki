import assert from "node:assert/strict";
import test from "node:test";
import { catalog, reactImport } from "../src/catalog.ts";
test("all component instructions resolve against the built package exports", async () => {
  const components = catalog.filter((item) => item.group === "React");
  assert.ok(components.length >= 66);
  for (const item of components) {
    const line = reactImport(item);
    const [, symbol, entry] = /^import \{ (\w+) \} from "([^"]+)"$/.exec(line);
    assert.equal(symbol, item.title);
    assert.ok(Object.hasOwn(await import(entry), symbol), line);
  }
});
