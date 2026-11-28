import { createMessages } from "./message-render.js";

/** The "ledger." sentences, on their own: a module that needs only these loads only these. */
export const LEDGER_EN = {
  "ledger.range-start-format": 'The start of the range must be a date written YYYY-MM-DD, got "{value}".',
  "ledger.range-end-format": 'The end of the range must be a date written YYYY-MM-DD, got "{value}".',
  "ledger.range-order": "The range starts {from} and ends {to}. The start must be on or before the end.",
  "ledger.entry-amounts":
    'Ledger entry "{id}": debit and credit are whole numbers of minor units, zero or above, got debit {debit} and credit {credit}.',
  "ledger.entry-date": 'Ledger entry "{id}": the date must be written YYYY-MM-DD, got "{value}".',
  "ledger.voucher-difference": "{voucher} ({difference} minor units)",
  "ledger.opening-off": ", and opening balances that sum to {opening} instead of 0",
  "ledger.split-voucher": " Every voucher balances on its own, so a voucher is split across the start of the range.",
  "ledger.unbalanced-vouchers": " Vouchers that do not balance: {namedCommaList}.",
  "ledger.unbalanced-vouchers-more": " Vouchers that do not balance: {namedCommaList} and {count} more.",
  "ledger.not-balanced":
    "The ledger does not balance: debit {debit} and credit {credit} in the range{opening}. Debit minus credit is {difference} minor units.{tail}",
  "ledger.no-account": 'No account "{number}" in the ledger. Accounts: {accounts}.',
  "ledger.period-code":
    'Period {which} must be a period code such as 2026 (a year), 2026-03 (a month) or 2026-T2 (a two-month term), got "{value}".',
  "ledger.same-periods": "Period A and period B are both {code}. Give two different periods to compare.",
  "ledger.no-voucher": 'No voucher "{key}" in this ledger. Vouchers include: {numbers}.',
} as const;

export const ledgerMessages = /* @__PURE__ */ createMessages(LEDGER_EN);
