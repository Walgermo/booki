---
"@booki-aui/primitives": patch
---

Each primitive's state and api now have a named type (`LedgerTableState`, `LedgerTableApi`, and so on). Its declarations name them once instead of writing them out again for every part, so the package's `.d.ts` files are about a fifth of their size. Behaviour is unchanged.
