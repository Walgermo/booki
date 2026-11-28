import { createMessages } from "./message-render.js";

/** The "agent-token." sentences, on their own: a module that needs only these loads only these. */
export const AGENT_TOKEN_EN = {
  "agent-token.secret-short": "An agent token secret is at least 32 characters.",
  "agent-token.ttl": "ttlSeconds is a whole number from 1 to 86400, not {value}.",
  "agent-token.grant": "An agent token needs agentId and onBehalfOf.",
} as const;

export const agentTokenMessages = /* @__PURE__ */ createMessages(AGENT_TOKEN_EN);
