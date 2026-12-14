import {
  RuleRefusal,
  actorRecord,
  guard,
  type GuardContext,
  type Refusal,
  type ServerActor,
  type Verdict,
} from "@booki-aui/core/server";
import type { Lang } from "./copy";
import { OPERATIONS, operationName, seedOrders, type Extra, type WorkOrder } from "./data";
import { personOf } from "./people";
import { POLICY } from "./policy";

/**
 * The workshop's records and the only place a change becomes true. Each write
 * goes through Booki's guard with the workshop's own policy: who may do it,
 * what only a person may do, then the workshop's rule. Who did it comes from
 * the credential, never from the body. A refusal changes nothing and is logged.
 *
 * Kept in memory for the example. Your app keeps this in its database.
 */
export type AuditRow = {
  id: string;
  at: string;
  actor: string;
  onBehalfOf?: string;
  action: string;
  target: string;
  detail?: string;
};

export type Workshop = { orders: WorkOrder[]; audit: AuditRow[] };

export type Write =
  | { action: "draft"; orderId: string; operation: string; priceMinor: number; reason: string }
  /** `priceMinor` is the price the person saw: the customer agreed to that one. */
  | { action: "approve"; orderId: string; extraId: string; priceMinor: number }
  | { action: "cancel"; orderId: string }
  | { action: "agent-step"; step: string; target: string; detail?: string };

export type Answer = { ok: true; workshop: Workshop } | (Refusal & { workshop: Workshop });

export const seedWorkshop = (): Workshop => ({ orders: seedOrders(), audit: [] });

/** The rows the page's bridge writes about the agent's steps. Any other name is kept as a refusal. */
const AGENT_STEPS = new Set(["agent.refused", "agent.person-only", "agent.cancelled", "agent.failed"]);

const RULES = {
  en: {
    noOrder: (id: string) => `There is no work order ${id}.`,
    cancelled: (id: string) => `${id} is cancelled and cannot change.`,
    noJob: (id: string) => `"${id}" is not in the price list. Use one of: ${OPERATIONS.map((o) => o.id).join(", ")}.`,
    twice: (name: string) => `${name} is already on the work order.`,
    price: "The price must be whole øre above zero: 249000 is 2,490 kroner.",
    reason: "Write why the work is needed, in at most 200 characters: the customer will ask.",
    noExtra: (id: string) => `There is no extra work ${id} on this work order.`,
    approved: (name: string) => `${name} is already approved.`,
    changed: (name: string) =>
      `The price of ${name} is not the one on your screen. Ask the customer about the new one.`,
    unknown: "Unknown action. Use draft, approve or cancel.",
    agentOnly: "Only the agent writes rows about its own steps.",
  },
  nb: {
    noOrder: (id: string) => `Det finnes ingen arbeidsordre ${id}.`,
    cancelled: (id: string) => `${id} er avbestilt og kan ikke endres.`,
    noJob: (id: string) => `«${id}» er ikke i prislisten. Bruk en av: ${OPERATIONS.map((o) => o.id).join(", ")}.`,
    twice: (name: string) => `${name} står allerede på arbeidsordren.`,
    price: "Prisen må være hele øre over null: 249000 er 2 490 kroner.",
    reason: "Skriv hvorfor arbeidet trengs, med høyst 200 tegn: kunden kommer til å spørre.",
    noExtra: (id: string) => `Det finnes ikke noe tilleggsarbeid ${id} på denne arbeidsordren.`,
    approved: (name: string) => `${name} er allerede godkjent.`,
    changed: (name: string) => `Prisen på ${name} er ikke den du ser på skjermen. Spør kunden om den nye.`,
    unknown: "Ukjent handling. Bruk draft, approve eller cancel.",
    agentOnly: "Bare agenten skriver rader om sine egne steg.",
  },
} satisfies Record<Lang, unknown>;

