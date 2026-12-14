"use client";

import { Card } from "@booki-aui/react";
import { useState } from "react";
import { pageAgent } from "@/lib/agent";
import { COPY, type Lang } from "@/lib/copy";
import type { WorkOrder } from "@/lib/data";
import { nameOf } from "@/lib/people";
import { TASKS, runTask, type Report, type TaskId } from "@/lib/tasks";

/** The agent's side of the page: its tasks, what it did, and where it stopped for a person. */
export function AgentPanel({
  me,
  order,
  lang,
  running,
  onRunning,
}: {
  me: string;
  order: WorkOrder;
  lang: Lang;
  running: boolean;
  onRunning: (running: boolean) => void;
}) {
  const copy = COPY[lang];
  const [report, setReport] = useState<Report | null>(null);

  const run = async (task: TaskId) => {
    onRunning(true);
    setReport(null);
    try {
      setReport(await runTask(pageAgent(lang), task, order, lang));
    } finally {
      onRunning(false);
    }
  };

  return (
    <Card title={copy.agent} description={copy.agentIntro(nameOf(me))} headingLevel={2}>
      <ul data-booki="" className="grid list-none gap-2 p-0">
        {TASKS.map((task) => (
          <li key={task} className="grid">
            {/* A plain button: the agent does not start its own tasks. */}
            <button
              type="button"
              data-variant="secondary"
              disabled={running || order.status === "cancelled"}
              onClick={() => void run(task)}
            >
              {copy.tasks[task]}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="mt-4 grid gap-3 text-sm">
        {running ? <p>{copy.working}</p> : null}
        {report ? (
          <>
            <Lines title={copy.did} lines={report.did} />
            <Lines title={copy.waiting} lines={report.waiting} />
          </>
        ) : null}
      </div>
    </Card>
  );
}

function Lines({ title, lines }: { title: string; lines: string[] }) {
  if (lines.length === 0) return null;
  return (
    <div>
      <h3 className="font-medium">{title}</h3>
      <ul className="list-disc pl-5">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
