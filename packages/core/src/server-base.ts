/**
 * The same rules the screen enforces, for your API.
 *
 * The controls refuse what a role may not do and what the books do not allow,
 * but a browser is not a security boundary: anything can call your API. Run
 * every write through one of these guards on the server, with the actor your
 * own sign-in established (never one the request says it is). Each guard
 * answers with a verdict you can send straight back: the HTTP status, a stable
 * code and the same sentence the control showed, in English or Norwegian.
 *
 * Order of checks, for every action:
 *   1. Signed in?                                   401
 *   2. A person's decision, and the actor an agent? 403
 *   3. Role allows it, in this entity?              403
 *      And, for an agent acting for someone, theirs? 403 (with `personOf`)
 *   4. Separation of duties against what they did?  403
 *   5. A reason given, where one is required?       422
 *   6. The books allow it (balance, period, approvals, readiness)? 409 or 422
 *
 * Where the books are a matter of professional judgment (an audit file, say),
 * use `advise` instead of `guard`: steps 1 to 5 still refuse, and step 6 comes
 * back as warnings for the person to weigh.
 *
 * Framework-free: plain data in, plain data out. Works in Node, edge runtimes,
 * Deno and Bun.
 */
export { type AgentClaims, type AgentGrant, issueAgentToken, verifyAgentToken } from "./agent-token.js";
import { assertApproved, decide, type ApprovalDecision, type ApprovalLevel, type ApprovalRequest } from "./approval.js";
import { localize, msgIn, type MessageLanguage } from "./messages.js";
import { BookiError, isBookiError, msg } from "./msg.js";
import {
  STANDARD_DUTY_RULES,
  STANDARD_ROLES,
  DutyRefusal,
  assertCan,
  can,
  type Actor,
  type Deed,
  type DutyRule,
  type Permission,
  type Role,
} from "./permissions.js";
import type { Policy } from "./policy.js";

/**
 * Who is calling, as your sign-in established it. An agent gets its own
 * credential and comes here as `kind: "agent"`; `onBehalfOf` is the person
 * whose session started it. It is recorded, the duty rules count it, and with
 * `personOf` in the context the person's own roles limit what the agent may do.
 */
export type ServerActor = Actor & {
  kind: "person" | "agent";
  onBehalfOf?: string;
  /** For an agent: the client it came through (an MCP client, your workflow), for the audit trail. */
  clientId?: string;
  /** For an agent: the grant or token the person gave it, for the audit trail. */
  grantId?: string;
};

export type GuardContext = {
  actor?: ServerActor;
  /** Your roles. Default: the policy's, or `STANDARD_ROLES`. */
  roles?: Role[];
  /** The company the request is for. An actor limited to other entities is refused. */
  entity?: string;
  /** The engagement, case or project: the actor's roles there (`scopes`) count too. */
  scope?: string;
  /** Why, in the actor's words. Kept with the decision. */
  reason?: string;
  /** Refuse unless `reason` has at least this many characters (withdrawing a sign-off, say). */
  minReason?: number;
  /**
   * The permissions, person-only decisions, duty rules and roles your app uses,
   * from `definePolicy` and `combinePolicies`. Given, its roles and duty rules
   * replace `STANDARD_ROLES` and `STANDARD_DUTY_RULES`, so an app takes no
   * other domain's, and its person-only permissions are added to
   * `PERSON_ONLY`, which always holds: a policy can make more decisions a
   * person's, never fewer. `roles`, `dutyRules` and `personOnly` below still
   * apply on top of it.
   */
  policy?: Policy<string>;
  /** Your own permissions that only a person may use, added to `PERSON_ONLY` and the policy's. */
  personOnly?: Permission[];
  /**
   * The person an agent acts for (`actor.onBehalfOf`), with their roles as they
   * are now. Give it, and an agent may only do what that person may do: an id
   * it does not know is refused, and so is a permission or entity the person
   * lacks. Without it `onBehalfOf` is recorded and counts for the duty rules,
   * but the person's roles are not checked.
   */
  personOf?: (id: string) => Actor | undefined;
  /**
   * Permissions an agent has by the company's own rule rather than the person's
   * (approving invoices under a limit, say): `personOf` is not asked for these.
   */
  agentOwn?: Permission[];
  /** What has already been done to this item, and by whom, for the duty rules. */
  deeds?: Deed[];
  /** Default: the policy's, or `STANDARD_DUTY_RULES`. Pass `[]` to switch them off. */
  dutyRules?: DutyRule[];
  /** Language of the refusal sentence. Default: English. */
  locale?: MessageLanguage;
};

