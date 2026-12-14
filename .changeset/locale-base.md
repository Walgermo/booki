---
"@booki-aui/core": patch
"@booki-aui/react": patch
---

Split the country profile type into `BookiBaseLocale` (country, locale, currency, digits and the base controls' words) and `BookiAccountingLocale` (VAT, bank and payment reference formats, company number, strong authentication, accounts and the accounting words); `BookiLocaleProfile` is both, as before. `completeProfile` makes a whole profile from the base alone, and `BookiLocaleProvider`'s `profiles` and `getBookiProfile` accept one, so an app outside accounting gives only its language, format and currency. `getBookiProfile` no longer takes an `Object` method name such as `"constructor"` for a profile.
