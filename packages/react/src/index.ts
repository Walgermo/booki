/**
 * @booki-aui/react: every Booki control for React, with the agent's bridge.
 *
 * The same controls by domain: `@booki-aui/react/base` for every industry, and
 * `/accounting`, `/auditing` and `/sales` on top of it. Each control also has
 * its own entry, e.g. `@booki-aui/react/voucher-composer`.
 */

export * from "./base.js";
export * from "./accounting.js";
export * from "./auditing.js";
export * from "./sales.js";
// Two controls name a type ProposedChange: the root has kept the agent's
// proposal (agent-presence); the chart of accounts' own is on
// `@booki-aui/react/accounting` and `@booki-aui/react/chart-of-accounts`.
export type { ProposedChange } from "./base.js";
