import { createMessages } from "./message-render.js";

/** The "permissions." sentences, on their own: a module that needs only these loads only these. */
export const PERMISSIONS_EN = {
  "permissions.duty.approve-release": "The person who approved a payment run cannot also release it.",
  "permissions.duty.post-sign-off": "The person who posted cannot sign off the close of the same work.",
  "permissions.duty.invoice-payment": "The person who approved the invoice cannot approve its payment.",
  "permissions.duty.prepare-review": "The person who prepared the work cannot also review it.",
  "permissions.duty.eqcr": "The quality reviewer must not have prepared, reviewed or concluded work on the engagement.",
  "permissions.signed-out": 'Nobody is signed in, so "{permission}" is refused.',
  "permissions.wrong-entity": '"{id}" does not work in entity "{entity}".',
  "permissions.none-defined": "none defined",
  "permissions.denied": '"{id}" may not do "{permission}". It takes one of these roles: {roles}.',
  "permissions.policy-unknown":
    'The "{domain}" policy uses "{permission}", which it does not declare and no policy it uses declares. Declared: {known}.',
  "permissions.policy-confirm":
    'The "{domain}" policy gives "{permission}" a confirm sentence, but only a permission a person must use (personOnly) can have one, and it cannot be empty.',
  "permissions.no-confirm":
    'The policy has no confirm sentence for "{permission}". Give it `personOnly: true` and a `confirm` sentence in definePolicy.',
} as const;

export const permissionsMessages = /* @__PURE__ */ createMessages(PERMISSIONS_EN);
