/**
 * @booki-aui/core/base: what every industry uses. Money, locale, periods,
 * tables, documents and sign-off, attachments, approval chains, roles and
 * permissions, and the message catalogue.
 *
 * Nothing here imports a domain (`@booki-aui/core/accounting`, `/audit`,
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
export * from "./messages.js";
export * from "./table.js";
export * from "./policy.js";
