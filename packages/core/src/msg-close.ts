import { createMessages } from "./message-render.js";

/** The "close." sentences, on their own: a module that needs only these loads only these. */
export const CLOSE_EN = {
  "close.no-task": 'No close task "{id}". Tasks: {tasks}.',
  "close.task-twice": 'Close task id "{id}" appears twice.',
  "close.missing-dependency": 'Close task "{id}" depends on "{dep}", which does not exist.',
  "close.loop": "Close tasks depend on each other in a loop: {path}.",
  "close.already-finished": 'Close task "{id}" is already {status}.',
  "close.waits-for": 'Close task "{id}" waits for: {blockers}.',
  "close.no-actor": "Say who did it: the person is empty.",
  "close.not-done": 'Close task "{id}" is not done yet, so it cannot be signed off.',
  "close.already-signed": 'Close task "{id}" is already signed off by "{by}".',
  "close.doer-cannot-sign": '"{by}" did close task "{id}" and cannot also sign it off. A second person must.',
  "close.reopen-blocked":
    'Close task "{id}" cannot be reopened while these build on it: {dependents}. Reopen them first.',
  "close.not-ready": "Not ready to close: {open} task(s) open, {awaiting} waiting for sign-off.",
  "close.not-ready-with-ready":
    "Not ready to close: {open} task(s) open, {awaiting} waiting for sign-off. Can be done now: {ready}.",
} as const;

export const closeMessages = /* @__PURE__ */ createMessages(CLOSE_EN);
