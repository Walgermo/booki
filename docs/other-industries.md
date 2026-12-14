# Booki in your industry

Booking, healthcare, logistics, property: the controls for tables, money,
documents, approvals, charts and the agent's own pieces are the same in every
industry. Accounting, auditing and sales are layers on top. Take the base, and
declare your own rules the way Booki declares accounting's.

The code below is tested in `packages/react/src/other-industries.test.tsx`.
Keep the two in sync. A whole app built this way, with a screen, an agent and a
server, is in [`examples/workshop`](../examples/workshop): a car repair workshop
on the base alone.

## Import the layer you need

| Layer | Rules | Server guards | Controls |
| --- | --- | --- | --- |
| Base: every industry | `@booki-aui/core` | `@booki-aui/core/server` | `@booki-aui/react` |
| Accounting | `@booki-aui/core/accounting` | `@booki-aui/core/accounting/server` | `@booki-aui/react/accounting` |
| Auditing | `@booki-aui/core/auditing` | `@booki-aui/core/auditing/server` | `@booki-aui/react/auditing` |
| Sales | `@booki-aui/core/sales` | `@booki-aui/core/sales/server` | `@booki-aui/react/sales` |

The base never imports a domain, and the root of a package is its base:
`@booki-aui/react` and `@booki-aui/react/base` are the same.
`@booki-aui/primitives`, `vue`, `svelte`, `solid` and `web` work the same way, and
each control keeps its own entry. Before 0.6 the roots had every layer:
[Moving to 0.6](migrate-0.6.md) lists what moved.

What the base has: amounts and currencies, `DataTable`, approval chains and
gates, document editing and sign-off, sheets, KPIs, trend and bar charts, buttons,
dialogs, fields and notifications, the locale provider, and the agent's bridge,
cursor, presence, proposals and log.

Good to know before you start:

