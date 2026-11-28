import { createMessages } from "./message-render.js";

/** The "invoice." sentences, on their own: a module that needs only these loads only these. */
export const INVOICE_EN = {
  "invoice.line-missing":
    "Line {id} needs {fields}. A line takes: description, quantity (2.5) or quantityMilli (2500), unitPriceMinor (98000 is 980,00), taxRate (25 is 25 %) or taxRateBp (2500), taxCategory (S, Z, E, AE, K), discountPercent or discountBp.",
  "invoice.line-shape":
    'Line {id}: give the line as one object, for example with description "Kursdag", quantity 2.5, unitPriceMinor 98000 and taxRate 25. A line takes: description, quantity (2.5) or quantityMilli (2500), unitPriceMinor (98000 is 980,00), taxRate (25 is 25 %) or taxRateBp (2500), taxCategory (S, Z, E, AE, K), discountPercent or discountBp.',
  "invoice.line-unknown-field":
    'Line {id}: no field "{field}". A line takes: description, quantity (2.5) or quantityMilli (2500), unitPriceMinor (98000 is 980,00), taxRate (25 is 25 %) or taxRateBp (2500), taxCategory (S, Z, E, AE, K), discountPercent or discountBp.',
  "invoice.line-not-a-number":
    "Line {id}: {field} must be a number, got {value}. A line takes: description, quantity (2.5) or quantityMilli (2500), unitPriceMinor (98000 is 980,00), taxRate (25 is 25 %) or taxRateBp (2500), taxCategory (S, Z, E, AE, K), discountPercent or discountBp.",
  "invoice.what.quantity": "quantity (in thousandths)",
  "invoice.what.unit-price": "unit price (minor units)",
  "invoice.what.discount": "discount (basis points)",
  "invoice.invalid-tax-rate":
    "Tax rate in basis points must be finite, non-negative and within the safe numeric range, got {value}.",
  "invoice.what.tax-rate": "tax rate (basis points)",
  "invoice.line-whole": 'Line "{id}": {what} is a whole number of at least {min}, got {value}.',
  "invoice.discount-too-high": 'Line "{id}": a discount cannot be more than 10000 basis points (100%).',
  "invoice.unknown-tax-category": 'Line "{id}": "{category}" is not a tax category. Use one of {categories}.',
  "invoice.category-no-tax": 'Line "{id}": tax category {category} carries no tax, so the rate must be 0.',
  "invoice.standard-needs-rate": 'Line "{id}": category S needs a rate above 0. Use Z for zero rated.',
  "invoice.locked": "Invoice {number} is {status} and cannot be edited. Correct it with a credit note.",
  "invoice.credit-note-locked": "Credit note {number} is {status} and cannot be edited. Correct it with a credit note.",
  "invoice.no-lines": "The invoice has no lines.",
  "invoice.customer-vat-number": "Reverse charge (AE) and intra-community (K) lines need the customer's VAT number.",
  "invoice.credit-note-needs-original": "A credit note must say which invoice it corrects.",
  "invoice.credit-note-original-missing": 'The credit note points at invoice "{id}", which was not found.',
  "invoice.original-not-creditable": 'Invoice "{id}" is {status}; only a finalized or paid invoice can be credited.',
  "invoice.credit-currency-mismatch":
    "Credit note {note} is in {currency}. It must use {originalCurrency}, the currency of invoice {original}.",
  "invoice.amount-out-of-range": "Invoice calculation gives {value} minor units, outside the safe integer range.",
  "invoice.credit-too-large":
    "The credit note is {gross} minor units, but only {open} is left to credit on invoice {number}.",
  "invoice.only-credit-note-points": "Only a credit note can point at another invoice.",
  "invoice.not-ready": "Not ready to finalize: {issues}",
  "invoice.number-required": "A finalized invoice needs a number.",
  "invoice.number-used": "Invoice number {number} is already used. Numbers are never reused.",
  "invoice.only-invoice-creditable": "Only an invoice can be credited.",
  "invoice.nothing-to-credit": "Invoice {number} is {status}; there is nothing to credit.",
  "invoice.no-line": 'No invoice line "{id}". Lines: {lines}.',
} as const;

export const invoiceMessages = /* @__PURE__ */ createMessages(INVOICE_EN);
