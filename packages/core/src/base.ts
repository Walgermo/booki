/**
 * @booki-aui/core/base: what every industry uses. Money, locale, periods,
 * tables, documents and sign-off, attachments, approval chains, roles,
 * permissions and policies.
 *
 * It carries no message catalogue: each module brings only its own English
 * sentences. `localize`, `msgIn` and the Norwegian catalogue are in
 * `@booki-aui/core/messages`; `hasMessageCode` tells a Booki error by its code.
 *
 * Nothing here imports a domain (`@booki-aui/core/accounting`, `/auditing`,
 * `/sales`); `layers.test.ts` checks that.
 */
export * from "./digits.js";
export * from "./money.js";
export * from "./locale/index.js";
export * from "./period.js";
export * from "./approval.js";
export * from "./permissions.js";
export * from "./attachments.js";
export * from "./sheet-stack.js";
export * from "./document-signoff.js";
export * from "./document-blocks.js";
export { BookiMessageError, hasMessageCode } from "./msg-check.js";
export * from "./table.js";
export * from "./policy.js";

export * from "./save.js";
