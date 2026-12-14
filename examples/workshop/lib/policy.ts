import { basePolicy, combinePolicies, definePolicy } from "@booki-aui/core";
import type { Lang } from "./copy";

/**
 * What the workshop allows, declared once: the screen, the agent's bridge and
 * the server's guard all read it. Booki knows nothing about cars; these
 * permissions, roles and sentences are the workshop's own.
 *
 * A policy holds sentences people read (the `confirm` marks and the roles'
 * names), so there is one per language. The permissions are the same in both.
 */
const WORDS = {
  en: {
    approve: "Approving extra work for the customer needs a person",
    cancel: "Cancelling a customer's booking needs a person",
    mechanic: "Mechanic",
    advisor: "Service advisor",
    assistant: "Workshop assistant",
  },
  nb: {
    approve: "Å godkjenne tilleggsarbeid for kunden krever en person",
    cancel: "Å avbestille kundens time krever en person",
    mechanic: "Mekaniker",
    advisor: "Kundemottaker",
    assistant: "Verkstedassistent",
  },
};

const workshop = (lang: Lang) =>
  definePolicy({
    domain: "workshop",
    permissions: {
      "extra.draft": { description: "Propose extra work on a work order, with a price." },
      "extra.approve": {
        personOnly: true,
        confirm: WORDS[lang].approve,
        description: "Record that the customer agreed to the extra work and its price.",
      },
      "booking.cancel": {
        personOnly: true,
        confirm: WORDS[lang].cancel,
        description: "Cancel a customer's booking.",
      },
    },
    roles: [
      { id: "mechanic", name: WORDS[lang].mechanic, permissions: ["extra.draft"] },
      {
        id: "advisor",
        name: WORDS[lang].advisor,
        permissions: ["extra.draft", "extra.approve", "booking.cancel"],
      },
      { id: "assistant", name: WORDS[lang].assistant, permissions: ["extra.draft"] },
    ],
  });

export const POLICY = {
  en: combinePolicies(basePolicy, workshop("en")),
  nb: combinePolicies(basePolicy, workshop("nb")),
};
