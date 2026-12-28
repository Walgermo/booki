# Upstream UI SDK fixes

Fixed in 0.1.0-beta.17, and their workarounds removed: `SlotProps` is exported
from `@ui-sdk/core` (vercel-labs/ui#1017), so `@booki-aui/primitives` and
`@booki-aui/react` no longer copy ui-sdk declaration files into `dist`; and
`@ui-sdk/svelte` imports its files with extensions (vercel-labs/ui#1027), so
`@booki-aui/svelte` no longer needs `ssr.noExternal`.

UI SDK 0.1.0-beta.25 fixed history attribution (vercel-labs/ui#1123).
Restores now inherit the caller's source. Booki queues each restore behind
any pending agent steps, so the SDK reports `"programmatic"` when that turn
runs. Booki keeps the person's `by` for the affected history entries so
`attachAudit` can still name who requested the undo or seek.
