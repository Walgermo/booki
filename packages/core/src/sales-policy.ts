import { definePolicy } from "./policy.js";

/** Sales' permissions, and the sales role to start from. */
export const salesPolicy = /* @__PURE__ */ definePolicy({
  domain: "sales",
  permissions: {
    "deal.close": {
      personOnly: true,
      description: "Mark a deal won or lost, or reopen it (a person's: it closes the deal).",
    },
    "activity.remove": {
      description: "Remove a logged call, email, meeting, note or task from a customer's history.",
    },
  },
  roles: [{ id: "sales", name: "Sales", permissions: ["deal.close", "activity.remove"] }],
});
