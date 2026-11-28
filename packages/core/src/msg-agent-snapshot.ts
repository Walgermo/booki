import { createMessages } from "./message-render.js";

/** The "agent-snapshot." sentences, on their own: a module that needs only these loads only these. */
export const AGENT_SNAPSHOT_EN = {
  "agent-snapshot.heading": "What the agent reads",
  "agent-snapshot.empty":
    "Nothing here is in the agent's snapshot. It only displays, so an agent has nothing to read or call on it.",
  "agent-snapshot.no-actions": "no actions: it is read, not operated",
  "agent-snapshot.confirm": "Asks a person first: {confirm}",
} as const;

export const agentSnapshotMessages = /* @__PURE__ */ createMessages(AGENT_SNAPSHOT_EN);
