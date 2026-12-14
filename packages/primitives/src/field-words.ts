import type { MessageLanguage } from "@booki-aui/core/msg";

/** The few words the account, reference and company number fields say themselves: English, Norwegian, and the one to use when no language is given. */
const WORDS = {
  kontonummer: ["Invalid account number (mod11)", "Ugyldig kontonummer (mod11)", "nb"],
  kid: ["Invalid KID", "Ugyldig KID", "nb"],
  orgnr: ["Invalid organization number", "Ugyldig organisasjonsnummer", "nb"],
  ein: ["Invalid EIN", "Ugyldig EIN", "en"],
  iban: ["Invalid IBAN", "Ugyldig IBAN", "en"],
  ibanHint: ["International bank account number", "Internasjonalt kontonummer", "en"],
  date: ["Invalid date", "Ugyldig dato", "en"],
  routing: ["Invalid routing number", "Ugyldig rutenummer", "en"],
  account: ["Invalid account number", "Ugyldig kontonummer", "en"],
  routingLabel: ["Routing number", "Rutenummer", "en"],
  routingHint: ["9-digit ABA routing number", "ABA-rutenummer, 9 siffer", "en"],
  accountLabel: ["Account number", "Kontonummer", "en"],
  accountHint: ["4–17 digits", "4–17 siffer", "en"],
} as const satisfies Record<string, readonly [en: string, nb: string, fallback: MessageLanguage]>;

export function fieldWord(name: keyof typeof WORDS, language?: MessageLanguage): string {
  const [en, nb, fallback] = WORDS[name];
  return (language ?? fallback) === "nb" ? nb : en;
}
