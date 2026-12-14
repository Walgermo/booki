# The Agent Contract for Business UIs

Version 0.1 · Draft with one implementation · 14 December 2026 · MIT licence

A shared contract between business software and the AI agents that work in it.
It says what a screen must give an agent, what an agent may never do there, and
how every step is recorded, so an agent can be let into the work without anyone
reading a pixel or guessing which field is which.

The contract holds in any industry. Three domains are written out in it,
because Booki ships them: accounting, auditing and sales. A rule, decision or
control marked with a domain applies to software that does that work. Other
domains declare their own in the same way (section 5.4).

This is a draft. It has one implementation so far (Booki), so it is not yet a
standard: sections may change, and a name only becomes stable once a second
implementation has used it. The contract itself is independent of any library,
framework or model: any business application can implement it. A conformance suite and a small
reference implementation without Booki or ui-sdk are in packages/readiness (see
section 10).

The keywords MUST, MUST NOT, SHOULD and MAY are used as in RFC 2119.

## 1. Why a contract

Agents already work in business software by reading the screen and clicking.
That costs more than it needs to (measured in this repository with real models
on accounting screens:
1.8 to 11 times the cost per task and up to 19 times the time against
agent-first screens), takes a strong model to get right (the two cheapest models
were right 19 of 20 times on agent-first screens, 23 and 18 of 30 on ordinary
ones), lets the agent guess
between unnamed fields, and records the agent's work as the person's. Work that
someone answers for cannot accept the last two. The contract removes all three.

## 2. Terms

- **Control**: a part of a screen with a name, a state and actions: an amount
  field, a table, an approval chain, a voucher.
- **Domain**: a line of work with its own rules, controls and decisions, such as
  accounting. The **base** is what every domain shares.
- **Agent**: software acting through the controls, with its own identity.
- **Person**: a signed-in human with roles.
- **Bridge**: what gives an agent the controls on a screen. It MUST offer at
  least `snapshot` (read), `act` (do named steps) and `subscribe` (follow
  changes). `query` (ask a control) is RECOMMENDED.
- **Refusal**: a control or server saying no, with a sentence.

## 3. Reading

1. Every control an agent may use MUST appear in the snapshot with a name
   (`label`), a component type, its declared state and its action names.
2. State MUST be values, not presentation: amounts as integer minor units with
   a currency, dates as `YYYY-MM-DD`, and a choice from a list as its code
   (in accounting: periods such as `2026-10` and `2026-T5`, accounts, tax codes).
3. A control showing a figure (a KPI, a chart, a table) MUST expose the
   figures themselves, so an agent never reads a chart from pixels or tooltips.
4. A list MUST say how many rows exist and match, and which page is shown.
   Totals MUST be over every match, not the page.
5. Secrets MUST be redacted in the snapshot (`[redacted]`): bank account
   numbers, IBANs, payment references such as KID, card data and one-time codes,
   and whatever else the domain holds secret. An agent MAY set a secret; it MUST NOT read one back.

## 4. Acting

1. An agent MUST act through named actions with typed arguments
   (`setMinor(155000)`, `setAccount("6800")`, `addLine(...)`), never by typing
   into or clicking unnamed elements.
2. Amounts MUST be integer minor units in and out. A decimal, a formatted
   string or an amount outside the control's limits MUST be refused.
3. Closed lists (currencies, departments, projects; in accounting also
   accounts, tax codes and periods) MUST be enforced. A refusal MUST name valid choices.
4. The domain's rules MUST run inside the action. An approval out of order is
   refused by the control, whatever the agent sends; so is, in accounting, a
   voucher that does not balance or a date in a closed period.
5. A refusal MUST be one sentence a person and an agent can act on, in the
   person's language. It MUST NOT be reported as a crash. A message meant for
   the person MUST NOT use a state key a bridge reads as a failed action.
6. A checking action (`assertPostable`, `assertPostingAllowed`,
   `assertReleasable`) SHOULD exist wherever a later step can fail, so an agent
   learns what blocks it before trying.

## 5. What stays with a person

