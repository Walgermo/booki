---
"@booki-aui/core": patch
"@booki-aui/primitives": patch
"@booki-aui/react": patch
---

Each control now loads only the sentences it can say. The English catalogue is put together from one file per code prefix (`@booki-aui/core/msg/voucher`, `…/msg/ledger`, and so on), and core, primitives and react throw through the slices they use. A `LedgerTable`, `VoucherComposer`, `BankReconciliation`, `TrendChart` or `PaymentBatch` loads 13–17 KB less JavaScript gzipped, about a third of its first load. The sentences, their codes and the Norwegian catalogue are unchanged, and the errors are still `instanceof BookiError`. `signObstacles` now types what it returns as its own `signoff.` codes. `@booki-aui/core/msg/check` has `hasMessageCode`, a check that works without the catalogue.
