---
"@booki-aui/core": patch
---

Add policies: `definePolicy` declares a domain's permissions, which of them only a person may use, its duty rules and starter roles, and `combinePolicies` joins the ones an app uses. Booki's own come as `basePolicy`, `accountingPolicy`, `auditingPolicy`, `salesPolicy` and `standardPolicy`, which holds exactly what `PERMISSIONS`, `PERSON_ONLY`, `STANDARD_ROLES` and `STANDARD_DUTY_RULES` hold. The server guard takes `policy` in its context; without it nothing changes.
