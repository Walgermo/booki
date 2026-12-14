# A car repair workshop

A Next.js app for an industry Booki has no layer for. It uses Booki's base alone,
with a policy, roles and rules of the workshop's own. The mechanic finds something
extra during a service, an agent writes it up as a draft with a price, and a person
records that the customer agreed. The server decides every write.

```bash
pnpm install
```

```bash
pnpm build:packages
```

```bash
pnpm --filter @booki-aui/example-workshop dev
```

Open http://localhost:3300. Switch between the mechanic and the service advisor,
and between English and Norwegian, at the top. The agent's tasks are on the right.
They are scripted, so they need no key.

## Who may do what

| | Mechanic | Service advisor | Agent |
| --- | --- | --- | --- |
| Draft and price extra work | Yes | Yes | Yes |
| Approve extra work for the customer | No | Yes | Never |
| Cancel a booking | No | Yes | Never |

"Never" holds whatever role the agent is given: both are `personOnly` in the
policy. The page refuses them, and so does the server if the page is bypassed.

## What to look at

- **`lib/policy.ts`: the workshop's rules, declared once.** `definePolicy` names the
  permissions, the two that only a person may use, and the roles. The bridge, the
  access provider and the server's guard all read it. There is one per language,
  because it holds sentences people read.
- **`lib/workshop.ts`: the server decides.** Each write goes through `guard` with that
  policy. Then come the workshop's own rules, refused with `RuleRefusal`: a job from
  the price list, a whole price, a reason. An approval carries the price the person
  saw, and is refused if the draft has another.
- **`components/extra-work.tsx`: the buttons.** Approving is a button of its own, marked
  `data-agent-confirm={personOnlyFor(policy, "extra.approve")}`. "Add as a draft"
  reads `source` from the press, so the agent's draft is sent with the agent's
  credential and a person's with theirs.
- **`components/workshop-app.tsx`: cancelling.** A `ConfirmDialog` with the policy's
  sentence. The agent can open the question and close it, not answer it.
- **`lib/locale.ts`: English and Norwegian.** `completeProfile` takes the country,
  number format and currency, and fills in the rest. The switch at the top sets
  `language` on `BookiLocaleProvider`: the words change, the workshop stays in Norway.
- **`test/layers.test.ts`: the base alone.** It fails when a file imports
  `/accounting`, `/auditing`, `/sales` or any entry beside the base.

## Tests

```bash
pnpm --filter @booki-aui/example-workshop test
```

`test/workshop.test.ts` checks the server's rules on their own. `test/flow.test.tsx`
renders the page and runs the agent through the bridge, with the page's `fetch`
going straight to the real handler: it drafts and prices, is refused approving and
cancelling, and a person does both.

The records are in memory and the sign-in is a switch. Your app has a database and
a sign-in of its own.
