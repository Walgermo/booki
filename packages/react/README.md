# @booki-aui/react

Agent-first controls for business apps in React. Each control gives an agent typed state and named actions over Booki's agent bridge, and enforces the rules from `@booki-aui/core` whatever the agent sends.

```tsx
import { AmountField, DataTable, createBookiAgent } from "@booki-aui/react"
import { BankReconciliation, VoucherComposer } from "@booki-aui/react/accounting"
```

`@booki-aui/react` has what any industry uses: tables, money, approvals, documents, charts, buttons, dialogs and the agent's bridge, with no domain in it (`@booki-aui/react/base` is the same). `@booki-aui/react/accounting`, `/auditing` and `/sales` add each domain. Declare your own permissions and person-only decisions with `definePolicy` from `@booki-aui/core` and pass them as `createBookiAgent({ policy })`: [Booki in your industry](https://github.com/Walgermo/booki/blob/main/docs/other-industries.md).

- Amounts are integer minor units, in and out.
- Posting, paying and approving are marked for a person.
- Bank details read as `[redacted]` to an agent.
- `AgentCursor`, `AgentPresence`, `useAgentProposal` and `AgentProposal` make the agent's work visible.
- A control of your own: define its primitive with `definePrimitive` and `createChange`, then create its parts with `createParts`, all exported from here. A Booki control under your own names: `createParts` with a definition from `@booki-aui/primitives`.

Requires React 19. Peer dependencies: `@ui-sdk/core` and `@ui-sdk/react` 0.1.0-beta.23. The agent catalog is in `docs/llms.txt`.

Docs and source: https://github.com/Walgermo/booki
