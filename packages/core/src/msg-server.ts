import { createMessages } from "./message-render.js";

/** The "server." sentences, on their own: a module that needs only these loads only these. */
export const SERVER_EN = {
  "server.reason-required": "Give a reason of at least {min} characters: it is kept with the decision.",
  "server.unknown-kind": 'The actor\'s kind "{kind}" is neither a person nor an agent, so nothing is allowed.',
  "server.delegation":
    '"{agent}" acts for "{person}", who may not do "{permission}". It takes one of these roles: {roles}.',
  "server.delegation-entity": '"{agent}" acts for "{person}", who does not work in entity "{entity}".',
  "server.delegation-unknown": '"{agent}" acts for "{person}", who is not a known person, so nothing is allowed.',
  "server.person-only":
    'An agent may not do "{permission}": it is a person\'s decision. Ask someone with one of these roles: {roles}.',
} as const;

export const serverMessages = /* @__PURE__ */ createMessages(SERVER_EN);
