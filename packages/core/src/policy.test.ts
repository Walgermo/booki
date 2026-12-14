import { describe, expect, it } from "vitest";
import { accountingPolicy } from "./accounting-policy.js";
import { auditingPolicy } from "./auditing-policy.js";
import { isBookiError } from "./msg.js";
import { PERMISSIONS, STANDARD_DUTY_RULES, STANDARD_ROLES } from "./permissions.js";
import { basePolicy, combinePolicies, definePolicy, type PermissionSpec } from "./policy.js";
import { salesPolicy } from "./sales-policy.js";
import { PERSON_ONLY, guard, type ServerActor } from "./server.js";
import { standardPolicy } from "./standard-policy.js";

const booking = definePolicy({
  domain: "booking",
  uses: [basePolicy],
  permissions: {
    "slot.hold": {},
    "booking.confirm": { personOnly: true },
    "booking.cancel": { personOnly: true },
  },
  duties: [{ first: "booking.confirm", second: "booking.cancel", reason: "Who confirmed cannot also cancel." }],
  roles: [{ id: "reception", name: "Reception", permissions: ["slot.hold", "booking.confirm", "approval.decide"] }],
});

const agent: ServerActor = { id: "front-desk", kind: "agent", roles: ["reception"] };
const person: ServerActor = { id: "kari", kind: "person", roles: ["reception"] };

describe("the standard policy", () => {
  it("holds exactly the standard lists", () => {
    expect(standardPolicy.roles).toEqual(STANDARD_ROLES);
    expect(standardPolicy.dutyRules).toEqual(STANDARD_DUTY_RULES);
    expect(Object.keys(standardPolicy.permissions).sort()).toEqual([...PERMISSIONS].sort());
    expect([...standardPolicy.personOnly].sort()).toEqual([...PERSON_ONLY].sort());
  });

  it("puts each permission in one domain", () => {
    const seen = new Map<string, string>();
    for (const policy of [basePolicy, accountingPolicy, auditingPolicy, salesPolicy]) {
      for (const permission of Object.keys(policy.permissions)) {
        expect(seen.get(permission), permission).toBeUndefined();
        seen.set(permission, policy.domains[0]!);
      }
    }
  });
});

describe("definePolicy", () => {
  it("lists a domain's person-only permissions", () => {
    expect(booking.personOnly).toEqual(["booking.confirm", "booking.cancel"]);
    expect(booking.domains).toEqual(["booking"]);
  });

  it("refuses a role that names a permission nobody declared, listing what is declared", () => {
    let thrown: unknown;
    try {
      definePolicy({
        domain: "booking",
        permissions: { "slot.hold": {} },
        // @ts-expect-error: not a declared permission
        roles: [{ id: "r", name: "R", permissions: ["slot.hodl"] }],
      });
    } catch (error) {
      thrown = error;
    }
    expect(isBookiError(thrown) && thrown.code).toBe("permissions.policy-unknown");
    expect((thrown as Error).message).toContain('"slot.hodl"');
    expect((thrown as Error).message).toContain("Declared: slot.hold.");
  });

  it("refuses a duty rule that names a permission nobody declared", () => {
    expect(() =>
      definePolicy({
        domain: "booking",
        permissions: { "slot.hold": {} },
        // @ts-expect-error: not a declared permission
        duties: [{ first: "slot.hold", second: "slot.release", reason: "x" }],
      }),
    ).toThrow(/slot\.release/);
  });
});

describe("combinePolicies", () => {
  it("lets the stricter answer win when two policies declare one permission", () => {
    const loose = definePolicy({ domain: "a", permissions: { "x.do": {} } });
    const strict = definePolicy({ domain: "b", permissions: { "x.do": { personOnly: true } } });
    expect(combinePolicies(loose, strict).personOnly).toEqual(["x.do"]);
    expect(combinePolicies(strict, loose).personOnly).toEqual(["x.do"]);
  });

  it("joins a role two policies define, under the first one's name", () => {
    const a = definePolicy({
      domain: "a",
      permissions: { "a.do": {} },
      roles: [{ id: "r", name: "First", permissions: ["a.do"] }],
    });
    const b = definePolicy({
      domain: "b",
      permissions: { "b.do": {} },
      roles: [{ id: "r", name: "Second", permissions: ["b.do"] }],
    });
    expect(combinePolicies(a, b).roles).toEqual([{ id: "r", name: "First", permissions: ["a.do", "b.do"] }]);
  });

  it("keeps a permission named like an Object property as a plain permission", () => {
    const odd = definePolicy({
      domain: "odd",
      permissions: JSON.parse('{"__proto__": {"personOnly": true}, "constructor": {}}') as Record<
        string,
        PermissionSpec
      >,
    });
    const combined = combinePolicies(odd, odd);
    expect(Object.getPrototypeOf(combined.permissions)).toBe(Object.prototype);
    expect(Object.keys(combined.permissions).sort()).toEqual(["__proto__", "constructor"]);
    expect(combined.personOnly).toEqual(["__proto__"]);
  });

  it("does not change the policies it combines", () => {
    const before = JSON.stringify(accountingPolicy);
    combinePolicies(accountingPolicy, auditingPolicy, accountingPolicy);
    expect(JSON.stringify(accountingPolicy)).toBe(before);
  });
});

