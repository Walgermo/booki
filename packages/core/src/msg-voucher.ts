import { createMessages } from "./message-render.js";

/** The "voucher." sentences, on their own: a module that needs only these loads only these. */
export const VOUCHER_EN = {
  "voucher.amount-format": "{field} must be a non-negative integer in minor units (e.g. 12500 = 125.00), got {value}",
  "voucher.account-required": "Voucher line account must be a non-empty account number, got {value}",
  "voucher.debit-and-credit":
    "A voucher line takes a debit or a credit, not both (account {account}: debitMinor {debit}, creditMinor {credit}). Split it into two lines.",
  "voucher.account-needed":
    'A line needs an account: addLine("7140") or addLine({ account: "7140", debitMinor: 250000 }). Accounts: {sample}{more}.',
  "voucher.unknown-account": "Account {account} is not in the chart of accounts. Valid accounts include: {sample}.",
  "voucher.unknown-account-more":
    "Account {account} is not in the chart of accounts. Valid accounts include: {sample}, … ({count} accounts).",
  "voucher.unknown-vat-code": "No VAT code {code}. Valid codes: {codes}.",
  "voucher.vat-code-not-allowed": "Account {account} cannot be posted with VAT code {code}. It allows: {codes}.",
  "voucher.unknown-department": "No department {code}. Valid departments include: {sample}.",
  "voucher.unknown-project": "No project {code}. Valid projects include: {sample}.",
  "voucher.unknown-dimension-kind": "No {kind} {code}. Valid {kind}s include: {sample}.",
  "voucher.unknown-dimension": "No dimension {key}. Dimensions: {keys}.",
  "voucher.unknown-dimension-value": "No {name} {code}. Valid values include: {sample}.",
  "voucher.vat-twice":
    "Line {id} on {account} has VAT code {code} ({percent} %), so its amount includes VAT and the VAT is posted for it. The separate line on {vatAccount} counts the VAT twice. Enter {account} with the amount including VAT and remove the {vatAccount} line, or remove the VAT code from line {id}.",
  "voucher.no-amount": "The voucher has no amount: every line is zero.",
  "voucher.no-lines": "The voucher has no lines.",
  "voucher.out-of-balance": "Out of balance by {difference} minor units (debit minus credit).",
  "voucher.line-issue": "Line {id}: {message}",
  "voucher.line-needs-department": "Line {id} (account {account}) needs a department.",
  "voucher.line-needs-project": "Line {id} (account {account}) needs a project.",
  "voucher.line-needs-dimension": "Line {id} (account {account}) needs a {name}.",
  "voucher.line-vat-code": "Line {id} (account {account}) has VAT code {code}; it allows {codes}.",
  "voucher.not-postable": "Voucher is not postable. {issues}",
  "voucher.unbalanced": "Voucher out of balance by {difference} minor units",
  "voucher.sales-amount-format": "amountMinor must be a non-negative integer, got {value}",
  "voucher.extras-not-object":
    'The fifth addLine argument is an object like {"vatCode":"…","department":"…","project":"…"}; got {got}.',
  "voucher.lines-not-list": "setLines takes a list of voucher lines; got {got}.",
  "voucher.line-no-id": "Voucher line {index} needs a string id.",
  "voucher.line-twice": 'Voucher line id "{id}" appears twice.',
  "voucher.no-line": 'No voucher line "{id}". Line ids: {ids}.',
  "voucher.no-base-currency": "The voucher has no base currency, so a foreign amount cannot be converted.",
  "voucher.foreign-currency": 'setForeign: the currency is a three-letter code like "EUR", got {got}. Write {format}.',
  "voucher.foreign-amount":
    "setForeign: the amount is a whole number of minor units of the foreign currency (for USD or NOK, 42000 is 420.00; JPY has no decimals, KWD three), got {got}. Write {format}.",
  "voucher.foreign-rate":
    "setForeign: the rate is a whole number of millionths above zero (10.5 is 10500000), got {got}. Write {format}.",
} as const;

export const voucherMessages = /* @__PURE__ */ createMessages(VOUCHER_EN);