export type Refusal = {
  ok: false;
  status: 401 | 403 | 409 | 422;
  /** Stable, for your client and your logs. */
  code: string;
  /** One sentence a person or an agent can act on. */
  message: string;
  /** Every problem, where the rule found several. */
  issues?: string[];
};

export type Verdict<T> = { ok: true; value: T; actor: string } | Refusal;

/** What `advise` answers: allowed, with what the books say against it, if anything. */
export type Advice<T> = { ok: true; value: T | undefined; actor: string; warnings: string[] } | Refusal;

/**
 * Decisions that stay with people, whatever an agent's role says: approving,
 * signing off, finalizing, releasing, closing and submitting.
 */
export const PERSON_ONLY: readonly Permission[] = [
  "audit.review",
  "audit.conclude",
  "audit.eqcr",
  "audit.freeze",
  "approval.decide",
  "supplier-invoice.approve",
  "expense.approve",
  "payment.approve",
  "payment.release",
  "reconciliation.approve",
  "period.close",
  "period.adjust-closed",
  "close.sign-off",
  "invoice.finalize",
  "vat.submit",
  "asset.dispose",
  "audit.sign-off",
  "finding.confirm",
  "finding.withdraw",
  "request.send",
  "request.decide",
  "deal.close",
];

/** How an actor appears in the audit trail: `agent:bookkeeper` or the person's id. */
export const actorLabel = (actor: ServerActor) => (actor.kind === "agent" ? `agent:${actor.id}` : actor.id);

/**
 * The deed to record for what an actor just did, for later duty checks: it
 * names the agent's label and whose session it ran in, so the person cannot
 * review what their own agent prepared.
 */
export function actorDeed(actor: ServerActor, permission: Permission): Deed {
  return { actorId: actorLabel(actor), permission, ...(actor.onBehalfOf ? { onBehalfOf: actor.onBehalfOf } : {}) };
}

/** Everything the audit trail should keep about who acted: the label, the kind, and for an agent whose session, client and grant. */
export function actorRecord(actor: ServerActor): {
  actor: string;
  kind: ServerActor["kind"];
  onBehalfOf?: string;
  clientId?: string;
  grantId?: string;
} {
  return {
    actor: actorLabel(actor),
    kind: actor.kind,
    ...(actor.onBehalfOf ? { onBehalfOf: actor.onBehalfOf } : {}),
    ...(actor.clientId ? { clientId: actor.clientId } : {}),
    ...(actor.grantId ? { grantId: actor.grantId } : {}),
  };
}

function statusOf(code: string): Refusal["status"] {
  if (code === "permissions.signed-out") return 401;
  if (code === "server.reason-required") return 422;
  if (code.startsWith("permissions.") || code.startsWith("server.")) return 403;
  if (
    /^(period\.|approval\.(waiting|rejected)|batch\.already|invoice\.(not-editable|number-used)|close\.)/.test(code)
  ) {
    return 409;
  }
  return 422;
}

