# @booki-aui/core

The rules behind Booki, without a framework: integer money, locale, tables, documents and sign-off, approval chains, roles and policies for any industry, and the rules of accounting, auditing and sales as layers on top.

```ts
import { definePolicy, parseToMinor } from "@booki-aui/core"
import { validateMatch, voucherIssues } from "@booki-aui/core/accounting"
```

| Entry | Holds |
| --- | --- |
| `@booki-aui/core` (the same as `/base`) | Money, locale, periods, tables, documents and sign-off, approval chains, roles and policies: what every industry uses |
| `@booki-aui/core/accounting` | Vouchers, ledgers, invoices, payments, bank reconciliation, VAT, the close, and validators for Norwegian and US identifiers (kontonummer, KID, organisasjonsnummer, IBAN, ABA routing, EIN) |
| `@booki-aui/core/auditing` · `/sales` | Each domain's rules and its policy |
| `@booki-aui/core/server` (the same as `/base/server`) | The server guard: `guard`, `advise`, `toHttp`, agent tokens |
| `@booki-aui/core/accounting/server` · `/auditing/server` · `/sales/server` | The guards that know a domain's records |
| `@booki-aui/core/messages` | `localize`, `BookiError` and every sentence in English and Norwegian |
| `@booki-aui/core/standard-policy` | `standardPolicy`: the base's and the three domains' policies combined |

`definePolicy` declares the permissions, person-only decisions, duty rules and roles of an industry of your own: [Booki in your industry](https://github.com/Walgermo/booki/blob/main/docs/other-industries.md).

Every amount is an integer in minor units. Every rule either passes or throws an error that names what was wrong and what is allowed, so a person or an agent can repair it.

Country profiles: Norway and the United States are supported; Sweden, Denmark, the United Kingdom and Germany are experimental starter profiles.

Docs and source: https://github.com/Walgermo/booki
