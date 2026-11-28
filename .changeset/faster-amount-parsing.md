---
"@booki-aui/core": patch
---

Parsing typed amounts (`parseToMinor`, `parseAmountText`, and so an `AmountField` on blur) reuses its `Intl` formatters instead of making up to six per call, which is about ten times faster. The results are unchanged.
