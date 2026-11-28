import { createMessages } from "./message-render.js";

/** The "funnel." sentences, on their own: a module that needs only these loads only these. */
export const FUNNEL_EN = {
  "funnel.issue.no-id": "A funnel step has no id and is left out.",
  "funnel.issue.twice": 'Funnel step "{id}" is given twice; the second is left out.',
  "funnel.issue.count":
    'Funnel step "{id}" has a count that is not a whole number 0 or above ({value}); it is left out.',
  "funnel.issue.rises":
    'Step "{id}" has more records than "{before}" before it. A funnel counts every record that reached a step, so it should never rise: check how the steps are counted.',
  "funnel.no-step": 'No funnel step "{id}". Steps: {ids}.',
} as const;

export const funnelMessages = /* @__PURE__ */ createMessages(FUNNEL_EN);
