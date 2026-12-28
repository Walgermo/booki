# @booki/react

## 0.6.6

### Patch Changes

- [#259](https://github.com/Walgermo/booki/pull/259) [`9065043`](https://github.com/Walgermo/booki/commit/90650439e54c74110a6168f833591d589d069c05) Thanks [@Walgermo](https://github.com/Walgermo)! - Add RecordPicker, ChangeReview, EvidenceViewer, TaxAllocation and ExchangeRateField. Track host saves and posting blockers, enter voucher lines from the keyboard, review month locks and maintain account mappings. Record control refusals through WebMCP with a separate browser gate.
- Updated dependencies [[`9065043`](https://github.com/Walgermo/booki/commit/90650439e54c74110a6168f833591d589d069c05)]:
  - @booki-aui/core@0.6.6
  - @booki-aui/primitives@0.6.6
  - @booki-aui/icons@0.6.6

## 0.6.5

### Patch Changes

- [#257](https://github.com/Walgermo/booki/pull/257) [`7054378`](https://github.com/Walgermo/booki/commit/7054378cfc3741a9e0d5bfe90191ed2c2ec6dd42) Thanks [@Walgermo](https://github.com/Walgermo)! - Upgrade `@ui-sdk/core` and your UI SDK framework adapter together to `0.1.0-beta.26`. Repeating a chart drill or clearing an already clear drill succeeds without firing another change.
  
  In React, queued history restores now report `source: "programmatic"` to change callbacks. `attachAudit` still credits the person specified by `by` for undo and redo.
- Updated dependencies [[`7054378`](https://github.com/Walgermo/booki/commit/7054378cfc3741a9e0d5bfe90191ed2c2ec6dd42)]:
  - @booki-aui/primitives@0.6.5
  - @booki-aui/core@0.6.5
  - @booki-aui/icons@0.6.5

## 0.6.4

### Patch Changes

- Updated dependencies [[`bf505b7`](https://github.com/Walgermo/booki/commit/bf505b706e059fbb92d003791dde0308023e60c1)]:
  - @booki-aui/icons@0.6.4
  - @booki-aui/core@0.6.4
  - @booki-aui/primitives@0.6.4

## 0.6.3

### Patch Changes

- [#248](https://github.com/Walgermo/booki/pull/248) [`a15ffed`](https://github.com/Walgermo/booki/commit/a15ffed832bc986522e30755304d77c941c62d5a) Thanks [@Walgermo](https://github.com/Walgermo)! - `DataTable` writes a date column with two digits for the day and the month (`15.01.2027`, `01/15/2027`), as `FinancialDateField` does, so the dates in a column line up. It wrote `15.1.2027` before. Sorting, search, export and what the agent reads are unchanged: they use the ISO date.
- Updated dependencies []:
  - @booki-aui/core@0.6.3
  - @booki-aui/icons@0.6.3
  - @booki-aui/primitives@0.6.3

## 0.6.2

### Patch Changes

- [#246](https://github.com/Walgermo/booki/pull/246) [`3c65923`](https://github.com/Walgermo/booki/commit/3c659233c035adae2e93dfb14404d842d8203509) Thanks [@Walgermo](https://github.com/Walgermo)! - `useBookiField` has a fifth kind, `period`, for a range picker that sets a start and an end date in one gesture. `value` is `{ start, end }`, the agent's action is `setPeriod(start, end)`, and a person's pick is one `change(start, end, event)`. The agent sees one field, with `start`, `end` and `value` as `"2026-01-01/2026-03-31"`, which is what `expect` takes. An end before the start, or one date without the other, is refused and neither date changes.

- [#245](https://github.com/Walgermo/booki/pull/245) [`eafa7c6`](https://github.com/Walgermo/booki/commit/eafa7c624b6968ad35c69c83081120fae5f9ed9c) Thanks [@Walgermo](https://github.com/Walgermo)! - The screen's language can be chosen apart from the country: `<BookiLocaleProvider country="NO" language="en">` is an English screen for a company in Norway. Labels, help lines, refusals, `why()` and month names change; money, numbers, VAT and account formats stay the country's. Without `language` the words are as before: Norwegian for `NO`, English elsewhere.
  
  - `useBookiLocale()` also gives `language`.
  - `@booki-aui/core` adds `inLanguage(profile, language)`, `profileLanguage(profile)`, the `BookiLanguage` type, and an optional `language` on profiles, `completeProfile` and `defineProfile`.
  - `AmountField`, `BankAccountInput`, `PaymentReferenceInput`, `OrganizationNumberInput` and `IbanInput`'s primitives take `language` for the words they say themselves.
  - A wrong date in `FinancialDateField` and a wrong IBAN in `IbanInput` are now refused in Norwegian on a Norwegian screen. They were in English.
- Updated dependencies [[`3c65923`](https://github.com/Walgermo/booki/commit/3c659233c035adae2e93dfb14404d842d8203509), [`eafa7c6`](https://github.com/Walgermo/booki/commit/eafa7c624b6968ad35c69c83081120fae5f9ed9c)]:
  - @booki-aui/core@0.6.2
  - @booki-aui/primitives@0.6.2
  - @booki-aui/icons@0.6.2

## 0.6.1

### Patch Changes

- [#243](https://github.com/Walgermo/booki/pull/243) [`6b5202a`](https://github.com/Walgermo/booki/commit/6b5202a11793ba8bbdc993618a33d417790b20e9) Thanks [@Walgermo](https://github.com/Walgermo)! - `BookiAccessProvider` takes the app's whole policy: `<BookiAccessProvider policy={policy}>`, the same one `createBookiAgent` and the server guard get. `roles` and `dutyRules` still work and replace the policy's. Given neither a policy nor roles, it uses Booki's standard roles as before, and now warns once in development if the app has registered a policy of its own.
  
  `useBookiAccess().why()` answers in the screen's language, Norwegian under the `NO` profile and where there is no `BookiLocaleProvider`, as Booki's controls do. It was always English. What an agent reads from a control's state stays English.
- Updated dependencies [[`6b5202a`](https://github.com/Walgermo/booki/commit/6b5202a11793ba8bbdc993618a33d417790b20e9)]:
  - @booki-aui/primitives@0.6.1
  - @booki-aui/core@0.6.1
  - @booki-aui/icons@0.6.1

## 0.6.0

### Minor Changes

- [#241](https://github.com/Walgermo/booki/pull/241) [`a5838f1`](https://github.com/Walgermo/booki/commit/a5838f1ecc9dda57c71be84429af523a3df558d1) Thanks [@Walgermo](https://github.com/Walgermo)! - **Breaking:** the root of each package is now its base, what every industry uses. Accounting, auditing and sales are imported from their own entries: `VoucherComposer` from `@booki-aui/react/accounting`, `voucherIssues` from `@booki-aui/core/accounting`, `guardPostVoucher` from `@booki-aui/core/accounting/server`. `localize` and `BookiError` are in `@booki-aui/core/messages`, and `standardPolicy` in the new `@booki-aui/core/standard-policy`. `import "@booki-aui/web"` registers only the base's tags. Every name that moved, and how to move an app: [Moving to 0.6](https://github.com/Walgermo/booki/blob/main/docs/migrate-0.6.md).

### Patch Changes

- [#239](https://github.com/Walgermo/booki/pull/239) [`6d87592`](https://github.com/Walgermo/booki/commit/6d87592ae935f565410f534ad0a42f5360099e8e) Thanks [@Walgermo](https://github.com/Walgermo)! - `AgentLog` loads only the sentences it shows, so `@booki-aui/react/base` no longer brings the whole English message catalogue. `@booki-aui/core/msg/agent-status` also exports `agentStatusMessages`.
- Updated dependencies [[`6d87592`](https://github.com/Walgermo/booki/commit/6d87592ae935f565410f534ad0a42f5360099e8e), [`a5838f1`](https://github.com/Walgermo/booki/commit/a5838f1ecc9dda57c71be84429af523a3df558d1)]:
  - @booki-aui/core@0.6.0
  - @booki-aui/primitives@0.6.0
  - @booki-aui/icons@0.6.0

## 0.5.8

### Patch Changes

- Updated dependencies []:
  - @booki-aui/core@0.5.8
  - @booki-aui/icons@0.5.8
  - @booki-aui/primitives@0.5.8

## 0.5.7

### Patch Changes

- [#234](https://github.com/Walgermo/booki/pull/234) [`3f0ad16`](https://github.com/Walgermo/booki/commit/3f0ad1631dab8bbbffa74fa032d9337d7d96651b) Thanks [@Walgermo](https://github.com/Walgermo)! - Add entry points by layer, as in core: `@booki-aui/primitives/base` and `@booki-aui/react/base` for the controls every industry can use (money and currency fields, tables, approval chains, documents, sign-off, sheets, charts, KPIs, and in React the buttons, dialogs, locale and agent bridge), and `/accounting`, `/auditing` and `/sales` for each domain's controls. The root and every control's own entry give the same as before.

- [#235](https://github.com/Walgermo/booki/pull/235) [`265e066`](https://github.com/Walgermo/booki/commit/265e066364879949fef561696cdeec9dc296499a) Thanks [@Walgermo](https://github.com/Walgermo)! - Document the layers and how an industry of your own declares its policy: the package READMEs and the agent catalogue (`docs/llms.txt`) now say which entry to import outside accounting, with a tested booking example in `docs/other-industries.md`.

- [#236](https://github.com/Walgermo/booki/pull/236) [`a798972`](https://github.com/Walgermo/booki/commit/a798972cecc54fd9037d7e79ebb8eac21a8a1b30) Thanks [@Walgermo](https://github.com/Walgermo)! - Split the country profile type into `BookiBaseLocale` (country, locale, currency, digits and the base controls' words) and `BookiAccountingLocale` (VAT, bank and payment reference formats, company number, strong authentication, accounts and the accounting words); `BookiLocaleProfile` is both, as before. `completeProfile` makes a whole profile from the base alone, and `BookiLocaleProvider`'s `profiles` and `getBookiProfile` accept one, so an app outside accounting gives only its language, format and currency. `getBookiProfile` no longer takes an `Object` method name such as `"constructor"` for a profile.

- [#234](https://github.com/Walgermo/booki/pull/234) [`3f0ad16`](https://github.com/Walgermo/booki/commit/3f0ad1631dab8bbbffa74fa032d9337d7d96651b) Thanks [@Walgermo](https://github.com/Walgermo)! - A policy's person-only permission can carry the sentence the screen marks it with: `definePolicy({ permissions: { "booking.confirm": { personOnly: true, confirm: "Confirming a booking needs a person" } } })`. Give the policy to `createBookiAgent({ policy })`, or to `registerPolicy` from `@booki-aui/primitives/person-only`, and the agent refuses a step with that sentence whatever `allow` says, as the server guard refuses the permission. `personOnlyFor(policy, permission)` gives a button the sentence for `data-agent-confirm`.
- Updated dependencies [[`3f0ad16`](https://github.com/Walgermo/booki/commit/3f0ad1631dab8bbbffa74fa032d9337d7d96651b), [`6fceb8c`](https://github.com/Walgermo/booki/commit/6fceb8c2a1a916d3cc991a7e0c3b9da007e955cd), [`05f007a`](https://github.com/Walgermo/booki/commit/05f007a8742ea7001c7d786926056077f867e506), [`e5e07e1`](https://github.com/Walgermo/booki/commit/e5e07e1922560ffc68748d0e9c432746faec2b82), [`b21fe70`](https://github.com/Walgermo/booki/commit/b21fe70b2a83ce2c2633f497829fa4ea191d1628), [`265e066`](https://github.com/Walgermo/booki/commit/265e066364879949fef561696cdeec9dc296499a), [`a798972`](https://github.com/Walgermo/booki/commit/a798972cecc54fd9037d7e79ebb8eac21a8a1b30), [`3f0ad16`](https://github.com/Walgermo/booki/commit/3f0ad1631dab8bbbffa74fa032d9337d7d96651b)]:
  - @booki-aui/primitives@0.5.7
  - @booki-aui/core@0.5.7
  - @booki-aui/icons@0.5.7

## 0.5.6

### Patch Changes

- [#227](https://github.com/Walgermo/booki/pull/227) [`32f459a`](https://github.com/Walgermo/booki/commit/32f459ad5417526d319af77d2da68a74597a7f59) Thanks [@Walgermo](https://github.com/Walgermo)! - Recover focus when a voucher line is removed, move between matching text cells with Alt and arrow keys, and discard a draft with Escape.
- Updated dependencies [[`32f459a`](https://github.com/Walgermo/booki/commit/32f459ad5417526d319af77d2da68a74597a7f59)]:
  - @booki-aui/primitives@0.5.6
  - @booki-aui/core@0.5.6
  - @booki-aui/icons@0.5.6

## 0.5.5

### Patch Changes

- [#222](https://github.com/Walgermo/booki/pull/222) [`1c2affe`](https://github.com/Walgermo/booki/commit/1c2affee2642bffcc7a8fb56a13ff868557d6f20) Thanks [@Walgermo](https://github.com/Walgermo)! - Require UI SDK 0.1.0-beta.23. Install Booki and its UI SDK peer dependencies together so the exact versions match.
  
  Chart of Accounts keeps support for clearing a proposal with `setProposal(null)`, including when reverting or undoing a staged change.
- Updated dependencies [[`1c2affe`](https://github.com/Walgermo/booki/commit/1c2affee2642bffcc7a8fb56a13ff868557d6f20)]:
  - @booki-aui/primitives@0.5.5
  - @booki-aui/core@0.5.5
  - @booki-aui/icons@0.5.5

## 0.5.4

### Patch Changes

- [#218](https://github.com/Walgermo/booki/pull/218) [`eb105e8`](https://github.com/Walgermo/booki/commit/eb105e8589c448b6f4043a0b5d7f91cc37c1fef4) Thanks [@Walgermo](https://github.com/Walgermo)! - Each control now loads only the sentences it can say. The English catalogue is put together from one file per code prefix (`@booki-aui/core/msg/voucher`, `…/msg/ledger`, and so on), and core, primitives and react throw through the slices they use. A `LedgerTable`, `VoucherComposer`, `BankReconciliation`, `TrendChart` or `PaymentBatch` loads 13–17 KB less JavaScript gzipped, about a third of its first load. The sentences, their codes and the Norwegian catalogue are unchanged, and the errors are still `instanceof BookiError`. `signObstacles` now types what it returns as its own `signoff.` codes. `@booki-aui/core/msg/check` has `hasMessageCode`, a check that works without the catalogue.

- [#214](https://github.com/Walgermo/booki/pull/214) [`9e27d31`](https://github.com/Walgermo/booki/commit/9e27d31d959931a9fb0b42261e2292d7a762af20) Thanks [@Walgermo](https://github.com/Walgermo)! - Faster tables, charts and vouchers. Money, dates and numbers reuse one `Intl` formatter per locale and options instead of making one per cell, a table's search folds plain text without normalising it, its sort uses one collator, and a voucher looks its lines up by id. With 5 000 rows, a `DataTable` search or sort takes about 9 ms instead of 70. The output is unchanged. The cache is public as `@booki-aui/core/intl` (`numberFormat`, `dateTimeFormat`, `collator`).

- [#213](https://github.com/Walgermo/booki/pull/213) [`d766ccd`](https://github.com/Walgermo/booki/commit/d766ccd4dcfffe6a78229b1c1d97074d37d30838) Thanks [@Walgermo](https://github.com/Walgermo)! - Smaller packages: the published files no longer include source maps (`dist` is plain ES2022 already), and `@booki-aui/styles` no longer ships its `src` folder, which nothing could import. The tarballs are about half the size. A `DataTable` now loads only the table's own sentences instead of the whole English catalogue, which cuts its first load from 39 KB to 23 KB gzipped. New entries `@booki-aui/core/msg/table` and `@booki-aui/core/msg/agent-input` hold those sentences.

- [#210](https://github.com/Walgermo/booki/pull/210) [`d5692be`](https://github.com/Walgermo/booki/commit/d5692be2fd019e05b8f21abbc409f29bde853868) Thanks [@Walgermo](https://github.com/Walgermo)! - Require `@ui-sdk/*` 0.1.0-beta.19. Install it in the same command as Booki: the peer pins are exact. The new release leaves unreachable items out of an agent's snapshot, keeps a person's tab panel when an agent selects another, and sets up closed popovers and dialogs on first use. Booki's agent actions and parts are unchanged.
- Updated dependencies [[`eb105e8`](https://github.com/Walgermo/booki/commit/eb105e8589c448b6f4043a0b5d7f91cc37c1fef4), [`eb105e8`](https://github.com/Walgermo/booki/commit/eb105e8589c448b6f4043a0b5d7f91cc37c1fef4), [`9e27d31`](https://github.com/Walgermo/booki/commit/9e27d31d959931a9fb0b42261e2292d7a762af20), [`48c0626`](https://github.com/Walgermo/booki/commit/48c062674f5d03664384f47ee17779f115441ad7), [`25715ea`](https://github.com/Walgermo/booki/commit/25715ea3c1e710e0f8498325767eef661ca04ee9), [`d766ccd`](https://github.com/Walgermo/booki/commit/d766ccd4dcfffe6a78229b1c1d97074d37d30838), [`d5692be`](https://github.com/Walgermo/booki/commit/d5692be2fd019e05b8f21abbc409f29bde853868)]:
  - @booki-aui/core@0.5.4
  - @booki-aui/primitives@0.5.4
  - @booki-aui/icons@0.5.4

## 0.5.3

### Patch Changes

- [#203](https://github.com/Walgermo/booki/pull/203) [`7e16c16`](https://github.com/Walgermo/booki/commit/7e16c168f82cfdb1f57a919e4172331ca46bdec2) Thanks [@Walgermo](https://github.com/Walgermo)! - Describe Booki on npm as UI for entire apps where people and AI agents work together, and clarify what each package provides.
- Updated dependencies []:
  - @booki-aui/core@0.5.3
  - @booki-aui/icons@0.5.3
  - @booki-aui/primitives@0.5.3

## 0.5.2

### Patch Changes

- [#200](https://github.com/Walgermo/booki/pull/200) [`274092a`](https://github.com/Walgermo/booki/commit/274092a6e5ae1b50ed5f5bc1e4ec99d77ebcbc0e) Thanks [@Walgermo](https://github.com/Walgermo)! - Improve keyboard access to scrollable reports, announce sorting in the trial-balance list, respect reduced motion in pickers, and make report controls easier to read and tap on phones.
  
  Keep native form validity in sync for bank details, payment references, organization numbers and IBAN. Preserve the initial locale during hydration.

- [#196](https://github.com/Walgermo/booki/pull/196) [`a25ee00`](https://github.com/Walgermo/booki/commit/a25ee00bc2e5b0b6c8bdab52da707c6a5b8c82aa) Thanks [@Walgermo](https://github.com/Walgermo)! - Preview block formatting in the slash menu and highlight tagged sources inline while editing a document.

- [#200](https://github.com/Walgermo/booki/pull/200) [`274092a`](https://github.com/Walgermo/booki/commit/274092a6e5ae1b50ed5f5bc1e4ec99d77ebcbc0e) Thanks [@Walgermo](https://github.com/Walgermo)! - Give KPI values a full-width row so sparklines cannot obscure amounts in narrow cards.
  
  Use the visible labels as the accessible names for trend ranges and aging buckets, with expanded descriptions for screen readers.
- Updated dependencies [[`274092a`](https://github.com/Walgermo/booki/commit/274092a6e5ae1b50ed5f5bc1e4ec99d77ebcbc0e), [`a25ee00`](https://github.com/Walgermo/booki/commit/a25ee00bc2e5b0b6c8bdab52da707c6a5b8c82aa)]:
  - @booki-aui/primitives@0.5.2
  - @booki-aui/core@0.5.2
  - @booki-aui/icons@0.5.2

## 0.5.1

### Patch Changes

- [#193](https://github.com/Walgermo/booki/pull/193) [`9dd5417`](https://github.com/Walgermo/booki/commit/9dd5417908ed11c3d44a4bd7c4925c1cb1873781) Thanks [@Walgermo](https://github.com/Walgermo)! - Show file-type icons beside files and attached evidence in the document editor’s mention menu. File suggestions can supply a file name and MIME type separately from their display label.

- [#192](https://github.com/Walgermo/booki/pull/192) [`b841d36`](https://github.com/Walgermo/booki/commit/b841d36fbb0e44899abd400fd00442e6ceaf08a9) Thanks [@Walgermo](https://github.com/Walgermo)! - Add Undo and Redo to the document editor for a person's typing and block edits, with keyboard shortcuts and audit events.
- Updated dependencies [[`9dd5417`](https://github.com/Walgermo/booki/commit/9dd5417908ed11c3d44a4bd7c4925c1cb1873781), [`b841d36`](https://github.com/Walgermo/booki/commit/b841d36fbb0e44899abd400fd00442e6ceaf08a9), [`9dd5417`](https://github.com/Walgermo/booki/commit/9dd5417908ed11c3d44a4bd7c4925c1cb1873781)]:
  - @booki-aui/core@0.5.1
  - @booki-aui/primitives@0.5.1
  - @booki-aui/icons@0.5.1

## 0.5.0

### Patch Changes

- [#184](https://github.com/Walgermo/booki/pull/184) [`eb83ef8`](https://github.com/Walgermo/booki/commit/eb83ef87b6a3eaa8c91e63a27879710904361cd2) Thanks [@Walgermo](https://github.com/Walgermo)! - Preserve fractional basis points when calculating invoice and voucher tax. Payment batch approval and release now require a real calendar date. Aging reports, filtered money columns and party drill-downs calculate totals exactly and refuse totals outside the safe minor-unit range.
  
  New working-paper proposals receive opaque, durable IDs. Read the ID from the proposal or bridge result when accepting, rejecting or withdrawing it. Existing pending proposals keep their IDs. HTML-backed papers preserve callout editability and list item identities. In the editor, Alt+Down focuses the command or mention list. Arrow keys, Home and End navigate, Enter selects, and Escape returns to the text without changing it.
  
  Conformance checks on an empty bridge now report an incomplete result and return `conforms: false`. Run the check after the screen mounts.

- [#186](https://github.com/Walgermo/booki/pull/186) [`c735db6`](https://github.com/Walgermo/booki/commit/c735db698802f13d18b7aa698a07a5bd49099f5d) Thanks [@Walgermo](https://github.com/Walgermo)! - Preserve the classification of HTML callouts, such as `data-callout="warning"`, when a working paper is opened and saved.
  
  Keep editor buttons in place during pointer clicks below open suggestions. Rejected aging filters now preserve the report and CSV. Unrepresentable aging reports show an issue, and a hidden money column with an unrepresentable total no longer prevents other columns from rendering.
  
  Conformance checks skip the person-only probe until the screen has mounted controls.

- [#189](https://github.com/Walgermo/booki/pull/189) [`b17d729`](https://github.com/Walgermo/booki/commit/b17d72939a92b91d794ad69dcb63aad7d8266011) Thanks [@Walgermo](https://github.com/Walgermo)! - AgentStatus now uses the same Booki pointer as the live React and Web cursors. Each of its five states keeps its own badge and localized label. The corresponding exported SVGs use the same centered stem. The waiting label has stronger contrast on Paper. The cursor presses at its tip when work begins and when a live step runs. Reduced motion keeps the pointer still.
  
  Read-only cursor steps inspect the control without a press. Missing targets, cancellation, overlapping steps and detachment clear stale visuals. Cursor narration omits arguments on secret controls. Both renderers honor custom travel times and keep labels above low targets.

- [#187](https://github.com/Walgermo/booki/pull/187) [`1f8fe32`](https://github.com/Walgermo/booki/commit/1f8fe32f46b4d3c29ec6934642b44cb75a79b732) Thanks [@Walgermo](https://github.com/Walgermo)! - Upgrade the UI SDK peers to `0.1.0-beta.18`. Install the matching `@ui-sdk/core` and framework packages when upgrading Booki. A stopped agent call queued behind a person's decision now returns its cancellation immediately. The tool audit records a cancelled action as `agent.cancelled`. The pending decision and the order of history restores are preserved.
- Updated dependencies [[`eb83ef8`](https://github.com/Walgermo/booki/commit/eb83ef87b6a3eaa8c91e63a27879710904361cd2), [`c735db6`](https://github.com/Walgermo/booki/commit/c735db698802f13d18b7aa698a07a5bd49099f5d), [`b17d729`](https://github.com/Walgermo/booki/commit/b17d72939a92b91d794ad69dcb63aad7d8266011), [`1f8fe32`](https://github.com/Walgermo/booki/commit/1f8fe32f46b4d3c29ec6934642b44cb75a79b732)]:
  - @booki-aui/core@0.5.0
  - @booki-aui/primitives@0.5.0

## 0.4.4

### Patch Changes

- [#175](https://github.com/Walgermo/booki/pull/175) [`1097c40`](https://github.com/Walgermo/booki/commit/1097c40e4deeac102c465bebc93ad68917075561) Thanks [@Walgermo](https://github.com/Walgermo)! - `AgentLog` and `AgentSnapshot`: two read-only panels that show people what an agent does and reads. `AgentLog` lists each step an agent from `createBookiAgent` takes (which control, which action, its arguments, with a secret control's arguments shown as `[redacted]`) and its answer: running, waiting for a person while `allow` asks, done, or refused with the reason. Newest last; it follows new rows unless the person has scrolled up. Pass `rows` (from `useAgentLog`) to keep the list yourself. `AgentSnapshot` shows, for the controls inside a `scope`, each one's label, its actions and its state as JSON, taken from the bridge's own snapshot, so a redacted value stays redacted. It updates as the controls change. Neither offers an agent anything to read or call. Both are styled on ink in `@booki-aui/styles` and use new English and Norwegian sentences in the `@booki-aui/core` catalogue.
  
  Calls a browser agent makes through `registerTools` with a gate of its own are listed too. A step whose control cannot be told for certain, or could be a secret one, never shows its values, in the call or in the answer.

- [#182](https://github.com/Walgermo/booki/pull/182) [`4ed0803`](https://github.com/Walgermo/booki/commit/4ed08030d83435abe0df0b47ef75fa50e1b018a2) Thanks [@Walgermo](https://github.com/Walgermo)! - `AgentSnapshot` takes `dialogs`: with a `scope`, it also shows an open dialog, which renders in a portal outside the scope (a confirm step the scoped controls raise).

- [#178](https://github.com/Walgermo/booki/pull/178) [`df93b3a`](https://github.com/Walgermo/booki/commit/df93b3a005f81644bc331825ab79938ab8bdcc6c) Thanks [@Walgermo](https://github.com/Walgermo)! - `AgentStatus`: one short line telling a person what an agent is doing, with `state` `"idle" | "working" | "waiting" | "done" | "refused"` and an optional `label` (default words from the en/nb catalogue, such as "agent working" and "waiting for a person"). It is `role="status"` with `aria-live="polite"`, the icon is hidden, and `data-agent-hidden` keeps it out of the agent's snapshot. `@booki-aui/styles` colours it by meaning (signal for working and done, warning while waiting, danger when refused, muted when idle, with ink twins under `data-bk-surface="ink"`) and keeps its width fixed across states. Working turns its badge, waiting breathes, and on a change the icons cross-fade and the check draws in once; nothing plays on first render, and reduced motion holds it still. `Spinner` is the turning ring on its own (`data-slot="spinner"`, aria-hidden), for a busy button.
  
  New icons in an "Agent status" category: `agent-idle`, `agent-working`, `agent-waiting`, `agent-done`, `agent-refused` (the agent cursor with a state badge), `spinner`, `loader-dots` and `stop`. New token `--bk-ink-warning`. Core adds `@booki-aui/core/msg/agent-status` with the five labels in English and Norwegian.

- [#180](https://github.com/Walgermo/booki/pull/180) [`9da3dc0`](https://github.com/Walgermo/booki/commit/9da3dc05696e62fdd503a4d4a001f25e3e38542a) Thanks [@Walgermo](https://github.com/Walgermo)! - Building blocks for the screens around the accounting controls. `Card`: a paper surface with a `title` that names the region, `description`, `actions` beside the title (they wrap under it when the card is narrow), the body and a `footer`. `Field`: a `label`, one control, `help` and `errorText`, wired with `for`, `aria-describedby` and `aria-invalid`; a plain text `<input>` or `<textarea>` inside becomes one the agent fills by the label, while a password or a `<select>` is wired for people only. `Toolbar`: a named row of actions with one tab stop, arrow keys, Home and End between items, and wrapping when narrow, with `ToolbarGroup` and `ToolbarSeparator`; the agent reads it as one toolbar listing its buttons and presses one by name, and a button's `data-agent-confirm` still holds. Each has one stylesheet in `@booki-aui/styles` (`controls/card.css`, `controls/field.css`, `controls/toolbar.css`), on tokens only, keyed on a Booki attribute so another library's `card`, `field` or `toolbar` slot is never restyled.

- [#181](https://github.com/Walgermo/booki/pull/181) [`9f2debf`](https://github.com/Walgermo/booki/commit/9f2debfaf217a1883da0b251728651a7792768e7) Thanks [@Walgermo](https://github.com/Walgermo)! - `ChartOfAccounts` ("Kontoplan"): the whole chart of accounts under its classes, NS 4102 classes 1–8 on the NO profile and the common ranges on US. People search by number or name, filter by class and status, fold class headings, and edit name, VAT code and standard account in the row (by row, so a duplicated number is edited one row at a time). A narrow list shows its accounts as cards, sorted with an order select. It shows what is wrong with each account: a duplicate number, a number outside its class, a type its class does not hold, a missing SAF-T mapping on NO. An agent can `find`, `filterClass`, `setVatCode`, `mapStandard` and `propose` new accounts or edits. A proposal waits on screen, and only a person can commit it (`data-person-only`) or activate and deactivate an account (`data-agent-confirm`). Number and type are fixed once an account is `locked`. The class and range rules are in `@booki-aui/core/chart-of-accounts` (`chartSchemeFor`, `accountIssues`, `checkChange`, `applyChanges`), and the new permission is `chart.maintain`. `attachAudit` now names records that have a `number` but no `id`, such as accounts, the way it names records by `id`. The base stylesheet budget goes up 250 bytes to make room for the new component's scope.

- [#183](https://github.com/Walgermo/booki/pull/183) [`3daad28`](https://github.com/Walgermo/booki/commit/3daad28649ad5232f719210c4ebbc042844e4da3) Thanks [@Walgermo](https://github.com/Walgermo)! - DocumentEditor, a block editor for working papers. "/" opens commands and "@" mentions the files, evidence, people and pages the app passes. An agent reads the page as blocks and can find, insert, edit, move and remove blocks or run a command by name; every one is a proposal, shown in the agent's colour, that waits until a person accepts or rejects it. Accept and Reject are a person's buttons, never agent actions, and an accept is refused when a person changed the block after the agent saw it. `onAudit` gets one row per change. The block model, the proposal rules and TipTap JSON converters are in `@booki-aui/core/document-blocks`. `proposals` / `onProposalsChange` let the app store waiting proposals so they outlive the page. `fromHtml` / `toHtml` read and write an editor's HTML: the block-id attribute is an option (default `data-block-id`), every other attribute is kept, bold, italics, code and links become inline markdown and come back as markup, and anything the editor cannot edit (a table, a data field) is carried through untouched as an `embed`. A block an accepted proposal wrote keeps the agent's `origin` until a person edits it.

- [#171](https://github.com/Walgermo/booki/pull/171) [`99d0d1c`](https://github.com/Walgermo/booki/commit/99d0d1c582b19048f88c2c2929b62825b2e9cc8b) Thanks [@Walgermo](https://github.com/Walgermo)! - `IconButton`: an icon button named by what it does. `label` is required ("Delete line 2"); it is the button's accessible name and tooltip, so an agent presses it by those words and a screen reader says them, and the icon is hidden. Pass any icon, such as `<TrashIcon />` from `@booki-aui/icons/react`; `showLabel` adds the label as visible text. It is ui-sdk's Button underneath, so `data-agent-confirm` and pending states work as on any button. Readiness now calls a nameless icon-only button that and points to `IconButton`, and flags a Booki icon shown at a size other than 16 or 20 px (minor, 1 point).

- [#176](https://github.com/Walgermo/booki/pull/176) [`563f193`](https://github.com/Walgermo/booki/commit/563f193a25995f48d3abc0c67924ac2d831e77ac) Thanks [@Walgermo](https://github.com/Walgermo)! - `Button`: a plain button with Booki's look, so an app no longer needs a button of its own. `variant` is `primary` (default, ink on paper), `secondary` (a card with a ring) or `ghost` (quiet, inside another surface); `size` is `md` (default) or `sm`, which looks smaller and keeps a 40px hit area. Native button props pass through and `type` defaults to `"button"`. It is ui-sdk's Button underneath, so an agent presses it by its text and `data-agent-confirm` and pending states work as on any button. It renders `data-slot="button"` with `data-booki-button`, `data-variant` and `data-size`; the styles are in `controls/button.css`. `IconButton` is now a `Button` underneath and takes `variant` (default `ghost`, its look until now) and `size`.
- Updated dependencies [[`1097c40`](https://github.com/Walgermo/booki/commit/1097c40e4deeac102c465bebc93ad68917075561), [`df93b3a`](https://github.com/Walgermo/booki/commit/df93b3a005f81644bc331825ab79938ab8bdcc6c), [`9f2debf`](https://github.com/Walgermo/booki/commit/9f2debfaf217a1883da0b251728651a7792768e7), [`3daad28`](https://github.com/Walgermo/booki/commit/3daad28649ad5232f719210c4ebbc042844e4da3)]:
  - @booki-aui/core@0.4.4
  - @booki-aui/primitives@0.4.4

## 0.4.3

### Patch Changes

- Updated dependencies []:
  - @booki-aui/core@0.4.3
  - @booki-aui/primitives@0.4.3

## 0.4.2

### Patch Changes

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - An undo asked for while an agent's turn is still running now waits for that turn, so the agent's remaining steps are recorded as the agent's and only the undo as the person's. With `language: "nb"`, an action still running answers `pending` as before instead of a translated word, and only the refusal and each step's own sentence are translated. `attachAudit` names what a record added to or removed from a list held, like a voucher line's account and amount, instead of only its id.

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - AmountField: emptying an amount (`clear`, `setMinor(null)`, deleting the text) is now reported on `minor` as well as `empty`, so history can undo it and put the amount back. A controlled field whose owner does not pass the new `value` back keeps both its amount and its emptiness, instead of reading empty (or filled) while it still holds the old value.

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - Audit rows for agent refusals are written once, by whichever side has an `audit`. A press on a person's decision through `registerTools(agent, { allow: "bridge", audit })`, on an agent without its own `audit`, now writes its `agent.person-only` row with the registration's actor; a step `allow` refused on such an agent is written by `actAndRecord` instead of being skipped. A refusal for a control the agent named by its label in another case or without its accents is no longer written twice.

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - `useBookiField`: a disabled or read-only field ignores a person's edit, as it does an agent's. A refusal is shown in the screen's language (the agent still reads English). The date kind takes `allowEmpty`, so `setDate("")` or `setDate(null)` clears an optional date. An account field given an empty `chart` allows no number, instead of falling back to the open-field length check. A code field's `personOnly` values are refused for an agent's step even when it passes an event of its own, and the list in the snapshot is a frozen copy, so changing it changes nothing.

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - The Norwegian agent cursor says an amount in the field's own currency: `setMinor(125000)` on a yen field reads "setter beløp 125 000", not "1 250,00". AmountField's root carries `data-currency`, which the cursor reads; where no currency is known it shows the minor units as given rather than guessing kroner.

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - PaymentBatch: a reference that is a KID (digits with a valid mod-10 or mod-11 check digit) reads "[redacted]" to an agent even when the batch is shown under a profile whose references are memos, like the US one. Turning on `secretReference` after the batch is on the page now hides `payments` as well as the list's rows.

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - An agent's press on Release or Approve in PaymentBatch, Sign off in CloseChecklist, Approve, Reject or Escalate in ApprovalChain, or Finalize in InvoiceEditor is now refused by name ("This is a person's decision …") with an `agent.person-only` audit row, instead of "nothing to press". The buttons carry `data-person-only`, which names the decision without marking the component's other agent actions the way `data-agent-confirm` on its own button would.

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - TaxCodeSelect, CurrencySelect and AccountingPeriodSelect pass `aria-invalid`, `aria-describedby`, `aria-errormessage` and `required` to the native `<select>` as well as the button, so on a touch screen, where the native picker is the one a person uses, a screen reader hears the field's error.

- [#158](https://github.com/Walgermo/booki/pull/158) [`1b151e4`](https://github.com/Walgermo/booki/commit/1b151e4385f9c826ebcc453458917b62a6c2f0c3) Thanks [@Walgermo](https://github.com/Walgermo)! - History from `createBookiHistory` gains `undoEntry(id)`: it undoes one entry only while it is still the latest applied change, checked when its turn runs rather than when it is asked for. A receipt's Undo uses it, so a change a person makes while an agent turn holds the undo back is kept and the undo is refused. Refusals `history.later-changes` and `history.no-entry` are in the catalogue (en and nb).

- [#153](https://github.com/Walgermo/booki/pull/153) [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561) Thanks [@Walgermo](https://github.com/Walgermo)! - BankReconciliation: a layout of your own built on `BankReconciliationRoot` gets the unmatched bank lines and posts with their payment references again (`unmatchedBankLines`, `unmatchedPosts`), as its types say. The agent's snapshot still reads only the references' tags.
- Updated dependencies [[`c0d5491`](https://github.com/Walgermo/booki/commit/c0d5491d32c8d815626a182dbc2a76b967df7c7d), [`1b151e4`](https://github.com/Walgermo/booki/commit/1b151e4385f9c826ebcc453458917b62a6c2f0c3), [`1b151e4`](https://github.com/Walgermo/booki/commit/1b151e4385f9c826ebcc453458917b62a6c2f0c3), [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561), [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561), [`c0d5491`](https://github.com/Walgermo/booki/commit/c0d5491d32c8d815626a182dbc2a76b967df7c7d), [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561), [`1b151e4`](https://github.com/Walgermo/booki/commit/1b151e4385f9c826ebcc453458917b62a6c2f0c3), [`c0d5491`](https://github.com/Walgermo/booki/commit/c0d5491d32c8d815626a182dbc2a76b967df7c7d), [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561), [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561), [`c0d5491`](https://github.com/Walgermo/booki/commit/c0d5491d32c8d815626a182dbc2a76b967df7c7d), [`1b151e4`](https://github.com/Walgermo/booki/commit/1b151e4385f9c826ebcc453458917b62a6c2f0c3), [`db02f38`](https://github.com/Walgermo/booki/commit/db02f385f4366b3a7811aaa033bf70ef0c82a561), [`c0d5491`](https://github.com/Walgermo/booki/commit/c0d5491d32c8d815626a182dbc2a76b967df7c7d)]:
  - @booki-aui/core@0.4.2
  - @booki-aui/primitives@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [[`33ad13c`](https://github.com/Walgermo/booki/commit/33ad13c47dfb54f263a5dc7a3a345085e8b46d16)]:
  - @booki-aui/core@0.4.1
  - @booki-aui/primitives@0.4.1

## 0.4.0

### Patch Changes

- [#138](https://github.com/Walgermo/booki/pull/138) [`889d7b0`](https://github.com/Walgermo/booki/commit/889d7b094fec6db989f9009456ffb9a0734484a5) Thanks [@Walgermo](https://github.com/Walgermo)! - Keep the full English message catalogue out of the standalone AmountField bundle by loading only amount, money, and locale messages at startup. The complete English and Norwegian catalogues remain available through the translation API.

- [#141](https://github.com/Walgermo/booki/pull/141) [`2222b4b`](https://github.com/Walgermo/booki/commit/2222b4bc1413edc8f09f6426806428c39a63633b) Thanks [@Walgermo](https://github.com/Walgermo)! - Link the npm package homepages to the Booki installation guide.

- [#136](https://github.com/Walgermo/booki/pull/136) [`ff41c97`](https://github.com/Walgermo/booki/commit/ff41c973b01bde428c59c9542b0b8468ba40925c) Thanks [@Walgermo](https://github.com/Walgermo)! - Keep invalid AmountField drafts visible for correction and block native form submission until the amount is valid.
- Updated dependencies [[`889d7b0`](https://github.com/Walgermo/booki/commit/889d7b094fec6db989f9009456ffb9a0734484a5), [`2222b4b`](https://github.com/Walgermo/booki/commit/2222b4bc1413edc8f09f6426806428c39a63633b), [`46d3d02`](https://github.com/Walgermo/booki/commit/46d3d02b3f6995d4d1324502b466cc3b83ce3ff4), [`ff41c97`](https://github.com/Walgermo/booki/commit/ff41c973b01bde428c59c9542b0b8468ba40925c)]:
  - @booki-aui/core@0.4.0
  - @booki-aui/primitives@0.4.0

## 0.3.3

### Patch Changes

- Updated dependencies []:
  - @booki-aui/core@0.3.3
  - @booki-aui/primitives@0.3.3

## 0.3.2

### Patch Changes

- Updated dependencies [[`a6462a0`](https://github.com/Walgermo/booki/commit/a6462a086d56505249a3d6fa8481aa8f6dcd04b8)]:
  - @booki-aui/core@0.3.2
  - @booki-aui/primitives@0.3.2

## 0.3.1

### Patch Changes

- [#127](https://github.com/Walgermo/booki/pull/127) [`536a34a`](https://github.com/Walgermo/booki/commit/536a34a8fb35f575862ec5cfee06fe74000dac75) Thanks [@Walgermo](https://github.com/Walgermo)! - `useBookiField`: `expect` now works on every kind. Each snapshot holds `value` beside its own key (`minor`, `code`, `account`, `date`), and `expect` compares `value`, so `expect` after `setAccount("2400")` passes instead of reading null. An amount's `value` and `minor` are both integer minor units.
  
  With `language: "nb"`, a failed multi-step `act` now ends in Norwegian: "Stegene før dette er utført." and "Send det på nytt med …" replace the English "The steps before this one stay done." and "Send it again with …". This holds when the failing step's own sentence ends in a list ("Its labels: …", "Buttons: …") or is one the catalogue does not know.
  
  `useBookiField` with `group: false` no longer puts `aria-label` on the root, so `getByLabelText("Your label")` finds the input alone and your visible `<label>` is the only accessible name. The agent still reads the same label, from a `hidden` element inside the root, which is not shown or read aloud with or without `@booki-aui/styles`. If you query that text with `getByText`, it now matches two elements: use `getByLabelText(label)` or `getByText(label, { selector: "label" })`.
  
  `useBookiField`: `value` is now in each kind's `controlled`, so when your `onValueChange` refuses a change on a field you do not update, the agent's `setAccount`, `setCode`, `setDate` or `setMinor` now fails with "didn't take: it is still …" instead of reporting ok.
  
  Docs: render the product's own input inside `useBookiField`, never one that is on the bridge such as ui-sdk's `Input`, or the field appears twice.
- Updated dependencies [[`536a34a`](https://github.com/Walgermo/booki/commit/536a34a8fb35f575862ec5cfee06fe74000dac75)]:
  - @booki-aui/core@0.3.1
  - @booki-aui/primitives@0.3.1

## 0.3.0

### Minor Changes

- [#120](https://github.com/Walgermo/booki/pull/120) [`6a7055c`](https://github.com/Walgermo/booki/commit/6a7055c05fad4d0dacda520afc5fe5823750fa4c) Thanks [@Walgermo](https://github.com/Walgermo)! - Breaking while Booki is 0.x, so this is a minor.
  
  `AmountField` and the other form controls now put `aria-invalid`, `aria-describedby` and `aria-errormessage` on the visible input instead of the wrapper, so a screen reader announces an error on the field. If you set `aria-describedby` on one of them and relied on it reaching the wrapper, move it to a wrapper of your own. On the US bank field the account-number input now takes `aria-invalid` too.
  
  With `allowEmpty`, `AmountField` now calls `onValueChange(null)` at runtime when the field is emptied (clearing it, or deleting its text). A handler that does arithmetic on the value or calls `money()` on it must handle `null`. `onEmpty` still fires, after `onValueChange`. In types, `onValueChange` is `(minor: number | null, details?) => void` whenever `allowEmpty` is `true` or a `boolean` variable, so a handler typed `(minor: number)` there no longer type-checks: accept `number | null`. With `allowEmpty` left out or `false` the handler still gets a `number`. `<AmountField>` infers this from its own props. The exported `AmountFieldProps` defaults to `boolean`, so a wrapper `function MyAmount(props: AmountFieldProps)` accepts `allowEmpty` and a `number | null` handler; write `AmountFieldProps<false>` to keep a wrapper on a `number` handler. The props are now listed in the catalog and the skill.
  
  `useBookiField` takes `group: false` for a field that already has its own labelled group (a `fieldset` with a `legend`): the root loses `role="group"`, so the group is not announced twice. It also has a new `account` kind (`setAccount`): digits of a length range, or a closed `chart` whose unknown numbers are refused with the nearest accounts, in English and Norwegian. An empty number is refused with "an account number is needed" with or without a chart. The check applies to a whole number, so a render that a person types into keeps a draft and calls `change` on blur (see `docs/own-controls.md`).

### Patch Changes

- [#118](https://github.com/Walgermo/booki/pull/118) [`6e9b3e8`](https://github.com/Walgermo/booki/commit/6e9b3e85c1c05e80278c13a451888ad5eaa8e216) Thanks [@Walgermo](https://github.com/Walgermo)! - Docs: the install command in `llms.txt` adds `@ui-sdk/core` and `@ui-sdk/react` at `0.1.0-beta.17`, which `Button` and `Input` need. Install all five packages in one command.
- Updated dependencies [[`6a7055c`](https://github.com/Walgermo/booki/commit/6a7055c05fad4d0dacda520afc5fe5823750fa4c), [`1c95020`](https://github.com/Walgermo/booki/commit/1c95020e1ea0a99556ea58b79e0a590711fdb621)]:
  - @booki-aui/core@0.3.0
  - @booki-aui/primitives@0.3.0

## 0.2.1

### Patch Changes

- Updated dependencies []:
  - @booki-aui/core@0.2.1
  - @booki-aui/primitives@0.2.1

## 0.2.0

### Minor Changes

- [#93](https://github.com/Walgermo/booki/pull/93) [`ec89785`](https://github.com/Walgermo/booki/commit/ec8978566d2a81ee14eb94cc5163a2490ea824a9) Thanks [@Walgermo](https://github.com/Walgermo)! - The packages are now named `@booki-aui/*` and are published to npm (the `@booki` scope on npm belongs to someone else). Install with `pnpm add @booki-aui/core @booki-aui/react @booki-aui/styles`, and replace `@booki/` with `@booki-aui/` in your imports, for example `import { createBookiAgent } from "@booki-aui/react"` and `import "@booki-aui/styles"`. Nothing else changed.

### Patch Changes

- [#95](https://github.com/Walgermo/booki/pull/95) [`d042c11`](https://github.com/Walgermo/booki/commit/d042c114a5812fedcb027dba50602dc422390bdb) Thanks [@Walgermo](https://github.com/Walgermo)! - Much smaller type declarations: the package's `.d.ts` files go from 14.7 MB to 300 kB (`ledger-table.d.ts` from 3.8 MB to 8 kB), so TypeScript loads them faster. Each control's parts now name their definition instead of spelling it out once per part. The types themselves are the same.
- Updated dependencies [[`ec89785`](https://github.com/Walgermo/booki/commit/ec8978566d2a81ee14eb94cc5163a2490ea824a9)]:
  - @booki-aui/core@0.2.0
  - @booki-aui/primitives@0.2.0

## 0.1.7

### Patch Changes

- [#83](https://github.com/Walgermo/booki/pull/83) [`3fe7338`](https://github.com/Walgermo/booki/commit/3fe7338a650bbc8a6c900693bc8f93abba937a0a) Thanks [@Walgermo](https://github.com/Walgermo)! - An `act` call without `steps`, like `{ "step": [] }` from a model that got the shape wrong, now comes back with ui-sdk's sentence (`act takes { "steps": [...] }, not …`) instead of throwing a TypeError. Through WebMCP the model used to get only "Tool execution failed". With `language: "nb"`, ui-sdk's sentences about a call in the wrong shape (no `steps`, a field `act` doesn't take, a step without a ref, an action or a value) come back in Norwegian.

- [#83](https://github.com/Walgermo/booki/pull/83) [`3fe7338`](https://github.com/Walgermo/booki/commit/3fe7338a650bbc8a6c900693bc8f93abba937a0a) Thanks [@Walgermo](https://github.com/Walgermo)! - A controlled `CurrencySelect` (with `value`) no longer passes its default "NOK" as `defaultValue` too, so ui-sdk stops warning "got `value` and `defaultValue`" on every render.
- Updated dependencies [[`3fe7338`](https://github.com/Walgermo/booki/commit/3fe7338a650bbc8a6c900693bc8f93abba937a0a)]:
  - @booki/core@0.1.7
  - @booki/primitives@0.1.7

## 0.1.6

### Patch Changes

- [#80](https://github.com/Walgermo/booki/pull/80) [`1054c6e`](https://github.com/Walgermo/booki/commit/1054c6e79f3418e1fb9560beea50b7b027f82bff) Thanks [@Walgermo](https://github.com/Walgermo)! - Booki and the bridge features of ui-sdk beta.17, lined up:
  
  - **The bridge's new sentences in Norwegian.** With `createBookiAgent({ language: "nb" })`, a `set` step that didn't take ("tok ikke: verdien er fortsatt …"), one that landed on another value, a failed `expect`, and a number outside min and max now come back in Norwegian like the rest of the bridge's sentences.
  - **A failed `expect` writes no audit row.** `actAndRecord` recorded it as `agent.failed`, but a check changes nothing and refuses nothing. A refused change is still recorded.
  - **Long lists page with `from`.** The `itemsHint` of `AccountPicker`, `CurrencySelect`, `TaxCodeSelect` and `useBookiFieldCode` says that `query({ within, from: 50 })` reads the next 50, next to the bridge's own `more` count.
  - **Docs.** The skill and the catalog show `expect` before a save, which components it works on (fields with a value, not record components), and what "didn't take" means for a controlled field.
- Updated dependencies [[`1054c6e`](https://github.com/Walgermo/booki/commit/1054c6e79f3418e1fb9560beea50b7b027f82bff)]:
  - @booki/core@0.1.6
  - @booki/primitives@0.1.6

## 0.1.5

### Patch Changes

- [#78](https://github.com/Walgermo/booki/pull/78) [`326ce38`](https://github.com/Walgermo/booki/commit/326ce386d087c74fb359a3508ccf4a416a41adea) Thanks [@Walgermo](https://github.com/Walgermo)! - Built on `@ui-sdk/*` 0.1.0-beta.17 (was beta.16), and the peer dependencies ask for it exactly, so move your `@ui-sdk` packages with Booki.
  
  What changes for an agent, from ui-sdk: `act` checks the shape of the whole call before it runs, so a step with an unknown key or `args` that is not a list fails with a message instead of being half-read; a `setX` action that leaves `x` unchanged, or sets a different value, now fails and says what the value is; a number outside a control's min and max is refused, not clamped; `agentTools` lists `act` first. New in the bridge: an `expect` step, `closed` and `from` on `query`, and `more` and `section` in long snapshots.
  
  What changes in Booki:
  
  - `LedgerTable`'s `page` state is 1-based, the same as `table.page` and `setPage`. It was 0-based, so `setPage(3)` left `page: 2`, which ui-sdk now reports as a failed step.
  - `@booki/svelte` no longer needs `ssr: { noExternal: [...] }`: `@ui-sdk/svelte` imports its own files with extensions now. Load it through Vite with the Svelte plugin as before.
  - `@booki/primitives` and `@booki/react` no longer copy ui-sdk declaration files into `dist`, since `@ui-sdk/core` exports `SlotProps` now.
  
  beta.17 was published on 2026-11-24; under a release-age rule (pnpm 11 waits one day by default) it installs from 2026-11-25.
- Updated dependencies [[`326ce38`](https://github.com/Walgermo/booki/commit/326ce386d087c74fb359a3508ccf4a416a41adea)]:
  - @booki/primitives@0.1.5
  - @booki/core@0.1.5

## 0.1.4

### Patch Changes

- [#75](https://github.com/Walgermo/booki/pull/75) [`520026a`](https://github.com/Walgermo/booki/commit/520026a6eea792c8186387a7dbc285b97628de36) Thanks [@Walgermo](https://github.com/Walgermo)! - Safer agent integrations. A press on a button that is a person's decision (signing off, releasing, sending) is refused with "This is a person's decision …" and an `agent.person-only` audit row, also when the control takes no `press` of its own; it used to answer "nothing to press now" and leave no trace. `registerTools(agent, { allow: "bridge" })` lets the bridge's own `allow` decide each step once (no second prompt), answers in the agent's `language`, records a control's own refusals with `audit`, and takes a `prefix` for the tool names (`acme_snapshot`); it also registers where the browser's `registerTool` returns no promise. `attachAudit` writes a change to a list or record per record and field, with the step in front when one `act` ran one step, instead of a cut-off JSON diff. The install guide's WebMCP example now uses `allow: "bridge"`: if you copied it, drop the second `allow`.
- Updated dependencies [[`520026a`](https://github.com/Walgermo/booki/commit/520026a6eea792c8186387a7dbc285b97628de36)]:
  - @booki/primitives@0.1.4
  - @booki/core@0.1.4

## 0.1.3

### Patch Changes

- [#69](https://github.com/Walgermo/booki/pull/69) [`85bde56`](https://github.com/Walgermo/booki/commit/85bde56ab298f00f1b08e326bb26610457d416f8) Thanks [@Walgermo](https://github.com/Walgermo)! - Four sales reports. `FunnelChart`: how many records reached each step, the conversion from the step before and from the first, the drop-off and the biggest drop; a step that rises is reported. `ForecastChart`: won, committed, best case and weighted revenue per month or quarter, from the same deals and stages as `DealPipeline`, naming the deals it leaves out (no close date, no amount or one without a source, another currency). `RecurringRevenue`: opening, new, expansion, contraction, churn and closing between two dates, as MRR or ARR; agreements billed per month, quarter or year are summed exactly per year, and the monthly view says what rounding moved. `StageDurationChart`: median and longest days per stage, a target per stage, and the deals over it. Rules in `@booki/core/funnel`, `@booki/core/recurring` and `forecastByPeriod` / `timeInStage` in `@booki/core/pipeline`. The catalog has recipes for win rate, a leaderboard, MRR over time, and working without stage history.
- Updated dependencies [[`85bde56`](https://github.com/Walgermo/booki/commit/85bde56ab298f00f1b08e326bb26610457d416f8)]:
  - @booki/core@0.1.3
  - @booki/primitives@0.1.3

## 0.1.2

### Patch Changes

- [#67](https://github.com/Walgermo/booki/pull/67) [`d7816ae`](https://github.com/Walgermo/booki/commit/d7816ae204780a08b4b1097699e57aaf47002626) Thanks [@Walgermo](https://github.com/Walgermo)! - `useBookiField` with `kind: "code"` takes `personOnly`: values only a person may choose, such as a deal's won and lost stages in a stage select the product already has. An agent's `setCode` to one of them is refused with a sentence that names it; a person's change, which passes its DOM event, goes through; the snapshot lists them.
  
  `CurrencySelect` names its trigger in the person's language ("Valuta" on a Norwegian screen) and takes a `label` option, like the other pickers.
- Updated dependencies [[`d7816ae`](https://github.com/Walgermo/booki/commit/d7816ae204780a08b4b1097699e57aaf47002626)]:
  - @booki/core@0.1.2
  - @booki/primitives@0.1.2

## 0.1.1

### Patch Changes

- [#65](https://github.com/Walgermo/booki/pull/65) [`201f7c9`](https://github.com/Walgermo/booki/commit/201f7c9d1aa843ab3a7c75ebbeb87df831110c08) Thanks [@Walgermo](https://github.com/Walgermo)! - Two controls for sales and customer work. `DealPipeline` is a board of deals in stages with each stage's totals per currency and a weighted forecast: an agent moves open deals, records a value with its source (`setValue`), and sets the expected close date and the owner; a value without a source is shown and never summed; marking a deal won or lost, and reopening it, are a person's buttons. `ActivityTimeline` is a customer's history and next steps: an agent logs calls, emails, meetings and notes, and schedules, reschedules and completes tasks, each recorded as the agent's; removing an entry is a person's. Rules in `@booki/core/pipeline` and `@booki/core/activity`, the `deal.close` and `activity.remove` permissions, a `sales` starter role, and `guardCloseDeal` for the server. `deal.close` is a person's decision: `PERSON_ONLY` and the readiness check now list it.
- Updated dependencies [[`201f7c9`](https://github.com/Walgermo/booki/commit/201f7c9d1aa843ab3a7c75ebbeb87df831110c08)]:
  - @booki/core@0.1.1
  - @booki/primitives@0.1.1

## 0.1.0

The first release. It is not on npm: Booki is published once v1 has run in a real
product. Install it from a clone with `pnpm pack:local` (the install guide in
`skills/booki/SKILL.md` has the steps), with `@ui-sdk/core` and `@ui-sdk/react` at
exactly `0.1.0-beta.16`.

- **Supported:** React 19 (`@booki/react` with `@booki/core`, `@booki/primitives` and
  `@booki/styles`), and the Norway (NO) and United States (US) country profiles.
- **Experimental:** Vue, Svelte, Solid and Web Components (`@booki/vue`,
  `@booki/svelte`, `@booki/solid`, `@booki/web`), generated from the same primitives,
  and the SE, DK, GB and DE starter profiles.
- Accounting and audit controls an agent operates by name through the ui-sdk bridge:
  amounts in minor units, vouchers that must balance, bank account, IBAN and KID
  redacted from the snapshot, periods, VAT, invoices, payment batches, reconciliation,
  approvals, close, findings and workpapers. `useBookiField` gives a field you keep
  Booki's agent action and rules.
- Approving, signing off, finalizing and releasing are a person's: never an agent
  action, refused by `createBookiAgent` whatever the app allows, and by the server
  guards in `@booki/core/server` (`PERSON_ONLY`). `data-agent-confirm` steps wait for
  the person; `attachAudit` and `actAndRecord` record what the agent did, what it was
  refused and who decided.
- Refusals, the bridge's own sentences and the agent cursor in English and Norwegian
  (`createBookiAgent({ language: "nb" })`).
- Fixed in seven rounds of a product pilot in a real app, from the install guide.
