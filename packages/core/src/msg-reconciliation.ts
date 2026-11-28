import { createMessages } from "./message-render.js";

/** The "reconciliation." sentences, on their own: a module that needs only these loads only these. */
export const RECONCILIATION_EN = {
  "reconciliation.only-a-person-decides":
    'Match {id}: only a person approves or rejects a match, so "{status}" is refused. Leave the status out, or use suggestMatch: the match becomes a suggestion and the person decides.',
  "reconciliation.decided-stays":
    "Match {id} is {status} by a person and stays as it is. Give it back unchanged; to undo it, a person rejects or reopens it.",
  "reconciliation.set-matches-shape":
    'setMatches takes an array of matches, each with bankLineIds and postIds. For one match, use suggestMatch(["bankLineId"], ["openPostId"]).',
  "reconciliation.ids-required": "A match needs at least one {what} id, got {value}",
  "reconciliation.id-twice": "A {what} id appears twice in {ids}",
  "reconciliation.no-bank-line": 'No bank line "{id}". Unmatched bank lines: {sample}.',
  "reconciliation.bank-line-taken": 'Bank line "{id}" is already in a match. Reject or withdraw that match first.',
  "reconciliation.no-open-post": 'No open post "{id}". Unmatched open posts: {sample}.',
  "reconciliation.open-post-taken": 'Open post "{id}" is already in a match. Reject or withdraw that match first.',
  "reconciliation.sides-differ":
    "The two sides differ by {difference} minor units (bank {bank}, ledger {ledger}). A match must sum to the same amount.",
  "reconciliation.not-reconciled":
    "Not reconciled: {unmatched} bank line(s) unmatched, {suggested} waiting for approval, {outstanding} minor units outstanding.",
  "reconciliation.match-decided": 'Match "{id}" is already {status}.',
  "reconciliation.match-not-suggested": 'Match "{id}" is {status}. Only a suggestion can be withdrawn.',
  "reconciliation.no-match": 'No match "{id}". Match ids: {ids}.',
} as const;

export const reconciliationMessages = /* @__PURE__ */ createMessages(RECONCILIATION_EN);
