import { createMessages } from "./message-render.js";

/** The "date." sentences, on their own: a module that needs only these loads only these. */
export const DATE_EN = {
  "date.invalid": 'Invalid date "{value}". Use YYYY-MM-DD.',
  "date.period-two-dates": 'A period is two dates, the start and the end: setPeriod("2026-01-01", "2026-03-31").',
  "date.period-reversed": "The period ends {end}, before it starts {start}. Give the start first, then the end.",
  "date.days-only-due":
    'setDaysFromToday is only for due dates; this field is kind "{kind}". Use setDate with YYYY-MM-DD.',
  "date.days-not-a-number": 'setDaysFromToday takes a whole number of days, got "{value}".',
} as const;

export const dateMessages = /* @__PURE__ */ createMessages(DATE_EN);
