# @booki-aui/core

Framework-free accounting rules for Booki: integer money, voucher lines with VAT codes and dimensions, bank reconciliation, and validators for Norwegian and US identifiers (kontonummer, KID, organisasjonsnummer, IBAN, ABA routing, EIN).

```ts
import { parseToMinor, voucherIssues, validateMatch } from "@booki-aui/core"
```

Import one layer to take only what you use:

| Entry | Holds |
| --- | --- |
| `@booki-aui/core/base` | Money, locale, periods, tables, documents and sign-off, approval chains, roles and policies: what every industry uses |
| `@booki-aui/core/accounting` · `/auditing` · `/sales` | Each domain's rules and its policy |
| `@booki-aui/core/base/server` · `/accounting/server` · `/auditing/server` · `/sales/server` | The server guards, by layer |

`@booki-aui/core` and `@booki-aui/core/server` still export all of them. `definePolicy` declares the permissions, person-only decisions, duty rules and roles of an industry of your own: [Booki outside accounting](https://github.com/Walgermo/booki/blob/main/docs/other-industries.md).

Every amount is an integer in minor units. Every rule either passes or throws an error that names what was wrong and what is allowed, so a person or an agent can repair it.

Country profiles: Norway and the United States are supported; Sweden, Denmark, the United Kingdom and Germany are experimental starter profiles.

Docs and source: https://github.com/Walgermo/booki
