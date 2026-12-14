import type { Policy } from "@booki-aui/core/policy";
import { permissionsMessages } from "@booki-aui/core/msg/permissions";

/**
 * The sentences Booki puts in `data-agent-confirm` on a person's decisions:
 * approving, signing, confirming, sending, agreeing. `data-agent-confirm` on
 * its own asks the app's `allow`, which may say yes under company policy;
 * these must never pass, whatever `allow` says. `createBookiAgent` refuses any
 * step whose confirm sentence is registered here.
 */
const sentences = new Set<string>();

/**
 * Register a person-only sentence and return it, for use as the attribute's value:
 * `data-agent-confirm` on a part the agent's own actions never reach (a keyed
 * row's button), or `data-person-only` on a component's own button, like
 * release or sign off. `data-agent-confirm` on a component's own button would
 * mark every agent action of the component; `data-person-only` only names the
 * decision when an agent presses that button.
 */
export function personOnly(sentence: string): string {
  // The bridge reads a confirm sentence trimmed and cut at 200 characters: register it as it will arrive.
  sentences.add(sentence.trim().slice(0, 200));
  return sentence;
}

/** Whether a step's confirm sentence marks a person's decision. */
export function isPersonOnly(sentence: unknown): boolean {
  if (typeof sentence !== "string") return false;
  // A step that touches parts under several confirm marks gets them joined with "; ".
  // Look for each sentence whole between those joins, rather than splitting: a
  // registered sentence may hold "; " itself, and its halves match nothing.
  if (sentences.has(sentence)) return true;
  const joined = `; ${sentence}; `;
  for (const known of sentences) if (joined.includes(`; ${known}; `)) return true;
  return false;
}

/**
 * Register every `confirm` sentence of a policy (`definePolicy` in
 * @booki-aui/core), so the screen and the server read one list: the server
 * guard refuses the permission to an agent, and the agent's bridge refuses the
 * step that carries the sentence. `createBookiAgent({ policy })` calls this.
 */
export function registerPolicy(policy: Pick<Policy, "confirms">): void {
  for (const sentence of policy.confirms) personOnly(sentence);
}

/**
 * The registered sentence of one of a policy's person-only permissions. A
 * button of its own takes it as
 * `data-agent-confirm={personOnlyFor(booking, "booking.confirm")}`. Use
 * `data-person-only` only for a decision button inside a component with agent
 * actions of its own: on a plain button it does not stop the agent's press.
 * A permission without a sentence is refused, so a button cannot go unmarked in silence.
 */
export function personOnlyFor<P extends string>(
  policy: Pick<Policy<P>, "permissions">,
  permission: NoInfer<P>,
): string {
  // Own entries only: a permission named like an Object method is not inherited.
  const spec = Object.hasOwn(policy.permissions, permission) ? policy.permissions[permission] : undefined;
  if (!spec?.personOnly || !spec.confirm?.trim())
    throw permissionsMessages.error("permissions.no-confirm", { permission });
  return personOnly(spec.confirm);
}
