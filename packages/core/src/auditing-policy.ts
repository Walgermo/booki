import { permissionsMessages } from "./msg-permissions.js";
import { basePolicy, definePolicy } from "./policy.js";

/**
 * Auditing's permissions, the separations of duty on an engagement, and the
 * auditor, partner and quality reviewer roles to start from.
 */
export const auditingPolicy = /* @__PURE__ */ definePolicy({
  domain: "auditing",
  uses: [basePolicy],
  permissions: {
    "audit.prepare": { description: "Prepare work on the audit file." },
    "audit.sign-off": { personOnly: true, description: "Sign off work on the audit file." },
    "audit.review": { personOnly: true, description: "Review work someone else prepared (gjennomgått)." },
    "audit.conclude": {
      personOnly: true,
      description: "Conclude an area or the engagement (the partner's, godkjent).",
    },
    "audit.eqcr": { personOnly: true, description: "The engagement quality control review (EQCR)." },
    "audit.freeze": { personOnly: true, description: "Freeze the file or an extract: nothing changes after." },
    "finding.raise": { description: "Raise or edit a draft audit finding." },
    "finding.confirm": { personOnly: true, description: "Stand behind a finding (a person's judgment)." },
    "finding.withdraw": {
      personOnly: true,
      description: "Take a finding back, with a reason (a person's judgment).",
    },
    "request.draft": { description: "Draft a request to the client." },
    "request.send": {
      personOnly: true,
      description: "Send a request or a reminder to the client: a message outside the firm.",
    },
    "request.decide": { personOnly: true, description: "Judge whether the client's answer is sufficient." },
  },
  duties: [
    {
      first: "audit.prepare",
      second: "audit.review",
      reason: permissionsMessages.msg("permissions.duty.prepare-review"),
    },
    { first: "audit.prepare", second: "audit.eqcr", reason: permissionsMessages.msg("permissions.duty.eqcr") },
    { first: "audit.review", second: "audit.eqcr", reason: permissionsMessages.msg("permissions.duty.eqcr") },
    { first: "audit.conclude", second: "audit.eqcr", reason: permissionsMessages.msg("permissions.duty.eqcr") },
  ],
  roles: [
    {
      id: "auditor",
      name: "Auditor",
      permissions: [
        "audit.prepare",
        "audit.sign-off",
        "audit.review",
        "finding.raise",
        "request.draft",
        "request.send",
        "request.decide",
      ],
    },
    {
      id: "partner",
      name: "Partner",
      permissions: [
        "audit.review",
        "audit.sign-off",
        "audit.conclude",
        "audit.freeze",
        "finding.raise",
        "finding.confirm",
        "finding.withdraw",
        "request.draft",
        "request.send",
        "request.decide",
      ],
    },
    { id: "eqcr", name: "Quality reviewer", permissions: ["audit.eqcr"] },
  ],
});
