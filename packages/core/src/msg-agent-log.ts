import { createMessages } from "./message-render.js";

/** The "agent-log." sentences, on their own: a module that needs only these loads only these. */
export const AGENT_LOG_EN = {
  "agent-log.heading": "Agent calls",
  "agent-log.empty": "No agent calls yet. Each call the agent makes and its answer will be listed here.",
  "agent-log.refused-count": "{count} refused",
  "agent-log.running": "running",
} as const;

export const agentLogMessages = /* @__PURE__ */ createMessages(AGENT_LOG_EN);
