import type { MessageLanguage } from "../message-render.js";

/** Built-in countries, or any code you pass a profile for. */
export type CountryCode = "NO" | "US" | "SE" | "DK" | "GB" | "DE" | (string & {});

/** A language Booki's own words come in: English or Norwegian bokmål. */
export type BookiLanguage = MessageLanguage;

/** ISO 4217 code. */
export type BookiCurrency = string;

export type TaxCode = {
  code: string;
  label: string;
  percent: number;
};

/** The words the controls every industry uses need: amounts, dates, approvals, dialogs. */
export type BookiBaseCopy = {
  amount: string;
  cancel: string;
  close: string;
  none: string;
  invalidAmount: string;
  date: string;
  text: string;
  select: string;
  emptyAudit: string;
  approve: string;
  reject: string;
  escalate: string;
  typeToConfirm: string;
  exceptionTitle: string;
  proposedByAgent: string;
};

/** The words of the accounting controls: vouchers, payments, reconciliation, invoices, attestation. */
export type BookiAccountingCopy = {
  amountExTax: string;
  withTax: string;
  payee: string;
  bankAccount: string;
  paymentReference: string;
  memo: string;
  fee: string;
  confirmPayment: string;
  postVoucher: string;
  balanced: string;
  unbalanced: string;
  debit: string;
  credit: string;
  account: string;
  accountName: string;
  dimensions: string;
  /** Editable voucher lines. */
  department: string;
  project: string;
  line: string;
  addLine: string;
  removeLine: string;
  reconciliation: string;
  bankStatement: string;
  ledger: string;
  matchSelected: string;
  selectToMatch: string;
  difference: string;
  suggestions: string;
  noSuggestions: string;
  nothingUnmatched: string;
  reconciled: string;
  notReconciled: string;
  outstanding: string;
  customer: string;
  paymentSent: string;
  scaVerified: string;
  selectAccount: string;
  organizationNumber: string;
  invoiceNumber: string;
  /** The help line under an invoice number field. */
  invoiceNumberHint: string;
  invoiceDate: string;
  dueDate: string;
  postingDate: string;
  period: string;
  attestation: string;
  attestationPending: string;
  attestationApproved: string;
  attestationRejected: string;
  attestationEscalated: string;
};

/** Every word a profile carries: the base's and accounting's. */
export type BookiLocaleCopy = BookiBaseCopy & BookiAccountingCopy;

/**
 * What every industry needs from a country: its language and number format,
 * its currency, and the base controls' words. A booking system or a clinic
 * passes this alone; `completeProfile` fills in the rest.
 */
export type BookiBaseLocale = {
  country: CountryCode;
  /** How numbers, money and dates are written, such as "nb-NO". */
  locale: string;
  /**
   * The language of Booki's words, whatever the country: a company in Norway
   * can have an English screen. Left out, it is Norwegian for `NO` and English
   * for every other country. See `inLanguage`.
   */
  language?: BookiLanguage;
  currency: BookiCurrency;
  minorDigits: number;
  copy: BookiBaseCopy;
};

/**
 * What accounting needs from a country on top of the base: VAT, bank account
 * and payment reference formats, the company number, strong authentication,
 * the chart of accounts, and the accounting controls' words.
 */
export type BookiAccountingLocale = {
  tax: {
    label: string;
    defaultPercent: number;
    codes: TaxCode[];
  };
  bankAccount: {
    kind: "kontonummer" | "routing-account" | "iban";
    label: string;
    description: string;
  };
  paymentReference: {
    kind: "kid" | "memo";
    label: string;
    description: string;
  };
  organizationNumber: {
    kind: "orgnr" | "ein" | "se-orgnr" | "dk-cvr" | "generic";
    label: string;
    description: string;
    placeholder?: string;
    /** Shown when the number fails its check. */
    invalid?: string;
  };
  period: {
    defaultGranularity: "year" | "month" | "vat-term";
    label: string;
  };
  sca: {
    kind: "bankid" | "passkey";
    brand: string;
    title: string;
    description: string;
    openLabel: string;
    pendingLabel: string;
    doneLabel: string;
  };
  accounts: {
    bank: { number: string; name: string };
    receivable: { number: string; name: string };
    revenue: { number: string; name: string };
    taxPayable: { number: string; name: string };
    expense: { number: string; name: string };
  };
  demo: {
    companyName: string;
    lineDescription: string;
  };
  copy: BookiAccountingCopy;
};

/** A whole country profile, as Booki ships them: the base and accounting. */
export type BookiLocaleProfile = BookiBaseLocale & BookiAccountingLocale;
