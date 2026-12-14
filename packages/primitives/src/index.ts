/**
 * @booki-aui/primitives: the ui-sdk definition of Booki's controls, with its option
 * and state types and its pure helpers. No framework: render a definition
 * with the `createParts` of @ui-sdk/react, @ui-sdk/web, @ui-sdk/vue,
 * @ui-sdk/svelte or @ui-sdk/solid.
 *
 * Generic names that several controls share (`Options`, `Details`) are
 * exported from the layers under the control's name, e.g. `PeriodLockOptions`. Helpers
 * that share a name (`derive`, `EMPTY`, ...) are only on each control's own
 * entry, e.g. `@booki-aui/primitives/period-lock`.
 *
 * This entry is the same as `@booki-aui/primitives/base`: the controls every
 * industry can use. Accounting, auditing and sales have their own,
 * `@booki-aui/primitives/accounting`, `/auditing` and `/sales`.
 */

// Brings ui-sdk's public renderer types into the build, so the emitted
// declarations name them from "@ui-sdk/core/renderer" rather than inlining
// ui-sdk's private files.
import type {} from "@ui-sdk/core/renderer";

export * from "./base.js";
