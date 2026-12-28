/**
 * @booki-aui/primitives/accounting: the controls for accounting. Vouchers,
 * ledgers, invoices, payments, bank and VAT, the close and the chart of
 * accounts.
 * Built on `@booki-aui/primitives/base`.
 */
// Brings ui-sdk's public renderer types into the build, so the emitted
// declarations name them from "@ui-sdk/core/renderer" rather than inlining
// ui-sdk's private files.
import type {} from "@ui-sdk/core/renderer";

export {
  type AgentItem as AccountPickerAgentItem,
  type AccountPickerOptions,
  type AccountPickerState,
  resolveAccount,
  accountPicker,
} from "./account-picker.js";
export {
  type AgentItem as AccountingPeriodSelectAgentItem,
  type AccountingPeriodOptions,
  type AccountingPeriodState,
  buildItems,
  resolveInitial,
  accountingPeriod,
} from "./accounting-period-select.js";
export {
  type Details as AgedBalancesDetails,
  type Options as AgedBalancesOptions,
  type AgingTotals,
  type AgedParty,
  agedBalances,
} from "./aged-balances.js";
export {
  type Details as AgingChartDetails,
  type AgingBucketTotal,
  type AgingChartDrilled,
  type Options as AgingChartOptions,
  DEFAULT_TOP,
  report,
  agingChart,
} from "./aging-chart.js";
export {
  type BankAccountValue,
  type BankKind,
  type BankAccountOptions,
  type BankAccountState,
  toValue,
  bankAccount,
} from "./bank-account-input.js";
export {
  type BankReconciliationOptions,
  nextId,
  bankReconciliation,
} from "./bank-reconciliation.js";
export {
  type Details as CashflowWaterfallDetails,
  type CashflowStep,
  type WaterfallStep as CashflowWaterfallWaterfallStep,
  type Options as CashflowWaterfallOptions,
  cashflowWaterfall,
} from "./cashflow-waterfall.js";
export {
  type Options as CloseChecklistOptions,
  closeChecklist,
} from "./close-checklist.js";
export {
  type Options as ExpenseClaimOptions,
  NO_POLICY,
  type ExpenseExceptionState,
  policyOf,
  todayOf,
  closed,
  heldAsDraft,
  expenseClaim,
} from "./expense-claim.js";
export {
  type FinancialDateOptions,
  type FinancialDateState,
  defaultLabel,
  financialDate,
} from "./financial-date-field.js";
export {
  type Details as ChartOfAccountsDetails,
  type Options as ChartOfAccountsOptions,
  type ChartTaxCode,
  type StandardAccount,
  type ChartRow,
  type ChartClassSummary,
  type EditableField,
  PROPOSE_FORMAT,
  chartColumns,
  matchingAccounts,
  activeKey,
  cellKey,
  chartOfAccounts,
} from "./chart-of-accounts.js";
export {
  type Details as FixedAssetRegisterDetails,
  type Options as FixedAssetRegisterOptions,
  type AssetRow,
  DEFAULT_EXPENSE,
  DEFAULT_ACCUMULATED,
  thisMonth,
  type Core,
  runOptions,
  fixedAssetRegister,
} from "./fixed-asset-register.js";
export {
  type IbanOptions,
  type IbanState,
  ibanInput,
} from "./iban-input.js";
export {
  type Options as InvoiceEditorOptions,
  type InvoiceLinePatch,
  safeTotals,
  nextLineId,
  invoiceEditor,
} from "./invoice-editor.js";
export {
  type InvoiceNumberOptions,
  type InvoiceNumberState,
  invoiceNumber,
} from "./invoice-number-input.js";
export {
  type Details as LedgerTableDetails,
  type LedgerVoucherRef,
  type LedgerView,
  type LedgerDocument,
  type LedgerVoucherSummary,
  type Options as LedgerTableOptions,
  DEFAULT_PAGE_SIZE,
  range,
  voucherLines,
  voucherSummary,
  bound,
  ledgerTable,
} from "./ledger-table.js";
export {
  type OrganizationNumberOptions,
  type OrganizationNumberState,
  organizationNumber,
} from "./organization-number-input.js";
export {
  type Options as PaymentBatchOptions,
  type PaymentSummary,
  paymentBatch,
} from "./payment-batch.js";
export {
  type RefKind,
  type PaymentReferenceOptions,
  type PaymentReferenceState,
  normalizeValue,
  computeValid,
  paymentReference,
} from "./payment-reference-input.js";
export {
  type Options as PeriodLockOptions,
  periodLock,
} from "./period-lock.js";
export {
  type Options as SupplierInvoiceInboxOptions,
  type SupplierInvoiceSummary,
  AMOUNTS,
  SECRET_FIELD,
  contextOf,
  supplierInvoiceInbox,
} from "./supplier-invoice-inbox.js";
export {
  type AgentItem as TaxCodeSelectAgentItem,
  type TaxCodeSelectOptions,
  type TaxCodeSelectState,
  resolveCode,
  taxCodeSelect,
} from "./tax-code-select.js";
export {
  type Details as VatReturnDetails,
  type VatBoxSummary,
  type VatReturnSubmission,
  type Options as VatReturnOptions,
  NO_BOXES,
  compute,
  drill,
  vatReturn,
} from "./vat-return.js";
export {
  type VoucherComposerOptions,
  type LineField,
  type RowError,
  type EditState,
  InvalidAmountError,
  draftKey,
  lineOf,
  amountText,
  type LineExtras,
  rulesOf,
  postingOf,
  withBalance,
  voucherComposer,
} from "./voucher-composer.js";

export { taxAllocation } from "./tax-allocation.js";

export { exchangeRateField } from "./exchange-rate-field.js";
