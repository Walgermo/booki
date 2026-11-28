import { createMessages } from "./message-render.js";

/** The "expense." sentences, on their own: a module that needs only these loads only these. */
export const EXPENSE_EN = {
  "expense.what.submit": "Submitting a claim",
  "expense.what.accept-exception": "Accepting a policy exception",
  "expense.what.approve": "Approving a claim",
  "expense.what.reject": "Rejecting a claim",
  "expense.line-date": 'Line "{id}": the date must be YYYY-MM-DD, got {value}.',
  "expense.line-description": 'Line "{id}": the description must be text.',
  "expense.unknown-category": 'Line "{id}": "{category}" is not a category in the policy. Categories: {categories}.',
  "expense.line-amount":
    'Line "{id}": the amount is a whole number of minor units above zero (12345 for 123.45), got {value}.',
  "expense.amount-computed":
    'Line "{id}": the amount of a {kind} line is computed from the policy and cannot be set. Leave amountMinor out.',
  "expense.distance":
    'Line "{id}": distanceMeters is a whole number of metres above zero (8400 for 8.4 km), got {value}.',
  "expense.no-mileage-rate": 'Line "{id}": the policy has no mileage rate, so mileage cannot be claimed.',
  "expense.days": 'Line "{id}": days is a whole number above zero, got {value}.',
  "expense.unknown-per-diem-rate": 'Line "{id}": "{rate}" is not a per-diem rate in the policy. Rates: {rates}.',
  "expense.unknown-kind": 'Line "{id}": kind must be expense, mileage or per-diem, got "{value}".',
  "expense.missing-receipt": 'Line "{id}": {category} needs a receipt and none is attached.',
  "expense.over-limit": 'Line "{id}": {amount} is above the {category} limit of {limit} per line (minor units).',
  "expense.outside-period": 'Line "{id}": {date} is outside the claim period {start} to {end}.',
  "expense.future-date": 'Line "{id}": {date} is in the future (today is {today}).',
  "expense.no-claimant": "The claim has no claimant.",
  "expense.period": 'The claim period must be two dates as YYYY-MM-DD with the start first, got "{start}" to "{end}".',
  "expense.no-lines": "The claim has no lines.",
  "expense.line-twice": 'Line id "{id}" appears twice.',
  "expense.locked": 'Expense claim "{id}" is {status} and cannot be edited. Only a draft can change.',
  "expense.no-line": 'No line "{id}" on claim "{claim}". Lines: {lines}.',
  "expense.line-shape":
    'A line is an object such as {"kind":"expense","date":"2026-01-15","category":"travel","description":"Train","amountMinor":45000}.',
  "expense.set-line-shape": "setLine takes a line id and an object of the fields to change.",
  "expense.kind-change": 'Line "{id}" is a {kind} line and cannot become a {next} line. Remove it and add a new one.',
  "expense.already-submitted": 'Expense claim "{id}" is already {status}.',
  "expense.not-submittable": 'Claim "{id}" cannot be submitted: {issues}',
  "expense.actor-required": "{what} needs the id of the person doing it. Pass `actor`.",
  "expense.exceptions-closed": 'Expense claim "{id}" is {status}: its exceptions can no longer be accepted.',
  "expense.claimant-cannot-accept":
    '"{who}" is the claimant and cannot accept an exception on their own claim. Someone else must.',
  "expense.unknown-rule": '"{rule}" is not a policy rule. Rules: {rules}.',
  "expense.no-open-exception": 'Line "{id}" has no open {rule} exception. Open: {open}.',
  "expense.exception-reason-required": 'Accepting the {rule} exception on line "{id}" needs a reason.',
  "expense.not-approvable-status": 'Expense claim "{id}" is {status}. Only a submitted claim can be approved.',
  "expense.not-approvable": 'Claim "{id}" cannot be approved: {issues}',
  "expense.open-exceptions": 'Claim "{id}" has {count} policy exception(s) nobody has accepted: {exceptions}',
  "expense.claimant-cannot-approve": '"{who}" is the claimant and cannot approve their own claim. Someone else must.',
  "expense.not-rejectable-status": 'Expense claim "{id}" is {status}. Only a submitted claim can be rejected.',
  "expense.claimant-cannot-reject": '"{who}" is the claimant and cannot reject their own claim. Someone else must.',
  "expense.reject-reason-required": 'Rejecting claim "{id}" needs a reason.',
  "expense.line-unknown-field":
    'Line "{id}": no field "{field}". A line takes: {fields}. Distance as distanceKm (8.4) or distanceMeters (8400); money as amountMinor.',
} as const;

export const expenseMessages = /* @__PURE__ */ createMessages(EXPENSE_EN);
