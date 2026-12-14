import { basePolicy, combinePolicies, definePolicy } from "@booki-aui/core/base";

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

export const bookingPolicy = combinePolicies(basePolicy, booking);
