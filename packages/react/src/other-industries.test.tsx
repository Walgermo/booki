import { basePolicy, combinePolicies, definePolicy } from "@booki-aui/core/base";
import { guard, toHttp, type ServerActor } from "@booki-aui/core/base/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button, createBookiAgent, personOnlyFor } from "./base.js";

afterEach(() => cleanup());

// The example in docs/other-industries.md: keep it the same.

const booking = definePolicy({
  domain: "booking",
  permissions: {
    "slot.hold": { description: "Hold a time for ten minutes." },
    "booking.confirm": { personOnly: true, confirm: "Confirming a booking needs a person" },
    "booking.refund": { personOnly: true, confirm: "Refunding a booking needs a person" },
  },
  duties: [
    {
      first: "booking.confirm",
      second: "booking.refund",
      reason: "Whoever confirmed a booking cannot also refund it.",
    },
  ],
  roles: [
    { id: "reception", name: "Reception", permissions: ["slot.hold", "booking.confirm"] },
    { id: "assistant", name: "Booking assistant", permissions: ["slot.hold"] },
    { id: "manager", name: "Manager", permissions: ["booking.confirm", "booking.refund"] },
  ],
});

const bookingPolicy = combinePolicies(basePolicy, booking);

function BookingActions(props: { onHold: () => void; onConfirm: () => void }) {
  return (
    <>
      <Button variant="secondary" onClick={props.onHold}>
        Hold 14:00
      </Button>
      <Button data-agent-confirm={personOnlyFor(bookingPolicy, "booking.confirm")} onClick={props.onConfirm}>
        Confirm booking
      </Button>
    </>
  );
}

function confirmBooking(actor: ServerActor, booking: { id: string; confirmedBy?: string }) {
  return toHttp(
    guard({ actor, policy: bookingPolicy }, "booking.confirm", () => ({ ...booking, confirmedBy: actor.id })),
  );
}

type Result = { ok: boolean; error?: { message: string } };

describe("the booking example in docs/other-industries.md", () => {
  it("lets the agent hold a time and leaves confirming to a person, whatever allow says", async () => {
    const onHold = vi.fn();
    const onConfirm = vi.fn();
    const agent = createBookiAgent({ policy: bookingPolicy, allow: () => true });
    render(<BookingActions onHold={onHold} onConfirm={onConfirm} />);

    const held = (await agent.act({ steps: [{ ref: "Hold 14:00", action: "press" }] })) as Result;
    expect(held.ok).toBe(true);
    expect(onHold).toHaveBeenCalledTimes(1);

    const confirmed = (await agent.act({ steps: [{ ref: "Confirm booking", action: "press" }] })) as Result;
    expect(confirmed.ok).toBe(false);
    expect(confirmed.error?.message).toContain("Confirming a booking needs a person");
    expect(onConfirm).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Confirm booking" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("answers the same on the server", () => {
    const booking = { id: "b-1" };
    expect(confirmBooking({ id: "kari", kind: "person", roles: ["reception"] }, booking)).toEqual({
      status: 200,
      body: { ok: true, actor: "kari", value: { id: "b-1", confirmedBy: "kari" } },
    });
    const agent = confirmBooking({ id: "front-desk", kind: "agent", roles: ["assistant"] }, booking);
    expect(agent.status).toBe(403);
    expect(agent.body).toMatchObject({ ok: false, code: "server.person-only" });
    expect(agent.body).toMatchObject({ message: expect.stringContaining("Reception, Manager") });
  });

  it("keeps whoever confirmed from refunding", () => {
    const manager: ServerActor = { id: "ola", kind: "person", roles: ["manager"] };
    const deeds = [{ actorId: "ola", permission: "booking.confirm" }];
    const verdict = guard({ actor: manager, policy: bookingPolicy, deeds }, "booking.refund", () => "ok");
    expect(verdict).toMatchObject({ ok: false, status: 403, code: "permissions.duty" });
  });

  it("knows none of accounting's roles", () => {
    const accountant: ServerActor = { id: "per", kind: "person", roles: ["accountant"] };
    expect(guard({ actor: accountant, policy: bookingPolicy }, "voucher.post", () => "ok")).toMatchObject({
      ok: false,
      code: "permissions.denied",
    });
  });
});
