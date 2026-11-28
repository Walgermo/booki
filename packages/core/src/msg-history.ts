import { createMessages } from "./message-render.js";

/** The "history." sentences, on their own: a module that needs only these loads only these. */
export const HISTORY_EN = {
  "history.later-changes": 'Later changes came after history entry "{id}"; undo those first.',
  "history.no-entry": 'No history entry "{id}". Entries: {entries}.',
} as const;

export const historyMessages = /* @__PURE__ */ createMessages(HISTORY_EN);
