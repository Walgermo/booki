---
"@booki-aui/primitives": patch
"@booki-aui/react": patch
"@booki-aui/web": patch
"@booki-aui/vue": patch
"@booki-aui/svelte": patch
"@booki-aui/solid": patch
"@booki-aui/angular": patch
---

Upgrade `@ui-sdk/core` and your UI SDK framework adapter together to `0.1.0-beta.26`. Repeating a chart drill or clearing an already clear drill succeeds without firing another change.

In React, queued history restores now report `source: "programmatic"` to change callbacks. `attachAudit` still credits the person specified by `by` for undo and redo.
