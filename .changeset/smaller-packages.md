---
"@booki-aui/core": patch
"@booki-aui/primitives": patch
"@booki-aui/react": patch
"@booki-aui/styles": patch
"@booki-aui/web": patch
"@booki-aui/vue": patch
"@booki-aui/svelte": patch
"@booki-aui/solid": patch
---

Smaller packages: the published files no longer include source maps (`dist` is plain ES2022 already), and `@booki-aui/styles` no longer ships its `src` folder, which nothing could import. Each primitive's state and api now have a named type (`LedgerTableState`, `LedgerTableApi`, and so on), so its declarations name them once instead of writing them out for every part: `@booki-aui/primitives` declarations drop from 3.0 MB to 0.6 MB. The tarballs are about half the size, and the primitives tarball is 2.5× smaller. A `DataTable` now loads only the table's own sentences instead of the whole English catalogue, which cuts its first load from 39 KB to 23 KB gzipped. New entries `@booki-aui/core/msg/table` and `@booki-aui/core/msg/agent-input` hold those sentences.
