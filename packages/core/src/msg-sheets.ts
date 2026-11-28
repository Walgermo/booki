import { createMessages } from "./message-render.js";

/** The "sheets." sentences, on their own: a module that needs only these loads only these. */
export const SHEETS_EN = {
  "sheets.no-sheet": 'No open sheet "{key}". Open: {keys}.',
} as const;

export const sheetsMessages = /* @__PURE__ */ createMessages(SHEETS_EN);
