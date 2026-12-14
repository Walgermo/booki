---
"@booki-aui/core": patch
"@booki-aui/react": patch
---

`useBookiField` has a fifth kind, `period`, for a range picker that sets a start and an end date in one gesture. `value` is `{ start, end }`, the agent's action is `setPeriod(start, end)`, and a person's pick is one `change(start, end, event)`. The agent sees one field, with `start`, `end` and `value` as `"2026-01-01/2026-03-31"`, which is what `expect` takes. An end before the start, or one date without the other, is refused and neither date changes.
