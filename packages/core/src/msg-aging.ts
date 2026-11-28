import { createMessages } from "./message-render.js";

/** The "aging." sentences, on their own: a module that needs only these loads only these. */
export const AGING_EN = {
  "aging.what.as-of": "The as-of date",
  "aging.what.due-date": "The due date",
  "aging.what.item-due-date": 'Open item "{id}": the due date',
  "aging.date-format": '{what} must be a date written YYYY-MM-DD, got "{value}".',
  "aging.limits": "Aging limits are whole days that start at 0 and rise, such as [0, 30, 60, 90], got {value}.",
  "aging.kind": 'The kind must be "receivable" or "payable", got "{value}".',
  "aging.item-twice": 'Open item id "{id}" appears twice. Every open item needs its own id.',
  "aging.item-amount": 'Open item "{id}": the amount is a whole number of minor units, got {value}.',
  "aging.mixed-kinds": 'The open items mix receivables and payables. Say which to age: "receivable" or "payable".',
  "aging.no-bucket": 'No bucket "{bucket}". Buckets: {buckets}.',
  "aging.no-party-receivables": 'No party "{id}" with open receivables. Parties: {parties}.',
  "aging.no-party-payables": 'No party "{id}" with open payables. Parties: {parties}.',
  "aging.min-days": "The number of days overdue is a whole number, 1 or above, got {value}.",
} as const;

export const agingMessages = /* @__PURE__ */ createMessages(AGING_EN);
