import { createMessages } from "./message-render.js";

/** The "signoff." sentences, on their own: a module that needs only these loads only these. */
export const SIGNOFF_EN = {
  "signoff.unsaved": 'Document "{id}" has unsaved changes. Save first, then sign.',
  "signoff.saving": 'Document "{id}" is still saving. Sign when it is saved.',
  "signoff.conflict": 'Document "{id}" changed somewhere else. Reload it, then sign the version you see.',
  "signoff.empty": 'Document "{id}" has nothing in it to sign.',
  "signoff.unknown-level": 'No sign-off level "{level}". Levels: {levels}.',
  "signoff.needs-earlier": '"{level}" needs "{earlier}" signed first.',
  "signoff.already-signed": '"{level}" is already signed on version {version}.',
  "signoff.four-eyes": 'The person who performed the work cannot also sign "{level}": another person reviews it.',
  "signoff.reason-required":
    "Give a reason of at least {min} characters for withdrawing: it is kept with the signature.",
  "signoff.not-signed": '"{level}" is not signed, so there is nothing to withdraw.',
  "signoff.open-points": 'Document "{id}" still has {count} open point(s). Close them before signing.',
} as const;

export const signoffMessages = /* @__PURE__ */ createMessages(SIGNOFF_EN);
