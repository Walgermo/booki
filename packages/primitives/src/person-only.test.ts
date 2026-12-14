import { definePolicy } from "@booki-aui/core/policy";
import { describe, expect, it } from "vitest";
import { isPersonOnly, personOnlyFor, registerPolicy } from "./person-only.js";

const booking = definePolicy({
  domain: "booking",
  permissions: {
    "slot.hold": {},
    "booking.confirm": { personOnly: true, confirm: "Confirming a booking needs a person" },
    "booking.cancel": { personOnly: true },
  },
});

describe("person-only sentences from a policy", () => {
  it("registers every confirm sentence of the policy", () => {
    expect(isPersonOnly("Confirming a booking needs a person")).toBe(false);
    registerPolicy(booking);
    expect(isPersonOnly("Confirming a booking needs a person")).toBe(true);
  });

  it("gives a control the registered sentence of a permission", () => {
    const clinic = definePolicy({
      domain: "clinic",
      permissions: { "visit.close": { personOnly: true, confirm: "Closing a visit needs a person" } },
    });
    expect(personOnlyFor(clinic, "visit.close")).toBe("Closing a visit needs a person");
    expect(isPersonOnly("Closing a visit needs a person")).toBe(true);
  });

  it("refuses a permission without a sentence", () => {
    expect(() => personOnlyFor(booking, "booking.cancel")).toThrow(
      expect.objectContaining({ code: "permissions.no-confirm" }),
    );
    expect(() => personOnlyFor(booking, "slot.hold")).toThrow(
      expect.objectContaining({ code: "permissions.no-confirm" }),
    );
    // @ts-expect-error: not a permission of the policy
    expect(() => personOnlyFor(booking, "toString")).toThrow(
      expect.objectContaining({ code: "permissions.no-confirm" }),
    );
  });
});
