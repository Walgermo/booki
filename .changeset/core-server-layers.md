---
"@booki-aui/core": patch
---

Add server entry points by layer: `@booki-aui/core/base/server` for the general guard (`guard`, `advise`, `toHttp`, approval and agent tokens), and `@booki-aui/core/accounting/server`, `@booki-aui/core/auditing/server` and `@booki-aui/core/sales/server` for each domain's guards. `@booki-aui/core/server` still gives all of them.
