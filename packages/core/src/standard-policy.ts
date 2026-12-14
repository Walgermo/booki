import { accountingPolicy } from "./accounting-policy.js";
import { auditingPolicy } from "./auditing-policy.js";
import { basePolicy, combinePolicies } from "./policy.js";
import { salesPolicy } from "./sales-policy.js";

/**
 * Every policy Booki ships, combined: base, accounting, auditing and sales.
 * It is what the server guard uses when you give it no `policy`, and what
 * `PERMISSIONS`, `PERSON_ONLY`, `STANDARD_ROLES` and `STANDARD_DUTY_RULES` hold.
 * An app in one domain passes its own, `combinePolicies(basePolicy, salesPolicy)`
 * say, so it takes no other domain's permissions.
 */
export const standardPolicy = /* @__PURE__ */ combinePolicies(
  basePolicy,
  accountingPolicy,
  auditingPolicy,
  salesPolicy,
);
