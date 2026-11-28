import { createMessages } from "./message-render.js";

/** The "date." sentences, on their own: a module that needs only these loads only these. */
export const DATE_EN = {
  "date.invalid": 'Invalid date "{value}". Use YYYY-MM-DD.',
  "date.days-only-due":
    'setDaysFromToday is only for due dates; this field is kind "{kind}". Use setDate with YYYY-MM-DD.',
  "date.days-not-a-number": 'setDaysFromToday takes a whole number of days, got "{value}".',
} as const;

export const dateMessages = /* @__PURE__ */ createMessages(DATE_EN);
