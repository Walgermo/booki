/**
 * Which layer a control belongs to, read from the barrels in
 * @booki-aui/primitives (`src/base.ts`, `accounting.ts`, `auditing.ts`,
 * `sales.ts`). The framework packages are generated from this, so a control has
 * its layer in one place only: move it there and regenerate.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const primitives = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../packages/primitives/src");

/** What each layer's entry says about itself, in every framework package. */
export const LAYERS = {
  base: "the controls every industry can use, and the agent's bridge. It takes no control from a domain.",
  accounting: "the accounting controls: vouchers, ledgers, invoices, payments, bank, VAT and the close.",
  auditing: "the auditing controls: workpapers, findings, evidence, attestation and client requests.",
  sales: "the sales controls: the pipeline, activity, funnel, forecast and recurring revenue.",
};

/** The layer of each primitives module: `amount-field` → `base`. */
function moduleLayers() {
  const owner = new Map();
  for (const layer of Object.keys(LAYERS)) {
    const source = readFileSync(path.join(primitives, `${layer}.ts`), "utf8");
    for (const [, module] of source.matchAll(/from "\.\/([\w-]+)\.js"/g)) {
      const other = owner.get(module);
      if (other && other !== layer) throw new Error(`primitives' ${module} is in both ${other} and ${layer}.`);
      owner.set(module, layer);
    }
  }
  return owner;
}

/**
 * The controls in their layers: `{ base: [...], accounting: [...], … }`. A
 * control whose definition is in no barrel stops the generator, so a new one
 * cannot be left out of the entries in silence.
 */
export function inLayers(controls) {
  const owner = moduleLayers();
  const layers = Object.fromEntries(Object.keys(LAYERS).map((layer) => [layer, []]));
  for (const control of controls) {
    const layer = owner.get(control.module);
    if (!layer) {
      throw new Error(
        `${control.stem} is in no layer. Export ./${control.module}.js from one of packages/primitives/src/{${Object.keys(LAYERS).join(",")}}.ts.`,
      );
    }
    layers[layer].push(control);
  }
  return layers;
}