function log(workshop: Workshop, actor: ServerActor | undefined, action: string, target: string, detail?: string) {
  const who = actor && actorRecord(actor);
  workshop.audit.unshift({
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    actor: who?.actor ?? "unknown",
    ...(who?.onBehalfOf ? { onBehalfOf: who.onBehalfOf } : {}),
    action,
    target,
    ...(detail ? { detail } : {}),
  });
}

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Applies one write for one actor, and answers in their language. */
export function apply(workshop: Workshop, actor: ServerActor | undefined, write: Write, lang: Lang = "en"): Answer {
  const say = RULES[lang];
  const context: GuardContext = { actor, policy: POLICY[lang], personOf, locale: lang };

  if (write.action === "agent-step") {
    if (actor?.kind !== "agent") {
      return { ok: false, status: 403, code: "workshop.agent-step", message: say.agentOnly, workshop };
    }
    const step = AGENT_STEPS.has(write.step) ? write.step : "agent.refused";
    log(workshop, actor, step, text(write.target, 120), text(write.detail, 200));
    return { ok: true, workshop };
  }

  const openOrder = (): WorkOrder => {
    const order = workshop.orders.find((item) => item.id === write.orderId);
    if (!order) throw new RuleRefusal(say.noOrder(text(write.orderId, 40)));
    if (order.status === "cancelled") throw new RuleRefusal(say.cancelled(order.id));
    return order;
  };

  let verdict: Verdict<{ order: WorkOrder; detail?: string }>;
  if (write.action === "draft") {
    verdict = guard(context, "extra.draft", () => {
      const order = openOrder();
      const operation = OPERATIONS.find((item) => item.id === write.operation);
      if (!operation) throw new RuleRefusal(say.noJob(text(write.operation, 40)));
      const name = operation.name[lang];
      if (order.extras.some((extra) => extra.operation === operation.id)) throw new RuleRefusal(say.twice(name));
      if (!Number.isSafeInteger(write.priceMinor) || write.priceMinor <= 0) throw new RuleRefusal(say.price);
      const reason = text(write.reason, 201);
      if (!reason || reason.length > 200) throw new RuleRefusal(say.reason);
      const extra: Extra = {
        id: `${order.id}-${order.extras.length + 1}`,
        operation: operation.id,
        priceMinor: write.priceMinor,
        reason,
        draftedBy: actorRecord(actor!).actor,
        status: "draft",
      };
      return { order: { ...order, extras: [...order.extras, extra] }, detail: name };
    });
  } else if (write.action === "approve") {
    verdict = guard(context, "extra.approve", () => {
      const order = openOrder();
      const extra = order.extras.find((item) => item.id === write.extraId);
      if (!extra) throw new RuleRefusal(say.noExtra(text(write.extraId, 40)));
      const name = operationName(extra.operation, lang);
      if (extra.status === "approved") throw new RuleRefusal(say.approved(name));
      if (extra.priceMinor !== write.priceMinor) throw new RuleRefusal(say.changed(name));
      const approved: Extra = { ...extra, status: "approved", approvedBy: actor!.id };
      return {
        order: { ...order, extras: order.extras.map((item) => (item.id === extra.id ? approved : item)) },
        detail: name,
      };
    });
  } else if (write.action === "cancel") {
    verdict = guard(context, "booking.cancel", () => ({ order: { ...openOrder(), status: "cancelled" as const } }));
  } else {
    return { ok: false, status: 422, code: "workshop.unknown-action", message: say.unknown, workshop };
  }

  const target = text(write.orderId, 40);
  if (!verdict.ok) {
    log(workshop, actor, "refused", target, verdict.message);
    return { ...verdict, workshop };
  }
  const { order, detail } = verdict.value;
  workshop.orders = workshop.orders.map((item) => (item.id === order.id ? order : item));
  const action = { draft: "extra.draft", approve: "extra.approve", cancel: "booking.cancel" }[write.action];
  log(workshop, actor, action, target, detail);
  return { ok: true, workshop };
}
