import { localeMessages } from "../msg-locale.js";
import type { BookiLanguage, BookiLocaleCopy, BookiLocaleProfile } from "./types.js";

/** The languages Booki's own words come in. */
export const BOOKI_LANGUAGES: readonly BookiLanguage[] = ["en", "nb"];

/**
 * The words of the country sections, and the few `copy` words that differ by
 * country: Norwegian, then English. A profile's word is found here by its text.
 */
const PAIRS: readonly (readonly [nb: string, en: string])[] = [
  ["MVA", "VAT"],
  ["MVA (moms)", "VAT (moms)"],
  ["MVA (USt)", "VAT (USt)"],
  ["Salgsavgift", "Sales tax"],
  ["avgift", "tax"],
  ["Beløp eks. mva", "Amount excl. VAT"],
  ["Beløp eks. avgift", "Amount excl. tax"],
  ["Med {percent}% mva", "With {percent}% VAT"],
  ["Med {percent}% avgift", "With {percent}% tax"],
  ["Kontonummer", "Account number"],
  ["11 siffer, formatert som XXXX XX XXXXX", "11 digits, formatted as XXXX XX XXXXX"],
  ["Bankkonto", "Bank account"],
  ["ABA-rutenummer (9 siffer) + kontonummer", "ABA routing (9 digits) + account number"],
  ["Internasjonalt kontonummer", "International bank account number"],
  ["KID", "KID"],
  ["Kundeidentifikasjon, 4–25 siffer", "Customer identification, 4–25 digits"],
  ["Referanse", "Reference"],
  ["Betalingsmelding", "Payment memo"],
  ["Betalingsreferanse", "Payment reference"],
  ["Faktura- eller betalingsreferanse", "Invoice or remittance reference"],
  ["Organisasjonsnummer", "Organization number"],
  ["9 siffer, mod11", "9 digits, mod11"],
  ["EIN", "EIN"],
  ["10 siffer, Luhn-kontroll", "10 digits, Luhn check"],
  ["Ugyldig organisationsnummer", "Invalid organisationsnummer"],
  ["CVR-nummer", "CVR number"],
  ["8 siffer, mod 11", "8 digits, mod 11"],
  ["Ugyldig CVR-nummer", "Invalid CVR number"],
  ["Selskapsnummer", "Company number"],
  ["Nummer i Companies House, 8 tegn", "Companies House number, 8 characters"],
  ["Skriv inn selskapsnummeret", "Enter the company number"],
  ["Registernummer", "Company register number"],
  ["Nummer i Handelsregister", "Handelsregister number"],
  ["Skriv inn registernummeret", "Enter the register number"],
  ["Periode", "Period"],
  ["Bekreft med BankID", "Confirm with BankID"],
  ["Mock SCA-flyt. Ingen ekte BankID-kall i MVP.", "Mock SCA step. No live BankID calls in MVP."],
  ["Åpne BankID", "Open BankID"],
  ["Åpner BankID…", "Opening BankID…"],
  ["Identitet bekreftet", "Identity verified"],
  ["Bekreft med passnøkkel", "Confirm with passkey"],
  ["Mock SCA-steg. Ingen ekte WebAuthn i MVP.", "Mock SCA step. No live WebAuthn in MVP."],
  ["Bruk passnøkkel", "Use passkey"],
  ["Venter…", "Waiting…"],
];

/** The `copy` words a country has its own of: a KID is not a memo, and VAT is not sales tax. */
const BY_COUNTRY = new Set<keyof BookiLocaleCopy>(["amountExTax", "withTax", "paymentReference", "organizationNumber"]);

function word(text: string, language: BookiLanguage): string | undefined {
  const [from, to] = language === "nb" ? [1, 0] : [0, 1];
  return PAIRS.find((pair) => pair[from] === text)?.[to];
}

/** A section with its texts in `language`. What is not one of Booki's words, such as a kind, stays. */
function section<T extends object>(part: T, language: BookiLanguage): T {
  return Object.fromEntries(
    Object.entries(part).map(([key, value]) => [
      key,
      typeof value === "string" && key !== "kind" ? (word(value, language) ?? value) : value,
    ]),
  ) as T;
}

/** The profile's words in `language`, with `own` and `other` as the copy Booki has in it and in the other one. */
export function translateProfile(
  profile: BookiLocaleProfile,
  language: BookiLanguage,
  own: BookiLocaleCopy,
  other: BookiLocaleCopy,
): BookiLocaleProfile {
  if (!BOOKI_LANGUAGES.includes(language)) {
    throw localeMessages.error("locale.no-language", {
      language: String(language),
      languages: BOOKI_LANGUAGES.join(", "),
    });
  }
  const copy = Object.fromEntries(
    Object.entries(profile.copy).map(([name, value]) => {
      const key = name as keyof BookiLocaleCopy;
      if (BY_COUNTRY.has(key)) return [key, word(value, language) ?? value];
      return [key, value === other[key] ? own[key] : value];
    }),
  ) as BookiLocaleCopy;
  return {
    ...profile,
    language,
    copy,
    tax: {
      ...section(profile.tax, language),
      // "25% MVA": the rate stays, the word after it changes.
      codes: profile.tax.codes.map((code) => ({
        ...code,
        label: code.label.replace(/^([\d.,]+ ?% )(.+)$/, (_, rate: string, name: string) => {
          return rate + (word(name, language) ?? name);
        }),
      })),
    },
    bankAccount: section(profile.bankAccount, language),
    paymentReference: section(profile.paymentReference, language),
    organizationNumber: section(profile.organizationNumber, language),
    period: section(profile.period, language),
    sca: section(profile.sca, language),
  };
}
