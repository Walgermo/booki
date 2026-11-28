import { createMessages } from "./message-render.js";

/** The "reference." sentences, on their own: a module that needs only these loads only these. */
export const REFERENCE_EN = {
  "reference.kid-only": 'generateKid is only for KID references; this reference is kind "{kind}". Use setReference.',
  "reference.kid-failed": 'Could not generate a KID from "{seed}". Give the digits it is built from.',
} as const;

export const referenceMessages = /* @__PURE__ */ createMessages(REFERENCE_EN);