- Date, period, account, bank and company number fields are in the accounting
  layer. For a date in another industry, wrap the field you already have with
  `useBookiField({ kind: "date", ... })` from the base, or `kind: "period"` for a start and an end
  ([own-controls.md](own-controls.md#the-lower-threshold-usebookifield)).
- `EvidenceList` is in the auditing layer.
- The base of `@booki-aui/vue`, `svelte`, `solid` and `web` has the controls and
  the agent's bridge. Buttons, dialogs, fields and the locale provider are
  React's. `personOnlyFor` is in `@booki-aui/primitives/person-only`.
- `@booki-aui/angular` has no layer entries yet, and its root has every control.
  Import each control from its own entry there.

## Declare what your app allows

A policy is one list of what people may do, which of it only a person may do,
which two things one person may not both do, and the roles to start from:

```ts
// booking-policy.ts
import { basePolicy, combinePolicies, definePolicy } from "@booki-aui/core"

const booking = definePolicy({
  domain: "booking",
  permissions: {
    "slot.hold": { description: "Hold a time for ten minutes." },
    "booking.confirm": { personOnly: true, confirm: "Confirming a booking needs a person" },
    "booking.refund": { personOnly: true, confirm: "Refunding a booking needs a person" },
  },
  duties: [
    {
      first: "booking.confirm",
      second: "booking.refund",
      reason: "Whoever confirmed a booking cannot also refund it.",
    },
  ],
  roles: [
    { id: "reception", name: "Reception", permissions: ["slot.hold", "booking.confirm"] },
    { id: "assistant", name: "Booking assistant", permissions: ["slot.hold"] },
    { id: "manager", name: "Manager", permissions: ["booking.confirm", "booking.refund"] },
  ],
})

export const bookingPolicy = combinePolicies(basePolicy, booking)
```

- **`personOnly`** keeps a decision with people. The server guard refuses it to
  an agent even when the agent's role has the permission.
- **`confirm`** is the sentence the screen marks that decision with. Only a
  `personOnly` permission can have one.
- **`duties`** are checked against what has already been done to the same item.
- **A misspelt permission is refused** in a role or a duty, with the list of
  what is declared. In TypeScript it is a type error.
- **`basePolicy`** has the two permissions every industry shares:
  `approval.decide` and `evidence.remove`. Add `accountingPolicy`,
  `auditingPolicy` or `salesPolicy` from their own layers when the app does that
  work too.

A policy holds one language: the `confirm` sentences and the role names, which a
refusal from the guard names. For a screen in two languages, declare the policy
once per language with the same permissions. Give the guard and
`BookiAccessProvider` the one for the language in use, and the agent's bridge both,
joined with `combinePolicies`: it keeps every sentence.

`combinePolicies` takes the stricter answer when two policies declare the same
permission. A policy can make more decisions a person's, never fewer: Booki's own
person-only decisions, such as `payment.release`, stay a person's whatever a
policy says.

## Give your own locale

A country profile from Booki also carries accounting's fields: VAT codes, bank
account and payment reference formats, the chart of accounts. Outside accounting,
give the base alone: the country, language and currency, and any of the base
controls' words you want in your own wording.

```tsx
<BookiLocaleProvider
  defaultCountry="FI"
  profiles={{ FI: { country: "FI", locale: "fi-FI", currency: "EUR", copy: { approve: "Vahvista varaus" } } }}
>
  {children}
</BookiLocaleProvider>
```

`completeProfile` from `@booki-aui/core` fills in the rest from Booki's
profile for the same country, or from the US one. That includes the words you
leave out, which are then in English for a country Booki does not ship. The base
controls read only the base of a profile (`BookiBaseLocale`).

Booki's own words come in English and Norwegian. They are Norwegian for `NO` and
English for every other country, unless you choose a language. A company in Norway
with an English screen keeps its country and sets `language`:

```tsx
<BookiLocaleProvider country="NO" language="en">
```

`language` changes words: labels, help lines, refusals, `why()`, and the names of
months. Money, numbers, VAT and account formats stay the country's. Words of your
own in `copy` stay as you wrote them. `useBookiLocale().language` reads it, for your
own texts. A profile can hold it too: `{ country: "NO", locale: "nb-NO", currency:
"NOK", language: "en" }`.

The agent has a setting of its own, `createBookiAgent({ language })`, for the answers
it gets. It is English unless you say otherwise, whatever the screen's language.

## Mark the buttons on the screen

```tsx
// booking-actions.tsx
import { Button, personOnlyFor } from "@booki-aui/react"
import { bookingPolicy } from "./booking-policy"

export function BookingActions(props: { onHold: () => void; onConfirm: () => void }) {
  return (
    <>
      <Button variant="secondary" onClick={props.onHold}>
        Hold 14:00
      </Button>
      <Button data-agent-confirm={personOnlyFor(bookingPolicy, "booking.confirm")} onClick={props.onConfirm}>
        Confirm booking
      </Button>
    </>
  )
}
```

Use `data-agent-confirm` on a button of its own, as here. `data-person-only` is
for a decision button inside a component that has agent actions of its own, such
as release in a payment batch. On a plain button it does not stop the agent.

Give the same policy to the agent's bridge and the access provider, once, at the
root of the app:

```tsx
import { BookiAccessProvider, createBookiAgent } from "@booki-aui/react"

createBookiAgent({ policy: bookingPolicy, allow: () => true })

<BookiAccessProvider actor={person} policy={bookingPolicy}>
  {children}
</BookiAccessProvider>
```

`createBookiAgent({ policy })` registers the policy's sentences, and
`personOnlyFor` registers the one it returns, so a React app does not call
`registerPolicy`. Call it yourself, from `@booki-aui/primitives/person-only`, when
the agent's bridge is not made with `createBookiAgent`.

The agent can press "Hold 14:00". "Confirm booking" is refused with "Confirming a
booking needs a person", and `allow` is not asked.

The same press can come from a person or the agent, and the server must know
which. `Button` says who pressed it in the second argument of `onClick`: send the
write with the agent's own credential when `source` is `"agent"`, as the workshop
example does.

```tsx
<Button onClick={(event, { source }) => save(source === "agent" ? "agent" : "person")}>Hold 14:00</Button>
```

For a question before an irreversible step, `ConfirmDialog` is already a person's
to answer. Give it the policy's sentence:
`personOnly={personOnlyFor(bookingPolicy, "booking.refund")}`.

The provider takes the roles and duty rules from the policy. Pass `roles` or
`dutyRules` beside it to replace one of them. With neither a policy nor `roles`, it
uses Booki's standard roles, which are accounting's, auditing's and sales', and
warns in the console during development if the app has a policy of its own.

`useBookiAccess().why("booking.refund")` says why the person at the screen may not,
in the screen's language. A duty rule's reason is your own sentence, as you wrote it.

## Check it again on the server

The screen is not a security boundary. Run every write through the guard with the
same policy:

```ts
import { guard, toHttp, type ServerActor } from "@booki-aui/core/server"

function confirmBooking(actor: ServerActor, booking: { id: string; confirmedBy?: string }) {
  return toHttp(
    guard({ actor, policy: bookingPolicy }, "booking.confirm", () => ({ ...booking, confirmedBy: actor.id })),
  )
}
```

`actor` comes from your sign-in, never from the request. A receptionist gets 200.
An agent gets 403 and a sentence it can act on:

```json
{
  "ok": false,
  "code": "server.person-only",
  "message": "An agent may not do \"booking.confirm\": it is a person's decision. Ask someone with one of these roles: Reception, Manager."
}
```

To refuse with a rule of your own, throw `RuleRefusal` from
`@booki-aui/core/server` inside the guard: the answer is 422 with your sentence. Any
other error is thrown on, so a database message never reaches the caller.

For the duty rules, pass what has been done to the item as `deeds`. A manager who
confirmed the booking is then refused the refund with your own sentence:

```ts
guard(
  { actor, policy: bookingPolicy, deeds: [{ actorId: "ola", permission: "booking.confirm" }] },
  "booking.refund",
  () => refund(booking),
)
```

Without `policy`, the guard uses Booki's standard roles and duty rules, as before.

## A control Booki does not have

A calendar, a seat map or a stock picker: give it a primitive with its own state
and named actions, as in [own-controls.md](own-controls.md). `definePrimitive`,
`createChange`, `createParts` and `useBookiField` are all in
`@booki-aui/react`.
