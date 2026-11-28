import { createMessages } from "./message-render.js";

/** The "attestation." sentences, on their own: a module that needs only these loads only these. */
export const ATTESTATION_EN = {
  "attestation.person-only":
    'Setting an attestation to "{status}" is a person\'s decision: a person approves, rejects or escalates it with the buttons.',
} as const;

export const attestationMessages = /* @__PURE__ */ createMessages(ATTESTATION_EN);
