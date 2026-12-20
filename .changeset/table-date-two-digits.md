---
"@booki-aui/react": patch
---

`DataTable` writes a date column with two digits for the day and the month (`15.01.2027`, `01/15/2027`), as `FinancialDateField` does, so the dates in a column line up. It wrote `15.1.2027` before. Sorting, search, export and what the agent reads are unchanged: they use the ISO date.
