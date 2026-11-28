import { createMessages } from "./message-render.js";

/** The "request." sentences, on their own: a module that needs only these loads only these. */
export const REQUEST_EN = {
  "request.what.draft": "Drafting a client request",
  "request.what.send": "Sending a client request",
  "request.what.decide": "Judging a client's answer",
  "request.what.remind": "Reminding the client",
  "request.actor-required": "{what} needs the id of whoever does it.",
  "request.field-text": 'Request "{id}": {field} must be text, got {value}.',
  "request.field-empty": 'Request "{id}": {field} cannot be empty.',
  "request.due-date-format": 'Request "{id}": the due date is written YYYY-MM-DD, got "{value}".',
  "request.email-format": 'Request "{id}": the recipient\'s email is not a valid address.',
  "request.id-required": "A client request needs a non-empty text id.",
  "request.unknown-field": 'Request "{id}": no field "{field}" can be edited. Fields: {fields}.',
  "request.not-draft": 'Request "{id}" is {status}. Only a draft can be changed or sent.',
  "request.not-waiting": 'Request "{id}" is {status}, so it is not waiting for the client.',
  "request.not-judgeable": 'Request "{id}" is {status}. Only an answered request can be judged.',
  "request.not-answered": 'Request "{id}" is {status}: there is no answer from the client to rely on.',
  "request.answer-required": 'Request "{id}": the answer cannot be empty.',
  "request.reject-reason": 'Finding the answer to request "{id}" insufficient needs a reason the client can act on.',
  "request.issue.no-due-date": 'Request "{id}" has no due date.',
  "request.issue.overdue": 'Request "{id}" was due {due} and is still waiting for the client.',
  "request.issue.awaiting-decision": 'Request "{id}" is answered; a person judges whether the answer is enough.',
  "request.no-request": 'No client request "{id}". Requests: {ids}.',
} as const;

export const requestMessages = /* @__PURE__ */ createMessages(REQUEST_EN);
