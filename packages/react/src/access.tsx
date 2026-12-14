import {
  PERMISSIONS,
  STANDARD_ROLES,
  assertCan,
  can,
  type Actor,
  type Deed,
  type DutyRule,
  type Entity,
  type Permission,
  type Role,
} from "@booki-aui/core/permissions";
import type { Policy } from "@booki-aui/core/policy";
import { watchPolicies, type RegisteredPolicy } from "@booki-aui/primitives/person-only";
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useSay } from "./say.js";

export type BookiAccess = {
  actor: Actor | undefined;
  entity: Entity | undefined;
  can: (permission: Permission) => boolean;
  /**
   * Why this person may not, as a sentence in the screen's language: Norwegian
   * under the `NO` profile, English under any other. A duty rule's reason is the
   * policy's own words. Undefined when they may.
   */
  why: (permission: Permission, deeds?: Deed[]) => string | undefined;
};

const BookiAccessContext = createContext<BookiAccess | null>(null);

export type BookiAccessProviderProps = {
  /** The person at the keyboard. */
  actor?: Actor;
  /**
   * The app's policy (`definePolicy`, `combinePolicies`), the same one
   * `createBookiAgent` and the server guard get. Its roles and duty rules are
   * used here; `roles` and `dutyRules` below still replace them, one by one.
   */
  policy?: Pick<Policy, "roles" | "dutyRules">;
  /** Default: the policy's, or `STANDARD_ROLES` from `@booki-aui/core/permissions`. */
  roles?: Role[];
  /** The company being worked in. An actor limited to other entities is refused. */
  entity?: Entity;
  /** Pairs of things one person may not both do on the same item. Default: the policy's, or none. */
  dutyRules?: DutyRule[];
  children: ReactNode;
};

/** Whether a policy says anything Booki's standard roles do not already hold. */
function isOwnPolicy({ confirms, permissions = {}, roles = [] }: RegisteredPolicy): boolean {
  // No policy Booki ships has a confirm sentence.
  if (confirms.length > 0) return true;
  if (Object.keys(permissions).some((permission) => !(PERMISSIONS as readonly string[]).includes(permission)))
    return true;
  return roles.some(
    (role) =>
      !STANDARD_ROLES.some(
        (standard) =>
          standard.id === role.id && role.permissions.every((permission) => standard.permissions.includes(permission)),
      ),
  );
}

declare const process: { env: { NODE_ENV?: string } };

function inDevelopment(): boolean {
  // Written in full for the bundlers that replace it. A page without a bundler has no `process`.
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return false;
  }
}

let warned = false;

function warnStandardRoles(): void {
  if (warned) return;
  warned = true;
  console.warn(
    "BookiAccessProvider runs on Booki's standard roles, but this app has a policy of its own. " +
      "Pass it: <BookiAccessProvider policy={policy}>. To keep the standard roles, pass roles={STANDARD_ROLES}.",
  );
}

/**
 * Who is signed in, what their roles allow, and which company they are in.
 * Inside it, the workflow controls take the actor from here and refuse a
 * person's button their role does not allow, saying which role it takes.
 * Your backend still has to check: this is the screen's half.
 */
function BookiAccessProvider({
  actor,
  policy,
  roles: ownRoles,
  entity,
  dutyRules: ownDutyRules,
  children,
}: BookiAccessProviderProps) {
  const given = ownRoles ?? policy?.roles;
  const roles = given ?? STANDARD_ROLES;
  const dutyRules = ownDutyRules ?? policy?.dutyRules;

  const standard = given === undefined;
  useEffect(() => {
    if (!standard || !inDevelopment()) return;
    // The bridge may be made after this provider is on the page, so keep listening.
    return watchPolicies((registered) => {
      if (isOwnPolicy(registered)) warnStandardRoles();
    });
  }, [standard]);

  const value = useMemo<BookiAccess>(
    () => ({
      actor,
      entity,
      can: (permission) => can(actor, roles, permission, { entity: entity?.id }),
      why: (permission, deeds) => {
        try {
          assertCan(actor, roles, permission, { entity: entity?.id, deeds, dutyRules });
          return undefined;
        } catch (error) {
          return (error as Error).message;
        }
      },
    }),
    [actor, roles, entity, dutyRules],
  );
  return <BookiAccessContext.Provider value={value}>{children}</BookiAccessContext.Provider>;
}

/** The access context, or null when there is no provider (then nothing is refused by role). */
function useBookiAccess(): BookiAccess | null {
  const access = useContext(BookiAccessContext);
  const say = useSay();
  return useMemo(
    () =>
      access && {
        ...access,
        why: (permission, deeds) => {
          const reason = access.why(permission, deeds);
          return reason && say(reason);
        },
      },
    [access, say],
  );
}

/**
 * For a control: the actor id to record decisions under, and the person's
 * methods their role does not allow, each with the reason.
 */
function useAccessFor(
  methods: Record<string, Permission>,
  explicitActor?: string,
): { actor: string | undefined; denied: Record<string, string> | undefined } {
  // In English, not `useBookiAccess`: a refusal goes into the control's state, which an
  // agent reads, and the control translates what it shows.
  const access = useContext(BookiAccessContext);
  return useMemo(() => {
    if (!access) return { actor: explicitActor, denied: undefined };
    const denied: Record<string, string> = {};
    for (const [method, permission] of Object.entries(methods)) {
      const reason = access.why(permission);
      if (reason) denied[method] = reason;
    }
    return {
      actor: explicitActor ?? access.actor?.id,
      denied: Object.keys(denied).length > 0 ? denied : undefined,
    };
    // `methods` is a literal at every call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [access, explicitActor]);
}

export { BookiAccessProvider, useBookiAccess, useAccessFor };
export { refuseDenied } from "@booki-aui/primitives/access";
export type { Actor, Deed, DutyRule, Entity, Permission, Role };
