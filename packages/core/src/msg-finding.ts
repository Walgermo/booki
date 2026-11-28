import { createMessages } from "./message-render.js";

/** The "finding." sentences, on their own: a module that needs only these loads only these. */
export const FINDING_EN = {
  "finding.unknown-category": '"{value}" is not a finding category. Categories: {categories}.',
  "finding.unknown-basis": '"{value}" is not a basis for a finding. Bases: {bases}.',
  "finding.actor-required": "A change to a finding needs the id of who made it.",
  "finding.field-text": 'Finding "{id}": {field} must be text, got {value}.',
  "finding.field-empty": 'Finding "{id}": {field} cannot be empty.',
  "finding.amount-format":
    'Finding "{id}": the amount is a whole number of minor units (125000 for 1250.00), got {value}.',
  "finding.currency-format": 'Finding "{id}": the currency is a three-letter ISO code such as NOK, got "{value}".',
  "finding.not-draft": 'Finding "{id}" is {status} and cannot be changed. Only a draft can; a person can reopen it.',
  "finding.id-required": "A finding needs a non-empty text id.",
  "finding.unknown-field": 'Finding "{id}": no field "{field}" can be edited. Fields: {fields}.',
  "finding.source-required": 'Finding "{id}": give the id of the evidence to cite.',
  "finding.source-twice": 'Finding "{id}" already cites "{source}".',
  "finding.issue.documented-without-sources":
    'Finding "{id}" is marked documented but cites no evidence. Link a source or change the basis.',
  "finding.issue.hypothesis": 'Finding "{id}" rests on a hypothesis: nothing on file shows it yet.',
  "finding.issue.confirmed-hypothesis":
    'Finding "{id}" is confirmed but rests on a hypothesis: nothing on file shows it.',
  "finding.issue.amount-without-currency": 'Finding "{id}" has an amount but no currency.',
  "finding.issue.misstatement-without-amount": 'Finding "{id}" is a misstatement without an amount (minor units).',
  "finding.not-confirmable": 'Finding "{id}" is not ready to confirm: {issues}',
  "finding.already-withdrawn": 'Finding "{id}" is already withdrawn by "{by}".',
  "finding.withdraw-reason":
    'Withdrawing finding "{id}" needs a reason of at least {min} characters, got {length}. It is kept with the file.',
  "finding.not-reopenable": 'Finding "{id}" is a draft already; there is nothing to reopen.',
  "finding.no-finding": 'No finding "{id}". Findings: {ids}.',
  "finding.unknown-source": 'No evidence "{source}" to cite. Evidence: {ids}.',
  "finding.confidential-agent": 'Finding "{id}" is confidential: an agent cannot change it. A person must.',
} as const;

export const findingMessages = /* @__PURE__ */ createMessages(FINDING_EN);
