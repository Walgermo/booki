# Booki — agent notes

## Product concept

**Booki** is an **agent contract for business UIs**, with the controls, rules and server guard that keep it. People and agents work in the same screens, in any industry. Accounting, auditing and sales are the domain layers that come with it:

- Distribution = **npm packages** (`@booki-aui/core`, `@booki-aui/react`, `@booki-aui/styles`)
- Behavior = **UI SDK** primitives/behaviors (`@ui-sdk/core` / `@ui-sdk/react` `0.1.0-beta.23`)
- Scope = **global** with **country profiles** (Norway `NO`, United States `US`)
- Base = what every industry uses: money, tables, documents and sign-off, approval chains, roles, policies, and the agent's bridge, cursor and proposals. It is the root of every package (`@booki-aui/core`, `@booki-aui/react`)
- Domains = `/accounting` (vouchers, invoices, payments, bank, periods, VAT), `/auditing` (workpapers, findings, evidence, attestation) and `/sales` (pipeline, activities, forecast). Another industry declares its own policy on the base: `docs/other-industries.md`

Agents should prefer operating controls via the UI SDK agent bridge over DOM clicking.

## UI SDK (always follow latest docs)

Canonical docs: https://ui-sdk.dev/docs

Before using ui-sdk locally:

1. Follow the ui-sdk skill if installed (`npx skills@latest add vercel-labs/ui --skill ui-sdk`).
2. Read `node_modules/@ui-sdk/react/docs/llms.txt`.
3. Prefer `createBookiAgent` / `attachAudit` from `@booki-aui/react` (wraps `createAgent`).
4. Bridge: `snapshot`, `act`, `query`, `subscribe`, `registerTools` — see https://ui-sdk.dev/docs/agents/connect-an-agent/reference
5. Primitives via `definePrimitive`, in the base, accounting and auditing: `AmountField`, `VoucherComposer`, `BankAccountInput`, `PaymentReferenceInput`, `TaxCodeSelect`, `AccountPicker`, `CurrencySelect`, `OrganizationNumberInput`, `IbanInput`, `FinancialDateField`, `AccountingPeriodSelect`, `InvoiceNumberInput`, `AttestationStatus`, `BankReconciliation`, `ApprovalChain`, `PeriodLock`, `CloseChecklist`, `InvoiceEditor`, `PaymentBatch`, `SupplierInvoiceInbox`, `EvidenceList`, `ExpenseClaim`, `LedgerTable`, `AgedBalances`, `VatReturn`, `AuditWorkpaper`, `FixedAssetRegister`, `ChartOfAccounts`, and for sales `DealPipeline`, `ActivityTimeline`, `FunnelChart`, `ForecastChart`, `RecurringRevenue`, `StageDurationChart`. Prefer `proposeChanges` / `createBookiHistory` for propose → allow → commit.
6. Mark irreversible steps with `data-agent-confirm`; gate them in `allow`. Bank/KID/IBAN are secret. Attestation approve/reject/escalate need a person.
7. Booki skill: `skills/booki/SKILL.md` (`npx skills add Walgermo/booki --skill booki`). Catalog: `packages/react/docs/llms.txt`.

Requires React 19+ for `@booki-aui/react`. Every control is defined once in `packages/primitives` (framework-free); `@booki-aui/web`, `@booki-aui/vue`, `@booki-aui/svelte`, `@booki-aui/solid` and `@booki-aui/angular` are generated from it with `node packages/web/scripts/generate.mjs` and `node scripts/generate-frameworks.mjs`. Change a control in primitives, then regenerate. The Angular 21 and 22 adapter emits standalone directives from the built primitive schemas during its package build.

## Install

```bash
booki_version=$(npm view @booki-aui/react@latest version) &&
ui_sdk_version=$(npm view "@booki-aui/react@$booki_version" peerDependencies.@ui-sdk/core) &&
pnpm add --save-exact "@booki-aui/core@$booki_version" "@booki-aui/react@$booki_version" "@booki-aui/styles@$booki_version" \
  "@ui-sdk/core@$ui_sdk_version" "@ui-sdk/react@$ui_sdk_version"
```

