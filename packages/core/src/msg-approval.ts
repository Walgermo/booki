import { createMessages } from "./message-render.js";

/** The "approval." sentences, on their own: a module that needs only these loads only these. */
export const APPROVAL_EN = {
  "approval.chain-empty": "An approval chain needs at least one level.",
  "approval.level-twice": 'Approval level id "{id}" appears twice.',
  "approval.level-no-approvers": 'Approval level "{id}" has no approvers.',
  "approval.amount-format": "An approval amount is a whole, non-negative number of minor units, got {value}.",
  "approval.already-decided": 'Request "{id}" is already {status}. Nothing is waiting for a decision.',
  "approval.decider-required": "A decision needs the id of the person deciding.",
  "approval.requester-cannot-decide": '"{who}" asked for this approval and cannot decide it. Someone else must.',
  "approval.nobody-escalate-or-change": "nobody; escalate or change the chain",
  "approval.nobody-escalate": "nobody; escalate",
  "approval.not-an-approver": '"{who}" is not an approver at level "{level}". Who may decide now: {mayDecide}.',
  "approval.over-limit":
    'The limit for "{id}" is {limit} minor units and the amount is {amount}. Who may decide now: {mayDecide}.',
  "approval.approved-earlier-level": '"{who}" already approved an earlier level. Each level needs a different person.',
  "approval.no-escalation": 'Level "{level}" has nobody to escalate to.',
  "approval.already-escalated": 'Level "{level}" is already escalated to "{to}".',
  "approval.rejected": 'Request "{id}" was rejected.',
  "approval.waiting": 'Request "{id}" waits at level "{level}". Who may decide: {mayDecide}.',
} as const;

export const approvalMessages = /* @__PURE__ */ createMessages(APPROVAL_EN);