describe("the server guard with a policy", () => {
  const policy = combinePolicies(basePolicy, booking);

  it("refuses an agent the domain's person-only decision, and lets a person take it", () => {
    expect(guard({ actor: agent, policy }, "booking.confirm", () => "ok")).toMatchObject({
      ok: false,
      status: 403,
      code: "server.person-only",
    });
    expect(guard({ actor: person, policy }, "booking.confirm", () => "ok")).toMatchObject({ ok: true, value: "ok" });
  });

  it("lets an agent do what the domain leaves to it", () => {
    expect(guard({ actor: agent, policy }, "slot.hold", () => "held")).toMatchObject({ ok: true });
  });

  it("keeps the base's person-only decisions", () => {
    expect(guard({ actor: agent, policy }, "approval.decide", () => "ok")).toMatchObject({
      code: "server.person-only",
    });
  });

  it("uses the policy's duty rules", () => {
    const deeds = [{ actorId: "kari", permission: "booking.confirm" }];
    const canceller = { ...person, roles: ["reception", "cancel"] };
    const withCancel = {
      ...policy,
      roles: [...policy.roles, { id: "cancel", name: "Cancel", permissions: ["booking.cancel"] }],
    };
    expect(guard({ actor: canceller, policy: withCancel, deeds }, "booking.cancel", () => "ok")).toMatchObject({
      ok: false,
      code: "permissions.duty",
    });
  });

  it("never lets a policy hand a person's decision to an agent", () => {
    const relaxed = definePolicy({
      domain: "payouts",
      permissions: { "payment.release": {} },
      roles: [{ id: "payer", name: "Payer", permissions: ["payment.release"] }],
    });
    const bot: ServerActor = { id: "bot", kind: "agent", roles: ["payer"] };
    expect(guard({ actor: bot, policy: relaxed }, "payment.release", () => "ok")).toMatchObject({
      ok: false,
      code: "server.person-only",
    });
  });

  it("takes the policy's roles instead of the standard ones", () => {
    const accountant: ServerActor = { id: "ola", kind: "person", roles: ["accountant"] };
    expect(guard({ actor: accountant }, "evidence.remove", () => "ok")).toMatchObject({ ok: true });
    expect(guard({ actor: accountant, policy }, "evidence.remove", () => "ok")).toMatchObject({
      ok: false,
      code: "permissions.denied",
    });
  });

  it("still adds the context's own person-only permissions", () => {
    expect(guard({ actor: agent, policy, personOnly: ["slot.hold"] }, "slot.hold", () => "ok")).toMatchObject({
      code: "server.person-only",
    });
  });
});

describe("confirm sentences", () => {
  const booking = definePolicy({
    domain: "booking",
    permissions: {
      "slot.hold": {},
      "booking.confirm": { personOnly: true, confirm: "Confirming a booking needs a person" },
      "booking.cancel": { personOnly: true, confirm: "Cancelling a booking needs a person" },
    },
  });

  it("lists each person-only permission's sentence", () => {
    expect(booking.confirms).toEqual(["Confirming a booking needs a person", "Cancelling a booking needs a person"]);
  });

  it("refuses a sentence on a permission an agent may use", () => {
    expect(() =>
      definePolicy({ domain: "booking", permissions: { "slot.hold": { confirm: "Holding a slot needs a person" } } }),
    ).toThrow(expect.objectContaining({ code: "permissions.policy-confirm" }));
  });

  it("refuses an empty sentence", () => {
    expect(() =>
      definePolicy({ domain: "booking", permissions: { "booking.confirm": { personOnly: true, confirm: "  " } } }),
    ).toThrow(expect.objectContaining({ code: "permissions.policy-confirm" }));
  });

  it("keeps every policy's sentences when policies are combined", () => {
    const other = definePolicy({
      domain: "clinic",
      permissions: { "booking.confirm": { personOnly: true, confirm: "Booking a patient needs a person" } },
    });
    expect(combinePolicies(booking, other).confirms).toEqual([
      "Confirming a booking needs a person",
      "Cancelling a booking needs a person",
      "Booking a patient needs a person",
    ]);
  });
});
