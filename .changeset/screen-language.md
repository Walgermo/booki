---
"@booki-aui/core": patch
"@booki-aui/primitives": patch
"@booki-aui/react": patch
---

The screen's language can be chosen apart from the country: `<BookiLocaleProvider country="NO" language="en">` is an English screen for a company in Norway. Labels, help lines, refusals, `why()` and month names change; money, numbers, VAT and account formats stay the country's. Without `language` the words are as before: Norwegian for `NO`, English elsewhere.

- `useBookiLocale()` also gives `language`.
- `@booki-aui/core` adds `inLanguage(profile, language)`, `profileLanguage(profile)`, the `BookiLanguage` type, and an optional `language` on profiles, `completeProfile` and `defineProfile`.
- `AmountField`, `BankAccountInput`, `PaymentReferenceInput`, `OrganizationNumberInput` and `IbanInput`'s primitives take `language` for the words they say themselves.
- A wrong date in `FinancialDateField` and a wrong IBAN in `IbanInput` are now refused in Norwegian on a Norwegian screen. They were in English.