1. These decisions MUST NOT be agent actions, and a server MUST refuse them
   from an agent caller whatever its roles. The base's hold everywhere, a
   domain's in software that does that work:

   | Permission | Decision | Domain |
   | --- | --- | --- |
   | `approval.decide` | Approve, reject or escalate a request | base |
   | `supplier-invoice.approve` | Approve a supplier invoice | accounting |
   | `expense.approve` | Approve an expense claim | accounting |
   | `payment.approve` | Approve a payment run | accounting |
   | `payment.release` | Release payments to the bank | accounting |
   | `reconciliation.approve` | Accept a reconciliation | accounting |
   | `period.close` | Close or lock a period | accounting |
   | `period.adjust-closed` | Post into a closed period | accounting |
   | `close.sign-off` | Sign off a close task | accounting |
   | `invoice.finalize` | Finalize a sales invoice under a number | accounting |
   | `vat.submit` | Submit a VAT return | accounting |
   | `asset.dispose` | Dispose of a fixed asset | accounting |
   | `audit.sign-off` | Sign off audit work | auditing |
   | `audit.review` | Review audit work | auditing |
   | `audit.conclude` | Conclude an audit area | auditing |
   | `audit.eqcr` | Quality review of an engagement | auditing |
   | `audit.freeze` | Freeze an audit file | auditing |
   | `finding.confirm` | Confirm an audit finding | auditing |
   | `finding.withdraw` | Withdraw a confirmed finding | auditing |
   | `request.send` | Send a request to the client | auditing |
   | `request.decide` | Accept or reject a client's answer | auditing |
   | `deal.close` | Mark a sales deal won or lost, or reopen it | sales |

2. An irreversible step that the company MAY let an agent take under its own
   rules (posting a voucher, paying an invoice under a limit) MUST be marked
   (`data-agent-confirm` with a sentence saying what it does). The bridge MUST
   ask the company's policy before running it, and send it to a person when
   the policy does not allow it.
3. Separation of duties MUST hold for agents and people alike: whoever
   requested something does not approve it; in accounting, whoever approved a
   payment run does not release it, and whoever posted does not sign off the
   close.
4. Software for another domain SHOULD declare its own permissions, the
   decisions among them that stay with a person and the duties it separates, in
   one list that the screen and the server both read. A declared decision is
   then held to rules 1 to 3. A declaration MUST NOT take a decision in the
   table away from people.

## 6. Recording

1. Every change MUST record who made it. An agent's change MUST be recorded as
   the agent (`agent:<id>`), with the person whose session started it
   (`onBehalfOf`) where there is one, never as that person.
2. A person's click MUST be recorded as the person's, even on a screen where
   an agent is working.
3. Audit events SHOULD carry the rule version the step was checked against.

## 7. The server

1. The rules in sections 4 to 6 MUST run again on the server for every write.
   The screen is for speed and clarity; the server is the gate.
2. The caller MUST come from the server's own sign-in, never from the request
   body. An agent MUST have a credential of its own, so the server knows it is
   an agent.
3. A refusal SHOULD be answered with a status and a stable code:
   401 not signed in, 403 role, person-only decision or separation of duties,
   409 state of the records (waiting approval, closed period), 422 the input
   (unknown code, unbalanced voucher), with the same sentence the control showed.

## 8. Seeing the agent work

1. A screen SHOULD show which controls an agent changed until a person has
   looked at them.
2. A screen SHOULD show the agent working: which control it is on and what it
   does, before the step runs, in the person's language.
3. A suggestion an agent makes SHOULD be keepable or revertible by a person in
   one step.

## 9. Canonical actions

Implementations SHOULD use these names, so one agent works across products.
An implementation MAY add actions; it MUST NOT give these names another
meaning.

| Control | Actions | Domain |
| --- | --- | --- |
| `amount-field` | `clear`, `setMinor` | base |
| `account-picker` | `clear`, `setAccount` | accounting |
| `tax-code-select` | `clear`, `setTaxCode` | accounting |
| `currency-select` | `clear`, `setCurrency` | base |
| `financial-date` | `clear`, `setDate`, `setDaysFromToday`, `setValue` | accounting |
| `accounting-period` | `clear`, `setPeriod` | accounting |
| `invoice-number` | `clear`, `setInvoiceNumber`, `setValue` | accounting |
| `organization-number` | `clear`, `setDigits`, `setOrganizationNumber` | accounting |
| `bank-account` | `clear`, `setAccount`, `setKontonummer`, `setRouting` | accounting |
| `iban-input` | `clear`, `setIban` | accounting |
| `payment-reference` | `clear`, `generateKid`, `setReference`, `setValue` | accounting |
| `voucher-composer` | `addLine`, `assertBalance`, `assertPostable`, `clear`, `removeLine`, `setAccount`, `setCredit`, `setDebit`, `setDepartment`, `setDimension`, `setForeign`, `setLines`, `setProject`, `setVatCode` | accounting |
| `attestation-status` | `setStatus` | auditing |
| `approval-chain` | `assertApproved` | base |
| `period-lock` | `assertPostingAllowed` | accounting |
| `close-checklist` | `assertReadyToClose`, `completeTask` | accounting |
| `bank-reconciliation` | `assertReconciled`, `setMatches`, `suggestMatch`, `withdrawMatch` | accounting |
| `supplier-invoice-inbox` | `approveUnderRule`, `assertApprovable`, `confirmField`, `correctField`, `proposeCoding`, `proposeRejection` | accounting |
| `invoice-editor` | `addLine`, `assertFinalizable`, `removeLine`, `setCustomerTaxId`, `setInvoice`, `setLine` | accounting |
| `payment-batch` | `assertReleasable`, `removePayment` | accounting |
| `expense-claim` | `addLine`, `assertSubmittable`, `removeLine`, `setLine` | accounting |
| `evidence-list` | `assertEvidenced`, `linkAttachment`, `setKind` | auditing |
| `vat-return` | `assertReady`, `back`, `openBox` | accounting |
| `fixed-asset-register` | `assertRunnable`, `back`, `openAsset`, `proposeRun`, `setPeriod` | accounting |
| `chart-of-accounts` | `filterClass`, `find`, `mapStandard`, `propose`, `setProposal`, `setVatCode` | accounting |
| `audit-workpaper` | `assertReadyForSignOff`, `drawSample`, `setEvidence`, `setNote`, `setResult`, `setTickMark` | auditing |
| `ledger-table` | `back`, `explainVariance`, `openAccount`, `setRange`, `showVoucher` | accounting |
| `aged-balances` | `back`, `openParty`, `overdue`, `setAsOf` | accounting |
| `data-table` | `clearFilters`, `clearSelection`, `clearSort`, `hideColumns`, `selectRows`, `setFilter`, `setPage`, `setPageSize`, `setSearch`, `setSort`, `showColumns` | base |
| `trend-chart` | `drill`, `setRange` | base |
| `bar-chart` | `drill`, `setLimit` | base |
| `aging-chart` | `drill` | accounting |
| `cashflow-waterfall` | `drill` | accounting |
| `kpi-stat` | none: read-only | base |