The `@ui-sdk` packages are pinned exactly, so add them in the same command as Booki (see the
README's release-age note). Do not change those pins by hand.

```tsx
import { BookiLocaleProvider } from "@booki-aui/react"
import "@booki-aui/styles"

<BookiLocaleProvider defaultCountry="NO">{children}</BookiLocaleProvider>
```

## Country / locale

`useBookiLocale()` / `useBookiLocaleOptional()` expose `country`, `language`, `profile`, `setCountry`. A control picks its words by `language` (`"en"` or `"nb"`, the provider's `language` prop), never by `country`; text with a month's name in it takes `wordLocale(profile)`.

| Concern | NO | US |
| --- | --- | --- |
| Currency | NOK | USD |
| Bank | Kontonummer (mod11) | ABA routing + account |
| Org id | Organisasjonsnummer (mod11) | EIN |
| Period | Year / month / MVA-termin | Year / month |
| Payment ref | KID | Memo / invoice # |
| SCA | BankID mock | Passkey mock |

Starter profiles also exist for `SE`, `DK`, `GB` and `DE` (English labels, IBAN, standard VAT rates). Any other country: `defineProfile` and the provider's `profiles` prop. Roles and the working entity come from `BookiAccessProvider`.

## Design

The look is "Paper and Ink" in `DESIGN.md`: paper for people, ink for machine output, and lime signal only for what an agent did. Use `--bk-*` tokens only; never a literal colour. The Night (dark) theme is `data-bk-theme="dark"` on a wrapper.

Every public page has a share card, 1200 × 630, its title beside a picture of the page: `node apps/www/scripts/og/cards.mjs <route>` after a build. The build fails for a page with no card, or whose title changed since its card was made. The front page keeps `og.png` from `scripts/og/og.html` (`render.mjs`).

## Source layout

- `packages/core` — The rules, with no framework: money, locale, tables, approvals and policies, and each domain's on top
- Layers: `base` (every industry), `accounting`, `auditing` and `sales` in core, primitives and react, and the same for core's server guards. The base never imports a domain, and a package root exports exactly the base (`layers.test` checks both, so never export a domain from an `index.ts`). `@booki-aui/angular` is the exception: its root still has every control. Put a new module in one layer; web, vue, svelte and solid get theirs from the primitives' barrels when you regenerate; `docs/other-industries.md` is the guide
- `packages/react` — Unstyled agent-ready React primitives
- `packages/styles` — Optional default look (CSS variables + `data-slot`)
- `packages/icons` — Duotone icons (SVG, markup strings, React `<Icon />`). Style in `icons.yaml`, source format in `packages/icons/README.md`; draw in `packages/icons/source/`, add each new icon to `packages/icons/categories.json`, then `pnpm icons`.
- `apps/www` — Docs + live demos

Use generic workflow terms and original artwork when reviewing icon coverage against a pilot product. Keep the pilot's identity and data private across Booki code, package metadata, UI, docs, examples, generated artifacts, branches, commits and pull requests.

ERP adapters are out of scope — apps integrate ERPs themselves.

## UX rules

The ones that name vouchers, postings, payments or periods are the accounting layer's. The rest hold in every layer.

- Amounts: integer minor units via `Money` / `AmountField` (tabular nums, format on blur; agent `setMinor`)
- Every posting/attestation path should append an **audit** event (include `actor: agent:…` when the bridge drove the change; prefer `attachAudit` / `subscribe` with `source === "agent"`)
- Voucher lines must show debit/credit balance (`VoucherComposer` for agent edits; `VoucherLines` read-only)
- Payments / posts that need a person: `data-agent-confirm` + `createBookiAgent({ allow })`
- Approving, signing off, finalizing and releasing are a person's buttons and never in `agent.actions`. On the server, `@booki-aui/core/server` refuses them for `kind: "agent"` (`PERSON_ONLY`); every write route goes through a guard. Pass `actor` so the decision is recorded as that person's
- A person's click passes its DOM event into `change(key, value, { reason, event })`, so ui-sdk reports the real source
- Never name a state key `error` for a message to the person: ui-sdk reads it as a failed action. Use `refusal`
- `data-agent-secret` on any part marks the component as private. Keep secrets out of `controlled`; the bridge can expose presentation state such as `open` or `visible`. Mark a plain element when it alone displays a secret
- A component whose inputs are all `disabled` offers an agent no actions: use `aria-readonly` for a closed row
- A slot name is lowercased by `mount`, so name slots in one word (`prepare`, not `signPreparer`)
- One stylesheet per control in `packages/styles/src/controls/`; the build concatenates them
- The public contract (agent actions, options, parts, `data-slot` names) only grows: `packages/react/src/contract.test.tsx` fails when one is removed or renamed. After an intended addition: `UPDATE_CONTRACT=1 pnpm --filter @booki-aui/react test`
- Lists of records use `DataTable` (or `@booki-aui/core/table` for the logic) rather than a table of their own, so sort, search, pages, columns, totals and CSV behave the same everywhere
- Test new primitives with `mount` from `@ui-sdk/core/testing` as well as through the agent bridge
- Agent ergonomics (`spec/agent-contract.md` §12, `docs/agent-ergonomics.md`): an object argument refuses unknown fields and lists the valid ones; every refusal of an unknown id lists what exists and comes from the catalogue (English in `packages/core/src/msg-<prefix>.ts`, one file per code prefix, which `messages-en.ts` puts together; Norwegian in `messages-nb.ts`), not a literal; a value that could mean two things says its unit; an object-taking action has a `…Format` hint in `controlled`. `packages/react/src/ergonomics.test.tsx` needs a probe for every new agent action
- Every package change carries a changeset (`pnpm changeset`): patch for a fix or an addition, minor for a breaking change while Booki is 0.x. The UI packages release together at one version. `RELEASING.md` has the rules; never edit a version or a CHANGELOG by hand.
