import { describe, expect, it } from "vitest";
import { totalMinor } from "@/lib/data";
import { handleWorkshop } from "@/lib/handler";
import { actorFor } from "@/lib/people";
import { workshop as held } from "@/lib/store";
import { apply, seedWorkshop, type Write } from "@/lib/workshop";

const kari = actorFor("person:kari");
const jonas = actorFor("person:jonas");
const agent = actorFor("agent:kari");

const draft: Write = {
  action: "draft",
  orderId: "W-101",
  operation: "brake-pads-front",
  priceMinor: 2_490_00,
  reason: "2 mm left; the limit is 3 mm.",
};
const approve: Write = { action: "approve", orderId: "W-101", extraId: "W-101-1", priceMinor: 2_490_00 };
const cancel: Write = { action: "cancel", orderId: "W-101" };

describe("the server's rules", () => {
  it("lets the agent draft and price extra work, recorded as the agent working for Kari", () => {
    const workshop = seedWorkshop();
    expect(apply(workshop, agent, draft).ok).toBe(true);
    expect(workshop.orders[0]!.extras).toMatchObject([
      { priceMinor: 2_490_00, status: "draft", draftedBy: "agent:workshop-assistant" },
    ]);
    expect(workshop.audit[0]).toMatchObject({
      actor: "agent:workshop-assistant",
      onBehalfOf: "kari",
      action: "extra.draft",
    });
    // A draft is not the customer's to pay.
    expect(totalMinor(workshop.orders[0]!)).toBe(4_890_00);
  });

  it("refuses the agent approving and cancelling, whoever it works for, and changes nothing", () => {
    const workshop = seedWorkshop();
    apply(workshop, agent, draft);
    const before = structuredClone(workshop.orders);
    for (const write of [approve, cancel]) {
      const answer = apply(workshop, agent, write);
      expect(answer).toMatchObject({ ok: false, status: 403, code: "server.person-only" });
      expect(!answer.ok && answer.message).toContain("Service advisor");
      expect(workshop.audit[0]).toMatchObject({ action: "refused", actor: "agent:workshop-assistant" });
    }
    expect(workshop.orders).toEqual(before);
  });

  it("lets a service advisor approve and cancel, and a mechanic do neither", () => {
    const workshop = seedWorkshop();
    apply(workshop, jonas, draft);
    expect(apply(workshop, jonas, approve)).toMatchObject({ ok: false, status: 403, code: "permissions.denied" });
    expect(apply(workshop, jonas, cancel)).toMatchObject({ ok: false, status: 403 });
    expect(apply(workshop, kari, approve).ok).toBe(true);
    expect(workshop.orders[0]!.extras[0]).toMatchObject({ status: "approved", approvedBy: "kari" });
    expect(totalMinor(workshop.orders[0]!)).toBe(7_380_00);
    expect(apply(workshop, kari, cancel).ok).toBe(true);
    expect(apply(workshop, kari, { ...draft, operation: "battery" })).toMatchObject({ ok: false, status: 422 });
  });

  it("approves only the price the person saw", () => {
    const workshop = seedWorkshop();
    apply(workshop, agent, draft);
    expect(apply(workshop, kari, { ...approve, priceMinor: 1_990_00 })).toMatchObject({
      ok: false,
      code: "server.rule",
    });
    expect(workshop.orders[0]!.extras[0]!.status).toBe("draft");
  });

  it("refuses a job outside the price list, a second of the same, half an øre and a missing reason", () => {
    const workshop = seedWorkshop();
    apply(workshop, kari, draft);
    for (const write of [
      draft,
      { ...draft, operation: "paint-job" },
      { ...draft, operation: "battery", priceMinor: 10.5 },
      { ...draft, operation: "battery", reason: " " },
    ]) {
      expect(apply(workshop, kari, write as Write)).toMatchObject({ ok: false, status: 422, code: "server.rule" });
    }
    expect(workshop.orders[0]!.extras).toHaveLength(1);
  });

  it("answers in Norwegian, with the workshop's own role names", () => {
    const answer = apply(seedWorkshop(), agent, cancel, "nb");
    expect(!answer.ok && answer.message).toMatch(/En agent .*Kundemottaker/);
  });

  it("knows none of Booki's standard roles", () => {
    const accountant = { id: "per", kind: "person" as const, roles: ["accountant", "manager"] };
    expect(apply(seedWorkshop(), accountant, draft)).toMatchObject({ ok: false, status: 403 });
  });

  it("takes the caller from the credential, never from the body", async () => {
    const post = (token: string | null, body: unknown) =>
      handleWorkshop(
        new Request("http://localhost/api/workshop", {
          method: "POST",
          headers: token ? { authorization: `Bearer ${token}` } : {},
          body: JSON.stringify(body),
        }),
      );
    expect((await post(null, draft)).status).toBe(401);
    expect((await post("agent:kari", { ...cancel, actor: kari })).status).toBe(403);
    expect((await post("person:kari", null)).status).toBe(400);
    expect(held().orders[0]!.status).toBe("booked");
  });
});
