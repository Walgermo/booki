"use client";

import {
  AgentCursor,
  AgentPresence,
  AuditTrail,
  BookiAccessProvider,
  BookiLocaleProvider,
  Card,
  ConfirmDialog,
  DataTable,
  personOnlyFor,
  useBookiAccess,
  type DataTableColumn,
} from "@booki-aui/react";
import { useCallback, useEffect, useState } from "react";
import { cursor, listenToDecisions, pageAgent } from "@/lib/agent";
import { COPY, type Lang } from "@/lib/copy";
import { OPERATIONS, operationName, totalMinor, type WorkOrder } from "@/lib/data";
import { COUNTRY, PROFILES } from "@/lib/locale";
import { PEOPLE, nameOf, personOf, type PersonId } from "@/lib/people";
import { POLICY } from "@/lib/policy";
import type { Answer, Workshop, Write } from "@/lib/workshop";
import { track } from "@/lib/writes";
import { AgentPanel } from "./agent-panel";
import { ExtraWork } from "./extra-work";

type OrderRow = { id: string; time: string; customer: string; car: string; job: string; total: number; status: string };
type FindingRow = { code: string; name: string; found: string; price: number };

/**
 * A car repair workshop on one page, from Booki's base alone. Each write goes
 * to the server as whoever made it, a person or the agent, and the page shows
 * what the server kept.
 */
export function WorkshopApp({ initial }: { initial: Workshop }) {
  const [workshop, setWorkshop] = useState(initial);
  const [lang, setLang] = useState<Lang>("en");
  const [me, setMe] = useState<PersonId>("kari");
  const [orderId, setOrderId] = useState(initial.orders[0]!.id);
  const [refusal, setRefusal] = useState<string | null>(null);
  // While the agent works, the person, the order and the language stay: its steps belong to the ones it started with.
  const [busy, setBusy] = useState(false);
  const copy = COPY[lang];
  const policy = POLICY[lang];
  const order = workshop.orders.find((item) => item.id === orderId)!;

  const send = useCallback(
    (write: Write, source?: string): Promise<Answer> => {
      const byAgent = source === "agent";
      return track(
        (async () => {
          const response = await fetch("/api/workshop", {
            method: "POST",
            headers: {
              "content-type": "application/json",
              "accept-language": lang,
              authorization: `Bearer ${byAgent ? "agent" : "person"}:${me}`,
            },
            body: JSON.stringify(write),
          });
          const answer = (await response.json()) as Answer;
          setWorkshop(answer.workshop);
          if (write.action !== "agent-step") setRefusal(answer.ok ? null : answer.message);
          return answer;
        })(),
        byAgent,
      );
    },
    [lang, me],
  );

  useEffect(
    () =>
      listenToDecisions(
        (row) => void send({ action: "agent-step", step: row.action, target: row.target, detail: row.detail }, "agent"),
      ),
    [send],
  );

  // The page's language follows the switch, for screen readers and hyphenation.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <BookiLocaleProvider country={COUNTRY[lang]} profiles={PROFILES}>
      <BookiAccessProvider actor={personOf(me)} roles={policy.roles} dutyRules={policy.dutyRules}>
        <AgentCursor cursor={cursor} label="Agent" />
        <AgentPresence agent={pageAgent(lang)} />
        <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <main className="grid min-w-0 content-start gap-6">
            <header className="grid gap-3">
              <h1 className="text-2xl font-semibold">{copy.title}</h1>
              <p className="max-w-prose text-[color:var(--bk-muted-fg)]">{copy.intro}</p>
              <div className="flex flex-wrap gap-6">
                <Choice
                  legend={copy.signedIn}
                  disabled={busy}
                  value={me}
                  options={PEOPLE.map((person) => ({
                    value: person.id,
                    label: `${person.name} · ${policy.roles.find((role) => role.id === person.roles[0])!.name}`,
                  }))}
                  onChange={setMe}
                />
                <Choice
                  legend={copy.language}
                  disabled={busy}
                  value={lang}
                  options={[
                    { value: "en", label: "English" },
                    { value: "nb", label: "Norsk" },
                  ]}
                  onChange={(next) => {
                    setRefusal(null);
                    setLang(next);
                  }}
                />
              </div>
              {refusal ? (
                <p role="alert" className="rounded-md border border-[color:var(--bk-danger)] p-3 text-sm">
                  {copy.refused}: {refusal}
                </p>
              ) : null}
            </header>

            <Orders orders={workshop.orders} lang={lang} />

            <label className="grid max-w-sm gap-1" htmlFor="open-order" data-booki="">
              {copy.open}
              <select
                id="open-order"
                value={order.id}
                disabled={busy}
                onChange={(event) => {
                  setRefusal(null);
                  setOrderId(event.target.value);
                }}
              >
                {workshop.orders.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.id} · {item.customer} · {item.car}
                  </option>
                ))}
              </select>
            </label>

            <Card
              title={`${order.id} · ${order.customer}`}
              description={`${order.car}. ${order.job[lang]}.`}
              headingLevel={2}
              actions={
                order.status === "booked" ? (
                  <CancelBooking
                    order={order}
                    lang={lang}
                    onCancel={async () => {
                      const answer = await send({ action: "cancel", orderId: order.id });
                      // Shown in the dialog, which stays open.
                      if (!answer.ok) throw new Error(answer.message);
                    }}
                  />
                ) : (
                  <strong>{copy.cancelled}</strong>
                )
              }
            >
              <div className="grid gap-6">
                <Findings key={order.id} order={order} lang={lang} />
                <section aria-labelledby="extra" className="grid gap-3">
                  <h3 id="extra" className="text-lg font-semibold">
                    {copy.extra}
                  </h3>
                  <ExtraWork
                    order={order}
                    lang={lang}
                    onApprove={(extra) =>
                      send({
                        action: "approve",
                        orderId: order.id,
                        extraId: extra.id,
                        priceMinor: extra.priceMinor,
                      })
                    }
                    onDraft={async (draft, source) =>
                      (await send({ action: "draft", orderId: order.id, ...draft }, source)).ok
                    }
                  />
                </section>
              </div>
            </Card>

            <section aria-labelledby="audit" className="grid gap-2">
              <h2 id="audit" className="text-lg font-semibold">
                {copy.audit}
              </h2>
              <AuditTrail
                events={workshop.audit.map(({ onBehalfOf, ...row }) => ({
                  ...row,
                  actor: onBehalfOf ? `${nameOf(row.actor)} ${copy.forWhom(nameOf(onBehalfOf))}` : nameOf(row.actor),
                }))}
                emptyLabel={copy.noAudit}
              />
            </section>
          </main>
          <aside className="min-w-0">
            <AgentPanel
              key={`${lang}:${order.id}:${me}`}
              me={me}
              order={order}
              lang={lang}
              running={busy}
              onRunning={setBusy}
            />
          </aside>
        </div>
      </BookiAccessProvider>
    </BookiLocaleProvider>
  );
}

