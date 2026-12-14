"use client";

import { combinePolicies } from "@booki-aui/core";
import { createAgentCursor, createBookiAgent, type AgentBridge, type AgentDecisionRow } from "@booki-aui/react";
import type { Lang } from "./copy";
import { AGENT_ID } from "./people";
import { POLICY } from "./policy";

/** The agent's visible pointer: it leads every step, so a person sees where the agent works. */
export const cursor = createAgentCursor();

/** The marks of both languages: a policy can name more decisions as a person's, never fewer. */
const policy = combinePolicies(POLICY.en, POLICY.nb);

type DecisionListener = (row: AgentDecisionRow) => void;
let onDecision: DecisionListener = () => {};
export const listenToDecisions = (listener: DecisionListener): (() => void) => {
  onDecision = listener;
  return () => {
    onDecision = () => {};
  };
};
/** A step refused in the page never reaches the server: it goes to the audit trail from here. */
export const logDecision = (row: AgentDecisionRow) => onDecision(row);

const bridges: Partial<Record<Lang, AgentBridge>> = {};

/**
 * The page's agent bridge. With the workshop's policy, approving extra work
 * and cancelling are refused before `allow` is asked, so `allow` may say yes
 * to everything else. Not a security boundary: the server's guard decides.
 *
 * A bridge answers in the language it was made with, so there is one for each.
 */
export function pageAgent(lang: Lang): AgentBridge {
  return (bridges[lang] ??= createBookiAgent({
    agentId: AGENT_ID,
    policy,
    allow: cursor.wrap(() => true),
    audit: logDecision,
    language: lang,
  }));
}
