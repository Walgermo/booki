---
"@booki-aui/primitives": patch
"@booki-aui/react": patch
---

`BookiAccessProvider` takes the app's whole policy: `<BookiAccessProvider policy={policy}>`, the same one `createBookiAgent` and the server guard get. `roles` and `dutyRules` still work and replace the policy's. Given neither a policy nor roles, it uses Booki's standard roles as before, and now warns once in development if the app has registered a policy of its own.

`useBookiAccess().why()` answers in the screen's language, Norwegian under the `NO` profile and where there is no `BookiLocaleProvider`, as Booki's controls do. It was always English. What an agent reads from a control's state stays English.
