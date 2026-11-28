import { createMessages } from "./message-render.js";

/** The "period." sentences, on their own: a module that needs only these loads only these. */
export const PERIOD_EN = {
  "period.posting-date-format": "A posting date is YYYY-MM-DD, got {value}.",
  "period.not-a-code": '"{code}" is not a period code. Use 2025, 2025-03 or 2025-T2.',
  "period.hard-closed":
    "Period {code} is closed. Nothing can be posted on {date}; post the correction in an open period.",
  "period.soft-closed":
    "Period {code} is closed for ordinary posting. Posting on {date} needs someone allowed to adjust a closed period.",
  "period.not-a-status": '"{status}" is not a period status. Use open, soft-closed or hard-closed.',
  "period.hard-closed-reopen": "Period {code} is hard-closed and cannot be reopened.",
  "period.invalid-month": "Invalid month {month}",
  "period.invalid-vat-term": "Invalid VAT term {term}",
} as const;

export const periodMessages = /* @__PURE__ */ createMessages(PERIOD_EN);
