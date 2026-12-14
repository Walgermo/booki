/**
 * @booki-aui/core: what every industry uses, the same as `@booki-aui/core/base`.
 *
 * A domain has an entry of its own: `@booki-aui/core/accounting`, `/auditing`
 * and `/sales`. `localize`, `BookiError` and the rest of the message catalogue
 * are in `@booki-aui/core/messages`. `layers.test.ts` fails when the root gives
 * anything the base does not.
 */
export * from "./base.js";
