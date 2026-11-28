import { createMessages } from "./message-render.js";

/** The "activity." sentences, on their own: a module that needs only these loads only these. */
export const ACTIVITY_EN = {
  "activity.actor-required": "Logging or scheduling needs the id of whoever does it.",
  "activity.id-required": "An activity needs a non-empty text id.",
  "activity.field-text": 'Activity "{id}": {field} must be text, got {value}.',
  "activity.field-empty": 'Activity "{id}": {field} cannot be empty.',
  "activity.kind":
    'Activity "{id}": no kind "{kind}" to log. Kinds: {kinds}. Something still to come is a task: scheduleTask.',
  "activity.at-format":
    'Activity "{id}": when it happened is written YYYY-MM-DD or as an ISO time like 2026-03-02T09:00:00Z, got "{value}".',
  "activity.in-future": 'Activity "{id}" is dated {at}, which has not happened yet. Schedule a task instead.',
  "activity.due-date-format": 'Activity "{id}": the due date is written YYYY-MM-DD, got "{value}".',
  "activity.not-task": 'Activity "{id}" is a {kind}, not a task.',
  "activity.task-done": 'Task "{id}" was already done at {at}.',
  "activity.no-activity": 'No activity "{id}". Activities: {ids}.',
  "activity.no-assignee": 'Task "{id}": no assignee "{assignee}". People: {people}.',
  "activity.issue.no-evidence":
    'Activity "{id}" has nothing to check it against: no calendar event, call log or minutes.',
  "activity.issue.overdue": 'Task "{id}" was due {due} and is not done.',
} as const;

export const activityMessages = /* @__PURE__ */ createMessages(ACTIVITY_EN);