function refuse(error: unknown, locale: MessageLanguage | undefined): Refusal {
  if (isBookiError(error)) {
    const issues = Array.isArray(error.params.issues) ? (error.params.issues as unknown[]).map(String) : undefined;
    return {
      ok: false,
      status: statusOf(error.code),
      code: error.code,
      message: locale && locale !== "en" ? msgIn(locale, error.code, error.params) : error.message,
      ...(issues
        ? { issues: locale && locale !== "en" ? issues.map((issue) => localize(issue, locale)) : issues }
        : {}),
    };
  }
  if (error instanceof DutyRefusal) {
    return {
      ok: false,
      status: 403,
      code: "permissions.duty",
      message: locale && locale !== "en" ? localize(error.message, locale) : error.message,
    };
  }
  // Your own rule's refusal: its sentence goes back as it is.
  if (error instanceof RuleRefusal) return { ok: false, status: 422, code: "server.rule", message: error.message };
  // Anything else (a database error, a bug) is not a refusal, and its message
  // can hold hosts and user names: rethrow it for your error handling.
  throw error;
}

/**
 * Throw it from a rule of your own to refuse with a sentence of yours: the
 * guard answers 422 `server.rule` with it. Any other error a rule throws is
 * rethrown, so a database error never reaches the caller as a message.
 */
export class RuleRefusal extends Error {
  override name = "RuleRefusal";
}

/**
 * The general guard: may this actor do `permission`, and does `rule` pass?
 * Each domain's guards (`guardPostVoucher` in `@booki-aui/core/accounting/server`
 * and the rest) are this with the right rule filled in; use it
 * directly for your own actions.
 */
export function guard<T>(context: GuardContext, permission: Permission, rule: () => T): Verdict<T> {
  try {
    admit(context, permission);
    return { ok: true, value: rule(), actor: actorLabel(context.actor!) };
  } catch (error) {
    return refuse(error, context.locale);
  }
}

/**
 * Like `guard`, for actions where the books are a matter of judgment: who may
 * act is still enforced (signed in, a person's decision, role, duties, reason),
 * but what `rule` finds against it comes back as `warnings` instead of a
 * refusal, and `value` is undefined when the rule threw. The person decides.
 */
export function advise<T>(context: GuardContext, permission: Permission, rule: () => T): Advice<T> {
  try {
    admit(context, permission);
  } catch (error) {
    return refuse(error, context.locale);
  }
  const actor = actorLabel(context.actor!);
  try {
    return { ok: true, value: rule(), actor, warnings: [] };
  } catch (error) {
    const found = refuse(error, context.locale);
    // Only the books' own objections become warnings; anything about who may act still refuses.
    if (found.status === 409 || found.status === 422) {
      return { ok: true, value: undefined, actor, warnings: found.issues?.length ? found.issues : [found.message] };
    }
    return found;
  }
}

/** Steps 1 to 5: who may act, and why. Throws a BookiError when not. */
function admit(context: GuardContext, permission: Permission): void {
  const { policy } = context;
  const {
    actor,
    roles = policy ? policy.roles : STANDARD_ROLES,
    entity,
    scope,
    deeds,
    dutyRules = policy ? policy.dutyRules : STANDARD_DUTY_RULES,
    reason,
    minReason,
  } = context;
  // Fail closed: an actor whose kind is neither a person nor an agent is refused outright.
  if (actor && actor.kind !== "person" && actor.kind !== "agent") {
    throw new BookiError("server.unknown-kind", { kind: String((actor as { kind?: unknown }).kind) });
  }
  const personOnly =
    PERSON_ONLY.includes(permission) ||
    (policy?.personOnly ?? []).includes(permission) ||
    (context.personOnly ?? []).includes(permission);
  if (actor?.kind === "agent" && personOnly) {
    // Who to ask: a role the refused agent holds is no answer for the reader, unless a person
    // can hold it too. When every able role is also the agent's, name them all.
    const all = roles.filter((role) => role.permissions.includes(permission));
    const forPeople = all.filter((role) => !actor.roles.includes(role.id));
    const able = (forPeople.length ? forPeople : all).map((role) => role.name);
    throw new BookiError("server.person-only", {
      permission: String(permission),
      roles: able.join(", ") || msg("permissions.none-defined"),
    });
  }
  assertCan(actor, roles, permission, { entity, scope, deeds, dutyRules });
  // An agent never does more than the person it acts for could have done.
  if (actor?.kind === "agent" && actor.onBehalfOf !== undefined && context.personOf) {
    if (!(context.agentOwn ?? []).includes(permission)) {
      const person = context.personOf(actor.onBehalfOf);
      if (!person || person.id !== actor.onBehalfOf) {
        throw new BookiError("server.delegation-unknown", {
          agent: String(actor.id),
          person: String(actor.onBehalfOf),
        });
      }
      if (entity && person.entities && !person.entities.includes(entity)) {
        throw new BookiError("server.delegation-entity", {
          agent: String(actor.id),
          person: String(person.id),
          entity: String(entity),
        });
      }
      if (!can(person, roles, permission, { scope })) {
        // The roles a person could hold: an agent's own roles are not an answer for them.
        const all = roles.filter((role) => role.permissions.includes(permission));
        const forPeople = all.filter((role) => !actor.roles.includes(role.id));
        const able = (forPeople.length ? forPeople : all).map((role) => role.name);
        throw new BookiError("server.delegation", {
          agent: String(actor.id),
          person: String(person.id),
          permission: String(permission),
          roles: able.join(", ") || msg("permissions.none-defined"),
        });
      }
    }
  }
  if (minReason && String(reason ?? "").trim().length < minReason) {
    throw new BookiError("server.reason-required", { min: minReason });
  }
}

