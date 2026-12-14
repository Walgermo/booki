---
"@booki-aui/core": patch
"@booki-aui/react": patch
---

`AgentLog` loads only the sentences it shows, so `@booki-aui/react/base` no longer brings the whole English message catalogue. `@booki-aui/core/msg/agent-status` also exports `agentStatusMessages`.
