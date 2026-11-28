import { createMessages } from "./message-render.js";

/** The "attachment." sentences, on their own: a module that needs only these loads only these. */
export const ATTACHMENT_EN = {
  "attachment.unknown-kind": '"{kind}" is not an attachment kind. Kinds: {kinds}.',
  "attachment.id-required": "An attachment needs an id.",
  "attachment.file-name-required": 'Attachment "{id}" needs a file name.',
  "attachment.media-type": 'Attachment "{id}": the media type looks like "application/pdf", got "{value}".',
  "attachment.size": 'Attachment "{id}": the size is a whole number of bytes, got {value}.',
  "attachment.sha256": 'Attachment "{id}": sha256 is 64 hex characters, got "{value}".',
  "attachment.page": 'Attachment "{id}": the page is a whole number from 1, got {value}.',
  "attachment.box": 'Attachment "{id}": the box is [x, y, width, height] in thousandths of the page, each 0 to 1000.',
  "attachment.linker-required": 'Linking attachment "{id}" needs the id of who linked it.',
  "attachment.already-linked": 'Attachment "{id}" is already linked to this entry.',
  "attachment.same-file":
    'Attachment "{id}" ({fileName}) is the same file as "{otherId}" ({otherFileName}): same SHA-256. It is not linked twice.',
  "attachment.not-found": 'No attachment "{id}" on this entry. Linked: {linked}.',
  "attachment.locked-kind": 'The entry is locked: the kind of attachment "{id}" cannot be changed.',
  "attachment.locked-remove": 'The entry is locked: attachment "{id}" ({fileName}) cannot be removed.',
  "attachment.not-evidenced":
    "The entry is not evidenced: missing {missing}. Link a file of that kind, or set the kind of one that is linked.",
  "attachment.no-file": 'No file "{id}" to link. Available: {ids}.',
} as const;

export const attachmentMessages = /* @__PURE__ */ createMessages(ATTACHMENT_EN);
