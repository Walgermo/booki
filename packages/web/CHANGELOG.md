# @booki/web

## 0.6.6

### Patch Changes

- Updated dependencies [[`9065043`](https://github.com/Walgermo/booki/commit/90650439e54c74110a6168f833591d589d069c05)]:
  - @booki-aui/core@0.6.6
  - @booki-aui/primitives@0.6.6

## 0.6.5

### Patch Changes

- [#257](https://github.com/Walgermo/booki/pull/257) [`7054378`](https://github.com/Walgermo/booki/commit/7054378cfc3741a9e0d5bfe90191ed2c2ec6dd42) Thanks [@Walgermo](https://github.com/Walgermo)! - Upgrade `@ui-sdk/core` and your UI SDK framework adapter together to `0.1.0-beta.26`. Repeating a chart drill or clearing an already clear drill succeeds without firing another change.
  
  In React, queued history restores now report `source: "programmatic"` to change callbacks. `attachAudit` still credits the person specified by `by` for undo and redo.
- Updated dependencies [[`7054378`](https://github.com/Walgermo/booki/commit/7054378cfc3741a9e0d5bfe90191ed2c2ec6dd42)]:
  - @booki-aui/primitives@0.6.5
  - @booki-aui/core@0.6.5

## 0.6.4

### Patch Changes

- Updated dependencies []:
  - @booki-aui/core@0.6.4
  - @booki-aui/primitives@0.6.4

## 0.6.3

### Patch Changes

- Updated dependencies []:
  - @booki-aui/core@0.6.3
  - @booki-aui/primitives@0.6.3

## 0.6.2

### Patch Changes

- Updated dependencies [[`3c65923`](https://github.com/Walgermo/booki/commit/3c659233c035adae2e93dfb14404d842d8203509), [`eafa7c6`](https://github.com/Walgermo/booki/commit/eafa7c624b6968ad35c69c83081120fae5f9ed9c)]:
  - @booki-aui/core@0.6.2
  - @booki-aui/primitives@0.6.2

## 0.6.1

### Patch Changes

- Updated dependencies [[`6b5202a`](https://github.com/Walgermo/booki/commit/6b5202a11793ba8bbdc993618a33d417790b20e9)]:
  - @booki-aui/primitives@0.6.1
  - @booki-aui/core@0.6.1

## 0.6.0

### Minor Changes

- [#241](https://github.com/Walgermo/booki/pull/241) [`a5838f1`](https://github.com/Walgermo/booki/commit/a5838f1ecc9dda57c71be84429af523a3df558d1) Thanks [@Walgermo](https://github.com/Walgermo)! - **Breaking:** the root of each package is now its base, what every industry uses. Accounting, auditing and sales are imported from their own entries: `VoucherComposer` from `@booki-aui/react/accounting`, `voucherIssues` from `@booki-aui/core/accounting`, `guardPostVoucher` from `@booki-aui/core/accounting/server`. `localize` and `BookiError` are in `@booki-aui/core/messages`, and `standardPolicy` in the new `@booki-aui/core/standard-policy`. `import "@booki-aui/web"` registers only the base's tags. Every name that moved, and how to move an app: [Moving to 0.6](https://github.com/Walgermo/booki/blob/main/docs/migrate-0.6.md).

### Patch Changes

- Updated dependencies [[`6d87592`](https://github.com/Walgermo/booki/commit/6d87592ae935f565410f534ad0a42f5360099e8e), [`a5838f1`](https://github.com/Walgermo/booki/commit/a5838f1ecc9dda57c71be84429af523a3df558d1)]:
  - @booki-aui/core@0.6.0
  - @booki-aui/primitives@0.6.0

## 0.5.8

### Patch Changes

- [#237](https://github.com/Walgermo/booki/pull/237) [`d330b07`](https://github.com/Walgermo/booki/commit/d330b072cd5d5c0fbf2423a1b7351469d387b0a3) Thanks [@Walgermo](https://github.com/Walgermo)! - Add one entry per layer, as in `@booki-aui/react`: `/base` for the controls every industry can use and the agent bridge, and `/accounting`, `/auditing` and `/sales` for each domain's. `import "@booki-aui/web/base"` registers no accounting tag. The root exports the same names as before.
- Updated dependencies []:
  - @booki-aui/core@0.5.8
  - @booki-aui/primitives@0.5.8

## 0.5.7

### Patch Changes

- Updated dependencies [[`3f0ad16`](https://github.com/Walgermo/booki/commit/3f0ad1631dab8bbbffa74fa032d9337d7d96651b), [`6fceb8c`](https://github.com/Walgermo/booki/commit/6fceb8c2a1a916d3cc991a7e0c3b9da007e955cd), [`05f007a`](https://github.com/Walgermo/booki/commit/05f007a8742ea7001c7d786926056077f867e506), [`e5e07e1`](https://github.com/Walgermo/booki/commit/e5e07e1922560ffc68748d0e9c432746faec2b82), [`b21fe70`](https://github.com/Walgermo/booki/commit/b21fe70b2a83ce2c2633f497829fa4ea191d1628), [`265e066`](https://github.com/Walgermo/booki/commit/265e066364879949fef561696cdeec9dc296499a), [`a798972`](https://github.com/Walgermo/booki/commit/a798972cecc54fd9037d7e79ebb8eac21a8a1b30), [`3f0ad16`](https://github.com/Walgermo/booki/commit/3f0ad1631dab8bbbffa74fa032d9337d7d96651b)]:
  - @booki-aui/primitives@0.5.7
  - @booki-aui/core@0.5.7

## 0.5.6

### Patch Changes

- Updated dependencies [[`32f459a`](https://github.com/Walgermo/booki/commit/32f459ad5417526d319af77d2da68a74597a7f59)]:
  - @booki-aui/primitives@0.5.6
  - @booki-aui/core@0.5.6

## 0.5.5

### Patch Changes

- [#222](https://github.com/Walgermo/booki/pull/222) [`1c2affe`](https://github.com/Walgermo/booki/commit/1c2affee2642bffcc7a8fb56a13ff868557d6f20) Thanks [@Walgermo](https://github.com/Walgermo)! - Require UI SDK 0.1.0-beta.23. Install Booki and its UI SDK peer dependencies together so the exact versions match.
  
  Chart of Accounts keeps support for clearing a proposal with `setProposal(null)`, including when reverting or undoing a staged change.
- Updated dependencies [[`1c2affe`](https://github.com/Walgermo/booki/commit/1c2affee2642bffcc7a8fb56a13ff868557d6f20)]:
  - @booki-aui/primitives@0.5.5
  - @booki-aui/core@0.5.5

## 0.5.4

### Patch Changes

- [#213](https://github.com/Walgermo/booki/pull/213) [`d766ccd`](https://github.com/Walgermo/booki/commit/d766ccd4dcfffe6a78229b1c1d97074d37d30838) Thanks [@Walgermo](https://github.com/Walgermo)! - Smaller packages: the published files no longer include source maps (`dist` is plain ES2022 already), and `@booki-aui/styles` no longer ships its `src` folder, which nothing could import. The tarballs are about half the size. A `DataTable` now loads only the table's own sentences instead of the whole English catalogue, which cuts its first load from 39 KB to 23 KB gzipped. New entries `@booki-aui/core/msg/table` and `@booki-aui/core/msg/agent-input` hold those sentences.

- [#210](https://github.com/Walgermo/booki/pull/210) [`d5692be`](https://github.com/Walgermo/booki/commit/d5692be2fd019e05b8f21abbc409f29bde853868) Thanks [@Walgermo](https://github.com/Walgermo)! - Require `@ui-sdk/*` 0.1.0-beta.19. Install it in the same command as Booki: the peer pins are exact. The new release leaves unreachable items out of an agent's snapshot, keeps a person's tab panel when an agent selects another, and sets up closed popovers and dialogs on first use. Booki's agent actions and parts are unchanged.
- Updated dependencies [[`eb105e8`](https://github.com/Walgermo/booki/commit/eb105e8589c448b6f4043a0b5d7f91cc37c1fef4), [`eb105e8`](https://github.com/Walgermo/booki/commit/eb105e8589c448b6f4043a0b5d7f91cc37c1fef4), [`9e27d31`](https://github.com/Walgermo/booki/commit/9e27d31d959931a9fb0b42261e2292d7a762af20), [`48c0626`](https://github.com/Walgermo/booki/commit/48c062674f5d03664384f47ee17779f115441ad7), [`25715ea`](https://github.com/Walgermo/booki/commit/25715ea3c1e710e0f8498325767eef661ca04ee9), [`d766ccd`](https://github.com/Walgermo/booki/commit/d766ccd4dcfffe6a78229b1c1d97074d37d30838), [`d5692be`](https://github.com/Walgermo/booki/commit/d5692be2fd019e05b8f21abbc409f29bde853868)]:
  - @booki-aui/core@0.5.4
  - @booki-aui/primitives@0.5.4

## 0.5.3

### Patch Changes

- Updated dependencies []:
  - @booki-aui/core@0.5.3
  - @booki-aui/primitives@0.5.3

## 0.5.2

### Patch Changes

- Updated dependencies [[`274092a`](https://github.com/Walgermo/booki/commit/274092a6e5ae1b50ed5f5bc1e4ec99d77ebcbc0e), [`a25ee00`](https://github.com/Walgermo/booki/commit/a25ee00bc2e5b0b6c8bdab52da707c6a5b8c82aa)]:
  - @booki-aui/primitives@0.5.2
  - @booki-aui/core@0.5.2

## 0.5.1

### Patch Changes

- [#192](https://github.com/Walgermo/booki/pull/192) [`b841d36`](https://github.com/Walgermo/booki/commit/b841d36fbb0e44899abd400fd00442e6ceaf08a9) Thanks [@Walgermo](https://github.com/Walgermo)! - Add Undo and Redo to the document editor for a person's typing and block edits, with keyboard shortcuts and audit events.
- Updated dependencies [[`9dd5417`](https://github.com/Walgermo/booki/commit/9dd5417908ed11c3d44a4bd7c4925c1cb1873781), [`b841d36`](https://github.com/Walgermo/booki/commit/b841d36fbb0e44899abd400fd00442e6ceaf08a9)]:
  - @booki-aui/core@0.5.1
  - @booki-aui/primitives@0.5.1

## 0.5.0

### Patch Changes

- [#189](https://github.com/Walgermo/booki/pull/189) [`b17d729`](https://github.com/Walgermo/booki/commit/b17d72939a92b91d794ad69dcb63aad7d8266011) Thanks [@Walgermo](https://github.com/Walgermo)! - AgentStatus now uses the same Booki pointer as the live React and Web cursors. Each of its five states keeps its own badge and localized label. The corresponding exported SVGs use the same centered stem. The waiting label has stronger contrast on Paper. The cursor presses at its tip when work begins and when a live step runs. Reduced motion keeps the pointer still.
  
  Read-only cursor steps inspect the control without a press. Missing targets, cancellation, overlapping steps and detachment clear stale visuals. Cursor narration omits arguments on secret controls. Both renderers honor custom travel times and keep labels above low targets.

- [#187](https://github.com/Walgermo/booki/pull/187) [`1f8fe32`](https://github.com/Walgermo/booki/commit/1f8fe32f46b4d3c29ec6934642b44cb75a79b732) Thanks [@Walgermo](https://github.com/Walgermo)! - Upgrade the UI SDK peers to `0.1.0-beta.18`. Install the matching `@ui-sdk/core` and framework packages when upgrading Booki. A stopped agent call queued behind a person's decision now returns its cancellation immediately. The tool audit records a cancelled action as `agent.cancelled`. The pending decision and the order of history restores are preserved.
- Updated dependencies [[`eb83ef8`](https://github.com/Walgermo/booki/commit/eb83ef87b6a3eaa8c91e63a27879710904361cd2), [`c735db6`](https://github.com/Walgermo/booki/commit/c735db698802f13d18b7aa698a07a5bd49099f5d), [`b17d729`](https://github.com/Walgermo/booki/commit/b17d72939a92b91d794ad69dcb63aad7d8266011), [`1f8fe32`](https://github.com/Walgermo/booki/commit/1f8fe32f46b4d3c29ec6934642b44cb75a79b732)]:
  - @booki-aui/core@0.5.0
  - @booki-aui/primitives@0.5.0

## 0.4.4

### Patch Changes

- [#181](https://github.com/Walgermo/booki/pull/181) [`9f2debf`](https://github.com/Walgermo/booki/commit/9f2debfaf217a1883da0b251728651a7792768e7) Thanks [@Walgermo](https://github.com/Walgermo)! - `ChartOfAccounts` ("Kontoplan"): the whole chart of accounts under its classes, NS 4102 classes 1–8 on the NO profile and the common ranges on US. People search by number or name, filter by class and status, fold class headings, and edit name, VAT code and standard account in the row (by row, so a duplicated number is edited one row at a time). A narrow list shows its accounts as cards, sorted with an order select. It shows what is wrong with each account: a duplicate number, a number outside its class, a type its class does not hold, a missing SAF-T mapping on NO. An agent can `find`, `filterClass`, `setVatCode`, `mapStandard` and `propose` new accounts or edits. A proposal waits on screen, and only a person can commit it (`data-person-only`) or activate and deactivate an account (`data-agent-confirm`). Number and type are fixed once an account is `locked`. The class and range rules are in `@booki-aui/core/chart-of-accounts` (`chartSchemeFor`, `accountIssues`, `checkChange`, `applyChanges`), and the new permission is `chart.maintain`. `attachAudit` now names records that have a `number` but no `id`, such as accounts, the way it names records by `id`. The base stylesheet budget goes up 250 bytes to make room for the new component's scope.

- [#183](https://github.com/Walgermo/booki/pull/183) [`3daad28`](https://github.com/Walgermo/booki/commit/3daad28649ad5232f719210c4ebbc042844e4da3) Thanks [@Walgermo](https://github.com/Walgermo)! - DocumentEditor, a block editor for working papers. "/" opens commands and "@" mentions the files, evidence, people and pages the app passes. An agent reads the page as blocks and can find, insert, edit, move and remove blocks or run a command by name; every one is a proposal, shown in the agent's colour, that waits until a person accepts or rejects it. Accept and Reject are a person's buttons, never agent actions, and an accept is refused when a person changed the block after the agent saw it. `onAudit` gets one row per change. The block model, the proposal rules and TipTap JSON converters are in `@booki-aui/core/document-blocks`. `proposals` / `onProposalsChange` let the app store waiting proposals so they outlive the page. `fromHtml` / `toHtml` read and write an editor's HTML: the block-id attribute is an option (default `data-block-id`), every other attribute is kept, bold, italics, code and links become inline markdown and come back as markup, and anything the editor cannot edit (a table, a data field) is carried through untouched as an `embed`. A block an accepted proposal wrote keeps the agent's `origin` until a person edits it.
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

- Updated dependencies [[`889d7b0`](https://github.com/Walgermo/booki/commit/889d7b094fec6db989f9009456ffb9a0734484a5), [`2222b4b`](https://github.com/Walgermo/booki/commit/2222b4bc1413edc8f09f6426806428c39a63633b), [`46d3d02`](https://github.com/Walgermo/booki/commit/46d3d02b3f6995d4d1324502b466cc3b83ce3ff4), [`ff41c97`](https://github.com/Walgermo/booki/commit/ff41c973b01bde428c59c9542b0b8468ba40925c)]:
  - @booki-aui/core@0.4.0
  - @booki-aui/primitives@0.4.0

## 0.3.3

### Patch Changes

- [#132](https://github.com/Walgermo/booki/pull/132) [`e4d4d0d`](https://github.com/Walgermo/booki/commit/e4d4d0d19a303ad7b27588b8045712e59d94e907) Thanks [@Walgermo](https://github.com/Walgermo)! - The install command in each README adds `@ui-sdk/core` and the framework's `@ui-sdk` package at the version the package pins, in one command.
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

- Updated dependencies [[`536a34a`](https://github.com/Walgermo/booki/commit/536a34a8fb35f575862ec5cfee06fe74000dac75)]:
  - @booki-aui/core@0.3.1
  - @booki-aui/primitives@0.3.1

## 0.3.0

### Patch Changes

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

- Updated dependencies [[`ec89785`](https://github.com/Walgermo/booki/commit/ec8978566d2a81ee14eb94cc5163a2490ea824a9)]:
  - @booki-aui/core@0.2.0
  - @booki-aui/primitives@0.2.0

## 0.1.7

### Patch Changes

- Updated dependencies [[`3fe7338`](https://github.com/Walgermo/booki/commit/3fe7338a650bbc8a6c900693bc8f93abba937a0a)]:
  - @booki/core@0.1.7
  - @booki/primitives@0.1.7

## 0.1.6

### Patch Changes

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
