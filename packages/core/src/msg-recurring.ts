import { createMessages } from "./message-render.js";

/** The "recurring." sentences, on their own: a module that needs only these loads only these. */
export const RECURRING_EN = {
  "recurring.date-format": 'A date is written YYYY-MM-DD, got "{value}".',
  "recurring.two-amounts": 'Agreement "{id}" gives both mrrMinor and amountMinor: give one.',
  "recurring.interval":
    'Agreement "{id}": no interval "{value}". Intervals: {intervals}. A one-time amount is not recurring revenue.',
  "recurring.amount-minor":
    'Agreement "{id}": amountMinor is whole minor units per interval, 0 or above (12500 is 125.00); got {value}.',
  "recurring.mrr-minor":
    'Agreement "{id}": mrrMinor is whole minor units per month, 0 or above (12500 is 125.00); got {value}.',
  "recurring.end-before-start": 'Agreement "{id}" ends before it starts.',
  "recurring.range-order": "The bridge runs from {from} to {to}: the end comes before the start.",
  "recurring.no-movement": 'No movement "{id}". Movements: {ids}.',
  "recurring.no-currency": 'No agreements in "{value}". Currencies: {currencies}.',
  "recurring.bad-view": 'The view is mrr or arr; got "{value}".',
  "recurring.issue.other-currencies":
    "Agreements in {others} are left out: only {currency} is shown, and currencies are never added together.",
} as const;

export const recurringMessages = /* @__PURE__ */ createMessages(RECURRING_EN);
