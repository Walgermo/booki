import { createMessages } from "./message-render.js";

/** The "supplier-invoice." sentences, on their own: a module that needs only these loads only these. */
export const SUPPLIER_INVOICE_EN = {
  "supplier-invoice.no-rule":
    "Invoice {id}: there is no company rule for approving without a person, so a person approves it. The ERP sets one with the `rule` option.",
  "supplier-invoice.rule-says-no":
    "Invoice {id}: the company rule does not allow approving it without a person. {reason} A person approves it.",
  "supplier-invoice.not-open": "Invoice {id} is {status} and can no longer change.",
  "supplier-invoice.reason-needed":
    'Invoice {id}: give the reason the person will read, for example "Second copy of 2917, already booked".',
  "supplier-invoice.what.correction": "A correction",
  "supplier-invoice.what.confirmation": "A confirmation",
  "supplier-invoice.what.approval": "An approval",
  "supplier-invoice.what.rejection": "A rejection",
  "supplier-invoice.this-supplier": "this supplier",
  "supplier-invoice.locked":
    'Supplier invoice "{id}" is {status} and cannot be edited. Only an invoice that is new or coded can change.',
  "supplier-invoice.field-amount":
    'Invoice "{id}": {field} is a whole number of minor units (12345 for 123.45), got {value}.',
  "supplier-invoice.field-date": 'Invoice "{id}": {field} must be a date as YYYY-MM-DD, got {value}.',
  "supplier-invoice.field-currency":
    'Invoice "{id}": currency is a three-letter ISO code such as NOK or USD, got {value}.',
  "supplier-invoice.field-text": 'Invoice "{id}": {field} must be text, got {value}.',
  "supplier-invoice.field-empty": 'Invoice "{id}": {field} cannot be empty.',
  "supplier-invoice.actor-required": "{what} needs the id of who did it.",
  "supplier-invoice.no-field": 'Invoice "{id}" has no field "{field}". Fields: {fields}.',
  "supplier-invoice.coding-account-required": 'Invoice "{id}": a coding needs an account number.',
  "supplier-invoice.coding-unknown-account":
    'Invoice "{id}": account "{account}" is not in the chart of accounts. Accounts: {accounts}.',
  "supplier-invoice.coding-dimensions":
    'Invoice "{id}": dimensions are an object of dimension key to value, such as {"costCentre":"40"}.',
  "supplier-invoice.amount-issue": "{field} is a whole number of minor units, got {value}.",
  "supplier-invoice.totals-mismatch":
    "Net {net} + tax {tax} is {sum}, but gross is {gross} (minor units). Correct netMinor, taxMinor or grossMinor.",
  "supplier-invoice.supplier-name-missing": "The supplier name is missing.",
  "supplier-invoice.invoice-number-missing": "The invoice number is missing.",
  "supplier-invoice.date-issue": '{field} must be a date as YYYY-MM-DD, got "{value}".',
  "supplier-invoice.due-before-invoice": "The due date {due} is before the invoice date {invoiceDate}.",
  "supplier-invoice.duplicate":
    'Invoice number "{number}" from {supplier} is also on {othersAndList}. Reject the copy or correct the invoice number.',
  "supplier-invoice.low-confidence": "Confirm or correct {fields}: read with confidence below {threshold}.",
  "supplier-invoice.no-coding": "The invoice has no coding. Propose an account.",
  "supplier-invoice.unknown-account": 'Account "{account}" is not in the chart of accounts.',
  "supplier-invoice.already-decided": 'Supplier invoice "{id}" is already {status}.',
  "supplier-invoice.not-approvable": 'Invoice "{id}" cannot be approved yet: {issues}',
  "supplier-invoice.not-rejectable":
    'Supplier invoice "{id}" is {status} and cannot be rejected. Only a new or coded invoice can.',
  "supplier-invoice.reason-required": 'Rejecting invoice "{id}" needs a reason.',
  "supplier-invoice.not-postable": 'Supplier invoice "{id}" is {status}. Only an approved invoice can be posted.',
  "supplier-invoice.no-invoice": 'No supplier invoice "{id}". Invoices: {ids}.',
} as const;

export const supplierInvoiceMessages = /* @__PURE__ */ createMessages(SUPPLIER_INVOICE_EN);
