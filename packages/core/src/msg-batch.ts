import { createMessages } from "./message-render.js";

/** The "batch." sentences, on their own: a module that needs only these loads only these. */
export const BATCH_EN = {
  "batch.no-payments": "The batch has no payments.",
  "batch.value-date-format": 'The value date must be a real calendar date in YYYY-MM-DD format, got "{value}".',
  "batch.no-debit-account": "The batch has no account to pay from.",
  "batch.duplicate-id": 'Payment id "{id}" appears twice.',
  "batch.amount-format": 'Payment "{id}": the amount is a whole number of minor units above zero, got {value}.',
  "batch.no-creditor-account": 'Payment "{id}" has no account to pay to.',
  "batch.duplicate-payments":
    "Payments {idsAndList} look like the same payment: same account, amount and reference. Remove one or give them different references.",
  "batch.released": 'Batch "{id}" is released and cannot be changed.',
  "batch.already-released": 'Batch "{id}" is already released.',
  "batch.approver-required": "An approval needs the id of the person approving.",
  "batch.preparer-cannot-approve": '"{who}" prepared this batch and cannot approve it. Someone else must.',
  "batch.not-approvable": "The batch cannot be approved yet: {issues}",
  "batch.already-approved-by": '"{who}" has already approved this batch. It needs a different person.',
  "batch.not-releasable": "The batch cannot be released: {issues}",
  "batch.required-approvals": "requiredApprovals is a whole number of at least 1, not {value}.",
  "batch.approvals-missing": "The batch has {current} of {required} approvals{stale}.",
  "batch.approvals-stale": " ({count} earlier approval(s) no longer count because the batch changed)",
  "batch.no-payment": 'No payment "{id}". Payments: {ids}.',
} as const;

export const batchMessages = /* @__PURE__ */ createMessages(BATCH_EN);