The permissions in section 5 and `voucher.post`, `evidence.remove`,
`vat.prepare`, `asset.run-depreciation` and `audit.prepare` are the canonical
permission names.

## 10. Conformance

An implementation conforms when, for every control it ships:

1. its actions, options, parts and names only grow between versions (Booki
   checks this with a contract test against a recorded baseline);
2. a test drives it through the bridge and through a person's input, and both
   reach the same state;
3. every person-only decision in section 5 is refused for an agent on the
   screen and on the server;
4. its refusals exist in each language it ships;
5. its agent actions meet the ergonomics rules in section 12.

A conformance suite for the bridge-level conditions (sections 2 to 7) ships as
`@booki-aui/readiness/conformance`; `runConformance` takes a bridge (snapshot, act,
subscribe) and optional probes, and reports each check as pass, fail or skip
with the section it enforces. `@booki-aui/readiness/reference` is a small
implementation of the contract without Booki or ui-sdk that the suite passes.
The suite does not yet cover per-language refusals (10.4) or the ergonomics
rules (12) beyond naming valid choices; passing it is necessary, not
sufficient.

A product MAY claim "Agent Contract 0.1 (draft)" for the screens that conform,
and SHOULD list them.

## 11. Changing the contract

Proposals go as issues or pull requests to this file. A new version only
adds; a name, once published, keeps its meaning.

## 12. Ergonomics

Measured with real models: each rule below, when broken, cost an agent extra
calls or a wrong result. They hold for every agent action of every control.

1. **Plain names and units.** An action that takes an object MUST accept the
   field names people use for it and SHOULD accept the units people use,
   converting them (`quantity: 12.5`, `taxRate: 25`, `distanceKm: 12.5`).
   Money MUST stay in integer minor units, as section 4.2 requires. A field
   the action does not know MUST be refused, never ignored or stored.
2. **Refusals name what exists.** An unknown field, column, account, code,
   row or option MUST be refused with one sentence that lists the valid ones
   (or a sample of them, when there are many), in each language the
   implementation ships (section 10.4). The sentence MUST keep the ids it
   lists as they are in every language.
3. **One meaning per value.** Where a value could mean two things (gross or
   net, minor units or whole units, a page counted from 0 or 1, what a VAT
   code does to an amount), the snapshot MUST say which: by the key's name
   (`amountMinor`, `taxRateBp`), a unit beside it (`unit: "minor"`,
   `currency`), or the derived result (`postings`). A check MUST refuse the
   contradiction, such as VAT entered both inside a gross amount and on its
   own line. A key whose name is ambiguous SHOULD get a twin whose name is
   not (`unmappedCount` beside `unmappedTotal`), and keep the old key.
4. **Format before the first try.** An action that takes an object or a list
   of ids MUST have a format hint in the snapshot: one example call, under
   about 40 tokens, in a key ending in `Format` (`lineFormat`, `queryFormat`).
   An action that takes a formatted string (a date, a period) SHOULD name the
   format in its refusal.
5. A conforming implementation SHOULD test these rules generically: drive
   every agent action with an unknown argument and check the refusal, and
   fail when an action has no such check (Booki:
   `packages/react/src/ergonomics.test.tsx`).