function Choice<T extends string>({
  legend,
  value,
  options,
  disabled,
  onChange,
}: {
  legend: string;
  value: T;
  options: { value: T; label: string }[];
  disabled: boolean;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset data-booki="" className="flex flex-wrap gap-2">
      <legend className="mb-1 text-sm text-[color:var(--bk-muted-fg)]">{legend}</legend>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          data-variant={option.value === value ? undefined : "secondary"}
          aria-pressed={option.value === value}
          disabled={disabled}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </fieldset>
  );
}

function Orders({ orders, lang }: { orders: WorkOrder[]; lang: Lang }) {
  const copy = COPY[lang];
  const columns: DataTableColumn<OrderRow>[] = [
    { id: "time", header: copy.time, value: (row) => row.time },
    { id: "id", header: copy.order, value: (row) => row.id },
    { id: "customer", header: copy.customer, value: (row) => row.customer },
    { id: "car", header: copy.car, value: (row) => row.car },
    { id: "job", header: copy.job, value: (row) => row.job },
    { id: "status", header: copy.status, value: (row) => row.status },
    { id: "total", header: copy.total, kind: "money", value: (row) => row.total, total: false },
  ];
  return (
    <DataTable
      aria-label={copy.today}
      columns={columns}
      rows={orders.map((order) => ({
        id: order.id,
        time: order.time,
        customer: order.customer,
        car: order.car,
        job: order.job[lang],
        status: copy[order.status],
        total: totalMinor(order),
      }))}
      noExport
      noSearch
    />
  );
}

/** What the mechanic found, with the list price of the job that fixes it: the agent reads it here. */
function Findings({ order, lang }: { order: WorkOrder; lang: Lang }) {
  const copy = COPY[lang];
  const columns: DataTableColumn<FindingRow>[] = [
    { id: "name", header: copy.job, value: (row) => row.name },
    { id: "found", header: copy.found, value: (row) => row.found },
    { id: "code", header: copy.code, value: (row) => row.code },
    { id: "price", header: copy.listPrice, kind: "money", value: (row) => row.price, total: false },
  ];
  return (
    <DataTable
      aria-label={copy.findings}
      rowKey="code"
      columns={columns}
      rows={order.findings.map((finding) => ({
        code: finding.operation,
        name: operationName(finding.operation, lang),
        found: finding.note[lang],
        price: OPERATIONS.find((item) => item.id === finding.operation)!.priceMinor,
      }))}
      empty={copy.noFindings}
      noExport
      noSearch
    />
  );
}

/**
 * Cancelling has a question of its own. Anyone may open it; agreeing is a
 * person's, marked with the policy's sentence like the button for approving.
 */
function CancelBooking({ order, lang, onCancel }: { order: WorkOrder; lang: Lang; onCancel: () => Promise<void> }) {
  const copy = COPY[lang];
  if (!useBookiAccess()?.can("booking.cancel")) return null;
  return (
    // The dialog's trigger is a plain button: `data-booki` around it gives it Booki's look.
    <span data-booki="">
      <ConfirmDialog
        title={copy.cancelQuestion(order.id, order.customer)}
        description={copy.cancelNote}
        tone="danger"
        trigger={copy.cancel}
        confirmLabel={copy.cancel}
        cancelLabel={copy.keep}
        personOnly={personOnlyFor(POLICY[lang], "booking.cancel")}
        onConfirm={onCancel}
      />
    </span>
  );
}
