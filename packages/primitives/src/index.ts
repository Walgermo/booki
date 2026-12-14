/**
 * @booki-aui/primitives: every Booki control's ui-sdk definition, with its option
 * and state types and its pure helpers. No framework: render a definition
 * with the `createParts` of @ui-sdk/react, @ui-sdk/web, @ui-sdk/vue,
 * @ui-sdk/svelte or @ui-sdk/solid.
 *
 * Generic names that several controls share (`Options`, `Details`) are
 * exported here under the control's name, e.g. `PeriodLockOptions`. Helpers
 * that share a name (`derive`, `EMPTY`, ...) are only on each control's own
 * entry, e.g. `@booki-aui/primitives/period-lock`.
 *
 * The same controls by domain: `@booki-aui/primitives/base` for every
 * industry, and `/accounting`, `/auditing` and `/sales` on top of it.
 */

// Brings ui-sdk's public renderer types into the build, so the emitted
// declarations name them from "@ui-sdk/core/renderer" rather than inlining
// ui-sdk's private files.
import type {} from "@ui-sdk/core/renderer";

export * from "./base.js";
export * from "./accounting.js";
export * from "./auditing.js";
export * from "./sales.js";