/** Record an approval decision. A person's, at the level the chain is waiting for. */
export function guardDecideApproval(
  context: GuardContext,
  input: {
    chain: ApprovalLevel[];
    request: ApprovalRequest;
    decision: ApprovalDecision["decision"];
    at: string;
    note?: string;
  },
): Verdict<ApprovalRequest> {
  return guard(context, "approval.decide", () =>
    decide(input.chain, input.request, {
      approverId: context.actor!.id,
      decision: input.decision,
      at: input.at,
      ...(input.note ? { note: input.note } : {}),
    }),
  );
}

/** Act on something that needs approval first (pay it, post it): only once the chain is through. */
export function guardApproved(
  context: GuardContext,
  permission: Permission,
  input: { chain: ApprovalLevel[]; request: ApprovalRequest },
): Verdict<ApprovalRequest> {
  return guard(context, permission, () => {
    assertApproved(input.chain, input.request);
    return input.request;
  });
}

/**
 * A verdict as an HTTP answer, for any framework:
 * `const { status, body } = toHttp(verdict); return Response.json(body, { status })`.
 */
export function toHttp<T>(verdict: Verdict<T>): { status: number; body: HttpBody<T> } {
  if (verdict.ok) return { status: 200, body: { ok: true, actor: verdict.actor, value: verdict.value } };
  const { status, ...body } = verdict;
  return { status, body };
}

/** What `toHttp` answers with: the value on success, `{ ok: false, code, message, issues? }` on a refusal. */
export type HttpBody<T> = { ok: true; actor: string; value: T } | Omit<Refusal, "status">;

/**
 * Run inside the host's transaction, after locking the record. Bind the receipt
 * to the authenticated actor, scope, operation, request ID and payload. Check
 * access even on replay. Only the host supplies currentVersion and the receipt.
 * Persist the successful result and receipt together before replying.
 */
export function guardSave<T>(
  context: GuardContext,
  permission: Permission,
  transaction: { expectedVersion: string; currentVersion: string; receipt?: T },
  write: () => T,
): Verdict<T> {
  const admitted = guard(context, permission, () => true);
  if (!admitted.ok) return admitted;
  if (transaction.receipt !== undefined) return { ...admitted, value: transaction.receipt };
  if (!transaction.currentVersion || transaction.currentVersion !== transaction.expectedVersion)
    return {
      ok: false,
      status: 409,
      code: "save.stale",
      message:
        context.locale === "nb"
          ? "Oppføringen er endret. Last inn på nytt."
          : "The record changed. Reload before retrying.",
    };
  try {
    return { ...admitted, value: write() };
  } catch (error) {
    return refuse(error, context.locale);
  }
}
