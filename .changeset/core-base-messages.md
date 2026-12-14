---
"@booki-aui/core": patch
---

Keep the message catalogue out of `@booki-aui/core/base`: each module brings only its own English sentences, and `localize`, `msgIn` and the Norwegian catalogue stay in `@booki-aui/core/messages` and the root. The base bundles to 60 KB minified instead of 184 KB. `hasMessageCode` and `BookiMessageError` are now in the base and the root.
