/**
 * The server guards for the audit file: confirming a finding and signing a
 * level of a document. Both are a person's.
 */
import { signDocument, type SignableDocument, type SignoffLevel, type SignoffRules } from "./document-signoff.js";
import { confirmFinding, type Finding } from "./findings.js";
import type { Permission } from "./permissions.js";
import { guard, type GuardContext, type Verdict } from "./server-base.js";

/** Confirm an audit finding: a person's, recorded under their id. Warnings (`findingIssues`) do not refuse it. */
export function guardConfirmFinding(context: GuardContext, input: { finding: Finding; at: string }): Verdict<Finding> {
  return guard(context, "finding.confirm", () => confirmFinding(input.finding, context.actor!.id, input.at));
}

const SIGNOFF_PERMISSION = {
  performed: "audit.prepare",
  reviewed: "audit.review",
  approved: "audit.sign-off",
} as const satisfies Record<SignoffLevel, Permission>;

/**
 * Sign a level of a document: a person's, recorded under their id. `blockOpenPoints` refuses it while points are open
 * (default: they go with the signature). An agent is refused at every level.
 */
export function guardSignDocument(
  context: GuardContext,
  input: { document: SignableDocument; level: SignoffLevel; at: string } & SignoffRules,
): Verdict<SignableDocument> {
  // An unknown level has no permission of its own: check the sign-off permission, and let signDocument name the level.
  const known = Object.prototype.hasOwnProperty.call(SIGNOFF_PERMISSION, input.level);
  const permission: Permission = known ? SIGNOFF_PERMISSION[input.level] : "audit.sign-off";
  const actor = context.actor;
  const name = actor?.name;
  return guard({ ...context, personOnly: [...(context.personOnly ?? []), permission] }, permission, () =>
    signDocument(input.document, input.level, { id: actor!.id, ...(name ? { name } : {}) }, input.at, {
      blockOpenPoints: input.blockOpenPoints,
    }),
  );
}
