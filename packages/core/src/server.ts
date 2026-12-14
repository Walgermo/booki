/**
 * @booki-aui/core/server: every server guard. The general guard and what
 * every industry uses come from `@booki-aui/core/base/server`; the guards for
 * accounting, auditing and sales from `@booki-aui/core/accounting/server`,
 * `/auditing/server` and `/sales/server`. Import one of those to take only
 * what you use.
 */
export * from "./server-base.js";
export * from "./accounting-server.js";
export * from "./auditing-server.js";
export * from "./sales-server.js";
