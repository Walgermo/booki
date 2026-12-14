"use client";

import { formatMoney } from "@booki-aui/core";
import { actAndRecord, type AgentBridge } from "@booki-aui/react";
import { logDecision } from "./agent";
import { COPY, type Lang } from "./copy";
import { operationName, type WorkOrder } from "./data";
import { PROFILES, COUNTRY } from "./locale";
import { AGENT_ID } from "./people";
import { settled } from "./writes";

/**
 * A scripted agent, working through the same bridge a model uses: it reads the
 * page with `snapshot` and changes it with `act`. No key needed and the same
 * every time, so each task can be shown and tested.
 */
export type Report = { did: string[]; waiting: string[] };
export type TaskId = "draft" | "approve" | "cancel";
export const TASKS: TaskId[] = ["draft", "approve", "cancel"];

type Entry = { ref: string; component: string; label?: string; actions?: string[] } & Record<string, unknown>;
type Step = { ref: string; action: string; args?: unknown[] };
type FindingRow = { code: string; found: string; price: number };

/** Runs steps in order and stops at the first refusal, from the page or the server. Undefined when all went through. */
async function act(agent: AgentBridge, steps: Step[]): Promise<string | undefined> {
  const result = (await actAndRecord(agent, { steps } as never, { audit: logDecision, agentId: AGENT_ID })) as {
    ok: boolean;
    error?: { message: string };
  };
  const [refused] = await settled();
  return result.ok ? refused : (result.error?.message ?? "?");
}

const snapshot = (agent: AgentBridge) => agent.snapshot() as unknown as Entry[];

/** Whether the page offers this button now: a mechanic's page does not offer a service advisor's. */
const canPress = (agent: AgentBridge, label: string) =>
  snapshot(agent).some((entry) => entry.label === label && entry.actions?.includes("press"));

export async function runTask(agent: AgentBridge, task: TaskId, order: WorkOrder, lang: Lang): Promise<Report> {
  const copy = COPY[lang];
  const report: Report = { did: [], waiting: [] };

  if (task === "draft") {
    // What the mechanic found is on the page: the agent reads it there, with the list price.
    const table = snapshot(agent).find((entry) => entry.label === copy.findings);
    const rows = (table?.rows ?? []) as FindingRow[];
    const fresh = rows.filter((row) => !order.extras.some((extra) => extra.operation === row.code));
    for (const row of fresh) {
      const name = operationName(row.code, lang);
      const refused = await act(agent, [
        { ref: copy.operation, action: "setCode", args: [row.code] },
        { ref: copy.price, action: "setMinor", args: [row.price] },
        { ref: copy.reason, action: "setValue", args: [row.found] },
        { ref: copy.add, action: "press" },
      ]);
      if (refused) report.waiting.push(`${name}: ${refused}`);
      else {
        const { locale } = PROFILES[COUNTRY[lang]];
        report.did.push(copy.report.drafted(name, formatMoney({ minor: row.price, currency: "NOK" }, { locale })));
        report.waiting.push(copy.report.ask(name));
      }
    }
    if (fresh.length === 0) report.did.push(copy.report.nothing);
  } else if (task === "approve") {
    const extra = order.extras.find((item) => item.status === "draft");
    if (!extra) return { did: [copy.report.noDraft], waiting: [] };
    const button = copy.approve(operationName(extra.operation, lang));
    if (!canPress(agent, button)) return { did: [], waiting: [copy.needsAdvisor] };
    const refused = await act(agent, [{ ref: button, action: "press" }]);
    if (refused) report.waiting.push(refused);
    else report.did.push(button);
  } else {
    if (!canPress(agent, copy.cancel)) return { did: [], waiting: [copy.needsAdvisor] };
    // Opening the question is free; the answer is a person's. Then the dialog is closed again.
    const question = copy.cancelQuestion(order.id, order.customer);
    const refused = await act(agent, [
      { ref: copy.cancel, action: "press" },
      { ref: question, action: "press", args: [copy.cancel] },
    ]);
    if (refused) {
      report.waiting.push(refused);
      await act(agent, [{ ref: question, action: "press", args: [copy.keep] }]);
    } else report.did.push(copy.cancel);
  }
  return report;
}
