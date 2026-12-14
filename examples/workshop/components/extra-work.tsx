"use client";

import {
  AmountField,
  Button,
  Field,
  MoneyAmount,
  personOnlyFor,
  useBookiAccess,
  useBookiField,
} from "@booki-aui/react";
import { useState } from "react";
import { COPY, type Lang } from "@/lib/copy";
import { OPERATIONS, operationName, type Extra, type WorkOrder } from "@/lib/data";
import { nameOf } from "@/lib/people";
import { POLICY } from "@/lib/policy";

export type Draft = { operation: string; priceMinor: number; reason: string };

/** The extra work on one work order: what is proposed, what the customer agreed to, and a form for more. */
export function ExtraWork({
  order,
  lang,
  onApprove,
  onDraft,
}: {
  order: WorkOrder;
  lang: Lang;
  onApprove: (extra: Extra) => Promise<unknown>;
  /** `source` is "agent" when the agent pressed the button. Resolves to whether the server took it. */
  onDraft: (draft: Draft, source?: string) => Promise<boolean>;
}) {
  const copy = COPY[lang];
  const mayApprove = useBookiAccess()?.can("extra.approve") ?? false;
  const open = order.status === "booked";
  return (
    <div className="grid gap-5">
      {order.extras.length === 0 ? <p className="text-[color:var(--bk-muted-fg)]">{copy.noExtra}</p> : null}
      <ul className="grid list-none gap-3 p-0">
        {order.extras.map((extra) => {
          const name = operationName(extra.operation, lang);
          return (
            <li key={extra.id} className="grid gap-2 border-t border-[color:var(--bk-border)] pt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong className="font-medium">{name}</strong>
                <MoneyAmount value={{ minor: extra.priceMinor, currency: "NOK" }} />
              </div>
              <p>{extra.reason}</p>
              <p className="text-sm text-[color:var(--bk-muted-fg)]">
                {copy.proposedBy(nameOf(extra.draftedBy))}.{" "}
                {extra.status === "approved" ? copy.approvedBy(nameOf(extra.approvedBy!)) : copy.draft}.
              </p>
              {extra.status === "draft" && open ? (
                <div className="flex flex-wrap items-center gap-3">
                  {/* A button of its own, so `data-agent-confirm`: the sentence comes from the workshop's policy. */}
                  <Button
                    size="sm"
                    disabled={!mayApprove}
                    data-agent-confirm={personOnlyFor(POLICY[lang], "extra.approve")}
                    onClick={() => onApprove(extra)}
                  >
                    {copy.approve(name)}
                  </Button>
                  {mayApprove ? null : <span className="text-sm">{copy.needsAdvisor}</span>}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {open ? <DraftForm key={order.id} lang={lang} onDraft={onDraft} /> : null}
    </div>
  );
}

const EMPTY = { operation: "", priceMinor: null as number | null, reason: "" };

function DraftForm({ lang, onDraft }: { lang: Lang; onDraft: (draft: Draft, source?: string) => Promise<boolean> }) {
  const copy = COPY[lang];
  const [draft, setDraft] = useState(EMPTY);
  const { operation, priceMinor, reason } = draft;
  const ready = operation !== "" && priceMinor !== null && reason.trim() !== "";
  return (
    <div
      role="group"
      aria-labelledby="propose"
      data-booki=""
      className="grid gap-3 border-t border-[color:var(--bk-border)] pt-4 sm:grid-cols-2"
    >
      <h3 id="propose" className="font-medium sm:col-span-2">
        {copy.propose}
      </h3>
      <OperationField
        lang={lang}
        value={operation}
        // The list price comes with the job; it can be changed after.
        onValueChange={(id) =>
          setDraft((was) => ({
            ...was,
            operation: id,
            priceMinor: OPERATIONS.find((item) => item.id === id)?.priceMinor ?? null,
          }))
        }
      />
      <div className="grid content-start gap-1">
        <label htmlFor="price">{copy.price}</label>
        <AmountField
          id="price"
          aria-label={copy.price}
          currency="NOK"
          allowEmpty
          value={priceMinor}
          onValueChange={(minor) => setDraft((was) => ({ ...was, priceMinor: minor }))}
        />
      </div>
      <Field label={copy.reason} className="sm:col-span-2">
        <input
          value={reason}
          maxLength={200}
          onChange={(event) => {
            const { value } = event.target;
            setDraft((was) => ({ ...was, reason: value }));
          }}
        />
      </Field>
      <div>
        <Button
          variant="secondary"
          disabled={!ready}
          // Who pressed decides whose credential the write is sent with.
          onClick={async (_event, { source }) => {
            if (priceMinor !== null && (await onDraft({ operation, priceMinor, reason }, source))) setDraft(EMPTY);
          }}
        >
          {copy.add}
        </Button>
      </div>
    </div>
  );
}

/** The workshop's own select, with Booki's agent action and rules: only a job from the price list. */
function OperationField({
  lang,
  value,
  onValueChange,
}: {
  lang: Lang;
  value: string;
  onValueChange: (id: string) => void;
}) {
  const copy = COPY[lang];
  return useBookiField(
    {
      kind: "code",
      value,
      allowEmpty: true,
      options: OPERATIONS.map((item) => ({ value: item.id, label: item.name[lang] })),
      label: copy.operation,
      group: false,
      onValueChange,
    },
    ({ value: current, change, refusal }) => (
      <span className="grid gap-1">
        <label htmlFor="operation">{copy.operation}</label>
        <select id="operation" value={current} onChange={(event) => change(event.target.value, event.nativeEvent)}>
          <option value="">{copy.choose}</option>
          {OPERATIONS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name[lang]}
            </option>
          ))}
        </select>
        {refusal ? <span role="alert">{refusal}</span> : null}
      </span>
    ),
  );
}
