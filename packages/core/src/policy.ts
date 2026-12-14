import { permissionsMessages } from "./msg-permissions.js";
import type { DutyRule, Role } from "./permissions.js";

/**
 * Policies: what a domain lets people do, which of it only a person may do,
 * which two things one person may not both do, and the roles to start from.
 *
 * Each domain declares its own policy with `definePolicy`, and an app combines
 * the ones it uses with `combinePolicies` and hands the result to the server
 * guard (`GuardContext.policy`). A booking system, a clinic or a warehouse
 * declares its own permissions the same way, without taking accounting's
 * roles or duty rules.
 *
 * A policy can add decisions that only a person may take, never remove one:
 * Booki's own (`PERSON_ONLY`, from the Agent Contract) stay a person's
 * whatever a policy says.
 */

/** What a domain says about one permission. */
export type PermissionSpec = {
  /** Only a person may do it, whatever an agent's role says: approving, signing off, releasing. */
  personOnly?: boolean;
  /** What it lets someone do, for the people who set up roles. */
  description?: string;
  /**
   * The sentence the screen marks this decision with: `data-agent-confirm` on
   * a button of its own, or `data-person-only` on a decision button inside a
   * component with other agent actions. Only for a permission a person must use: give the
   * policy to `createBookiAgent({ policy })` in @booki-aui/react, or to
   * `registerPolicy` in @booki-aui/primitives/person-only, and the agent
   * refuses that step on screen just as the server guard refuses the permission.
   */
  confirm?: string;
};

export type Policy<P extends string = string> = {
  /** The domains this policy speaks for, in the order they were combined. */
  domains: string[];
  permissions: Record<P, PermissionSpec>;
  /** The permissions only a person may use. */
  personOnly: P[];
  /** The `confirm` sentences of those permissions, each once. */
  confirms: string[];
  dutyRules: DutyRule[];
  roles: Role[];
};

type PolicySpec<P extends string, U extends string> = {
  /** A short name for the domain, such as "accounting" or "booking". */
  domain: string;
  permissions: Record<P, PermissionSpec>;
  /** Policies whose permissions this one's duties and roles may name, such as `basePolicy`. */
  uses?: Policy<U>[];
  duties?: { first: NoInfer<P | U>; second: NoInfer<P | U>; reason: string }[];
  roles?: { id: string; name: string; permissions: NoInfer<P | U>[] }[];
};

/**
 * Declare a domain's policy. Its duties and roles may name its own permissions
 * and those of the policies it `uses`; any other name is refused with the list
 * of what is declared, so a typo cannot grant nothing in silence.
 */
export function definePolicy<const P extends string, const U extends string = never>(
  spec: PolicySpec<P, U>,
): Policy<P> {
  // Own entries only, copied as plain keys: "__proto__" stays a permission, not a prototype.
  const permissions = Object.fromEntries(Object.entries(spec.permissions)) as Record<P, PermissionSpec>;
  const known = new Set<string>([
    ...Object.keys(permissions),
    ...(spec.uses ?? []).flatMap((used) => Object.keys(used.permissions)),
  ]);
  const check = (permission: string) => {
    if (!known.has(permission)) {
      throw permissionsMessages.error("permissions.policy-unknown", {
        domain: spec.domain,
        permission,
        known: [...known].join(", "),
      });
    }
  };
  for (const [permission, value] of Object.entries(permissions) as [string, PermissionSpec][]) {
    if (value.confirm !== undefined && (!value.personOnly || !value.confirm.trim())) {
      throw permissionsMessages.error("permissions.policy-confirm", { domain: spec.domain, permission });
    }
  }
  for (const rule of spec.duties ?? []) {
    check(rule.first);
    check(rule.second);
  }
  for (const role of spec.roles ?? []) role.permissions.forEach(check);
  return {
    domains: [spec.domain],
    permissions,
    personOnly: (Object.entries(permissions) as [P, PermissionSpec][])
      .filter(([, value]) => value.personOnly)
      .map(([permission]) => permission),
    confirms: [
      ...new Set(
        Object.values<PermissionSpec>(permissions).flatMap((value) =>
          value.confirm === undefined ? [] : [value.confirm],
        ),
      ),
    ],
    dutyRules: (spec.duties ?? []).map((rule) => ({ ...rule })),
    roles: (spec.roles ?? []).map((role) => ({ ...role, permissions: [...role.permissions] })),
  };
}

type PermissionOf<T> = T extends Policy<infer P> ? P : never;

/**
 * One policy from several. A permission two policies declare is a person's if
 * either says so: the stricter answer wins. A role two policies define (by id)
 * holds the permissions of both, under the first one's name. Duty rules and
 * confirm sentences are kept once each.
 */
export function combinePolicies<const T extends Policy<string>[]>(...policies: T): Policy<PermissionOf<T[number]>> {
  type P = PermissionOf<T[number]>;
  // A Map, not an object: a permission named "constructor" or "__proto__" must not reach Object's prototype.
  const specs = new Map<P, PermissionSpec>();
  const roles: Role[] = [];
  const dutyRules: DutyRule[] = [];
  for (const policy of policies) {
    for (const [permission, spec] of Object.entries(policy.permissions) as [P, PermissionSpec][]) {
      const before = specs.get(permission);
      specs.set(
        permission,
        before ? { ...before, ...spec, personOnly: Boolean(before.personOnly || spec.personOnly) } : { ...spec },
      );
    }
    for (const role of policy.roles) {
      const same = roles.find((held) => held.id === role.id);
      if (same) same.permissions = [...new Set([...same.permissions, ...role.permissions])];
      else roles.push({ ...role, permissions: [...role.permissions] });
    }
    for (const rule of policy.dutyRules) {
      const seen = dutyRules.some(
        (held) => held.first === rule.first && held.second === rule.second && held.reason === rule.reason,
      );
      if (!seen) dutyRules.push({ ...rule });
    }
  }
  return {
    domains: [...new Set(policies.flatMap((policy) => policy.domains))],
    permissions: Object.fromEntries(specs) as Record<P, PermissionSpec>,
    personOnly: [...specs].filter(([, spec]) => spec.personOnly).map(([permission]) => permission),
    // Every policy's sentences, not only the last one's for a permission: the screen may carry either.
    confirms: [...new Set(policies.flatMap((policy) => policy.confirms))],
    dutyRules,
    roles,
  };
}

/** The permissions every industry shares: deciding an approval chain, and removing evidence. */
export const basePolicy = /* @__PURE__ */ definePolicy({
  domain: "base",
  permissions: {
    "approval.decide": { personOnly: true, description: "Approve, reject or escalate a step in an approval chain." },
    "evidence.remove": { description: "Remove an attachment from a record." },
  },
});
