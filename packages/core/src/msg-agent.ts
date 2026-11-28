import { createMessages } from "./message-render.js";

/** The "agent." sentences, on their own: a module that needs only these loads only these. */
export const AGENT_EN = {
  "agent.needs-person": 'Needs a person: "{confirm}". Ask them to do it themselves.',
  "agent.person-only": "This is a person's decision and an agent may not make it, whatever the app allows: {confirm}.",
} as const;

export const agentMessages = /* @__PURE__ */ createMessages(AGENT_EN);
