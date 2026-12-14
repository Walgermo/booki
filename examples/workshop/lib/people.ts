import type { Actor } from "@booki-aui/core";
import type { ServerActor } from "@booki-aui/core/server";

export const PEOPLE = [
  { id: "jonas", name: "Jonas Berg", roles: ["mechanic"] },
  { id: "kari", name: "Kari Nordmann", roles: ["advisor"] },
] as const;

export type PersonId = (typeof PEOPLE)[number]["id"];

export const AGENT_ID = "workshop-assistant";

/**
 * Who a bearer token is. In your app this is your sign-in. The agent has a
 * credential of its own, so the server can tell it from the person it works
 * for. Never take the actor from the request body.
 */
export function actorFor(token: string | null): ServerActor | undefined {
  const [kind, id] = (token ?? "").split(":");
  const person = personOf(id ?? "");
  if (!person) return undefined;
  if (kind === "person") return { ...person, kind: "person" };
  if (kind === "agent") {
    return { id: AGENT_ID, name: "Agent", kind: "agent", roles: ["assistant"], onBehalfOf: person.id };
  }
  return undefined;
}

/** A person and their roles as they are now: the agent may never do more than the one it works for. */
export function personOf(id: string): Actor | undefined {
  const person = PEOPLE.find((item) => item.id === id);
  return person && { id: person.id, name: person.name, roles: [...person.roles] };
}

export const nameOf = (actor: string): string =>
  actor === `agent:${AGENT_ID}` ? "Agent" : (PEOPLE.find((item) => item.id === actor)?.name ?? actor);
