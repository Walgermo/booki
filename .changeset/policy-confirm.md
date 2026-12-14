---
"@booki-aui/core": patch
"@booki-aui/primitives": patch
"@booki-aui/react": patch
---

A policy's person-only permission can carry the sentence the screen marks it with: `definePolicy({ permissions: { "booking.confirm": { personOnly: true, confirm: "Confirming a booking needs a person" } } })`. Give the policy to `createBookiAgent({ policy })`, or to `registerPolicy` from `@booki-aui/primitives/person-only`, and the agent refuses a step with that sentence whatever `allow` says, as the server guard refuses the permission. `personOnlyFor(policy, permission)` gives a control of your own the sentence for `data-person-only`.
