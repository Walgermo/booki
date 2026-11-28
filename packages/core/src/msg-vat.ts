import { createMessages } from "./message-render.js";

/** The "vat." sentences, on their own: a module that needs only these loads only these. */
export const VAT_EN = {
  "vat.what.mark-ready": "Marking a VAT return ready",
  "vat.what.submit": "Submitting a VAT return",
  "vat.schema-no-boxes": "The VAT return schema has no boxes.",
  "vat.box-twice": 'Box id "{id}" appears twice in the schema.',
  "vat.box-kind": 'Box "{id}": the kind must be "base", "tax" or "total", got "{value}".',
  "vat.box-sign": 'Box "{id}": the sign must be 1 or -1, got {value}.',
  "vat.total-needs-formula": 'Box "{id}" is a total and needs a formula: the ids of the boxes it adds up.',
  "vat.total-no-codes": 'Box "{id}" is a total, so it takes no VAT codes. Put the codes on the boxes it adds up.',
  "vat.formula-not-total": 'Box "{id}" has a formula but is not a total. Only a "total" box adds up other boxes.',
  "vat.unknown-ref": 'Box "{id}" adds up box "{ref}", which is not in the schema. Boxes: {boxes}.',
  "vat.formula-loop": 'Box "{id}" adds itself up through its formula.',
  "vat.period-code":
    'A VAT return is for a period given as a code such as 2026 (a year), 2026-03 (a month) or 2026-T2 (a two-month term), got "{value}".',
  "vat.schema-unusable": "The VAT return schema cannot be used: {issues}",
  "vat.transaction-date":
    'VAT transaction for voucher "{voucher}": the date must be written YYYY-MM-DD, got "{value}".',
  "vat.transaction-amounts":
    'VAT transaction for voucher "{voucher}": base and tax are whole numbers of minor units, got base {base} and tax {tax}.',
  "vat.no-box": 'No box "{id}" in this VAT return. Boxes: {boxes}.',
  "vat.unmapped":
    "{count} transaction(s) in {period} use VAT code(s) {codes}, which no box of the return takes. Vouchers: {vouchers}. Correct the code on the voucher or add the code to a box in the schema.",
  "vat.not-ready": "The VAT return for {period} is not ready: {issues}",
  "vat.actor-required": "{doing} needs the id of the person doing it.",
  "vat.not-draft": "The VAT return for {period} is {status}. Only a draft can be marked ready.",
  "vat.already-submitted": "The VAT return for {period} is already submitted and cannot be changed.",
  "vat.still-draft": "The VAT return for {period} is a draft. A person must mark it ready before it is submitted.",
  "vat.second-person":
    '"{who}" marked this VAT return ready and cannot also submit it. A second person must submit it.',
  "vat.box-is-total": 'Box "{id}" is a total of boxes {boxes} and has no vouchers of its own. Open one of those.',
} as const;

export const vatMessages = /* @__PURE__ */ createMessages(VAT_EN);
