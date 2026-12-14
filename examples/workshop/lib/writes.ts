/**
 * Writes on their way to the server. The page shows a change once the server
 * has answered, so the agent waits for these before its next step.
 */
const inFlight = new Set<Promise<unknown>>();
let refusals: string[] = [];

/** Keeps track of one write. `byAgent`: its refusal is kept for the agent to read. */
export function track<T extends { ok: boolean; message?: string }>(write: Promise<T>, byAgent: boolean): Promise<T> {
  inFlight.add(write);
  void write
    .then(
      (answer) => {
        if (byAgent && !answer.ok) refusals.push(answer.message ?? "Refused.");
      },
      () => {
        if (byAgent) refusals.push("The server did not answer.");
      },
    )
    .finally(() => inFlight.delete(write));
  return write;
}

/** Waits until every write has its answer and React has drawn it, then hands over the agent's refusals. */
export async function settled(): Promise<string[]> {
  while (inFlight.size > 0) await Promise.allSettled(inFlight);
  await new Promise((resolve) => setTimeout(resolve, 0));
  const taken = refusals;
  refusals = [];
  return taken;
}
