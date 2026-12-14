---
"@booki-aui/web": patch
"@booki-aui/vue": patch
"@booki-aui/svelte": patch
"@booki-aui/solid": patch
---

Add one entry per layer, as in `@booki-aui/react`: `/base` for the controls every industry can use and the agent bridge, and `/accounting`, `/auditing` and `/sales` for each domain's. `import "@booki-aui/web/base"` registers no accounting tag. The root exports the same names as before.
