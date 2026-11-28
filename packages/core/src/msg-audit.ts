import { createMessages } from "./message-render.js";

/** The "audit." sentences, on their own: a module that needs only these loads only these. */
export const AUDIT_EN = {
  "audit.what.benchmark": "The materiality benchmark (minor units)",
  "audit.what.overall": "Overall materiality (basis points of the benchmark)",
  "audit.what.performance": "Performance materiality (basis points of overall)",
  "audit.what.trivial": "The clearly-trivial threshold (basis points of overall)",
  "audit.what.population-amount": 'Population item "{id}": the amount (minor units)',
  "audit.what.sample-size": "The sample size",
  "audit.what.tolerable": "Tolerable misstatement (minor units)",
  "audit.what.misstatement": 'Item "{id}": the misstatement (minor units)',
  "audit.whole": "{what} is a whole number, got {value}.",
  "audit.whole-min": "{what} is a whole number of at least {min}, got {value}.",
  "audit.overall-too-high":
    "Overall materiality cannot be more than 10000 basis points (100%) of the benchmark, got {value}.",
  "audit.performance-too-high":
    "Performance materiality cannot be more than 10000 basis points (100%) of overall materiality, got {value}.",
  "audit.trivial-too-high":
    "The clearly-trivial threshold ({trivial} basis points of overall) cannot be above performance materiality ({performance} basis points of overall).",
  "audit.population-shape": "A population is a list of items with `id` and `amountMinor`.",
  "audit.population-id-required": "Every population item needs a non-empty text `id`.",
  "audit.population-id-twice": 'Population item id "{id}" appears twice. Ids must be unique.',
  "audit.sample-options": "drawSample takes the population and options: { method, seed, tolerableMinor?, size? }.",
  "audit.unknown-method": "Unknown sampling method {method}. Use one of: {methods}.",
  "audit.seed-required": "A sample needs a `seed` (any non-empty text), so the same sample can be drawn again.",
  "audit.population-empty": "The population is empty, so there is nothing to sample.",
  "audit.all-above-needs-tolerable":
    'Method "all-above" needs `tolerableMinor`: every item at or above it is selected.',
  "audit.random-needs-size": 'Method "random" needs `size`: how many items to select.',
  "audit.random-too-many": "Cannot select {size} items at random from a population of {count}.",
  "audit.mus-all-zero": "Every amount in the population is zero, so monetary-unit sampling has nothing to select by.",
  "audit.mus-needs-size":
    'Method "monetary-unit" needs `size` (the interval is the population divided by it) or `tolerableMinor` (used as the interval).',
  "audit.locked-reviewed":
    'The workpaper is reviewed by "{by}" and cannot be changed. The reviewer must withdraw the review first.',
  "audit.locked-prepared":
    'The workpaper is signed by preparer "{by}" and cannot be changed. Only "{by}" can withdraw the sign-off.',
  "audit.none-draw-first": "none — draw a sample first",
  "audit.no-item": 'No sample item "{id}". Items: {items}.',
  "audit.change-actor-required": 'A change to the workpaper needs to say who made it: "agent" or a person\'s id.',
  "audit.unknown-result": 'Unknown result {result} for item "{id}". Use one of: {results}.',
  "audit.misstatement-needs-exception":
    'Item "{id}": a misstatement amount goes with the result "exception", not "{result}".',
  "audit.none-legend-empty": "none — the legend is empty",
  "audit.unknown-tick-mark": '"{mark}" is not in the tick-mark legend. Use one of: {marks}.',
  "audit.no-sample": "No sample has been drawn.",
  "audit.sample-empty": "The sample selected no items, so there is nothing to conclude on.",
  "audit.untested": "{count} item(s) are untested: {ids}.",
  "audit.exception-without-note": 'Item "{id}" is an exception without a note. Say what was found.',
  "audit.not-ready": "The workpaper cannot be signed yet: {issues}",
  "audit.signer-required": "A sign-off needs the id of the person signing.",
  "audit.unknown-role": 'Unknown sign-off role {role}. Use "preparer" or "reviewer".',
  "audit.already-prepared": 'The workpaper is already signed by preparer "{by}".',
  "audit.preparer-first": "The preparer signs first. The workpaper has no preparer sign-off yet.",
  "audit.already-reviewed": 'The workpaper is already reviewed by "{by}".',
  "audit.preparer-cannot-review":
    '"{actor}" prepared this workpaper and cannot also review it. A different person must.',
  "audit.withdrawer-required": "Withdrawing a sign-off needs the id of the person withdrawing.",
  "audit.only-reviewer-withdraws":
    'The workpaper is reviewed by "{by}". Only they can withdraw the review, and the preparer\'s sign-off stays until they do.',
  "audit.nothing-to-withdraw": "The workpaper has no sign-off to withdraw.",
  "audit.only-preparer-withdraws": 'Only "{by}", who signed as preparer, can withdraw that sign-off.',
  "audit.sample-shape":
    'drawSample takes a method and options: drawSample("monetary-unit", { seed: "2026-01-31", size: 25 }). Methods: {methods}.',
} as const;

export const auditMessages = /* @__PURE__ */ createMessages(AUDIT_EN);
