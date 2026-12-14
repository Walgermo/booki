---
"@booki-aui/core": minor
"@booki-aui/primitives": minor
"@booki-aui/react": minor
"@booki-aui/web": minor
"@booki-aui/vue": minor
"@booki-aui/svelte": minor
"@booki-aui/solid": minor
---

**Breaking:** the root of each package is now its base, what every industry uses. Accounting, auditing and sales are imported from their own entries: `VoucherComposer` from `@booki-aui/react/accounting`, `voucherIssues` from `@booki-aui/core/accounting`, `guardPostVoucher` from `@booki-aui/core/accounting/server`. `localize` and `BookiError` are in `@booki-aui/core/messages`, and `standardPolicy` in the new `@booki-aui/core/standard-policy`. `import "@booki-aui/web"` registers only the base's tags. Every name that moved, and how to move an app: [Moving to 0.6](https://github.com/Walgermo/booki/blob/main/docs/migrate-0.6.md).
