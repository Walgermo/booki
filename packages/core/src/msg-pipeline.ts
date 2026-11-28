import { createMessages } from "./message-render.js";

/** The "pipeline." sentences, on their own: a module that needs only these loads only these. */
export const PIPELINE_EN = {
  "pipeline.no-stage": 'No stage "{stage}" in the pipeline. Stages: {stages}.',
  "pipeline.stage-id": "A pipeline stage needs a non-empty id.",
  "pipeline.stage-twice": 'The pipeline lists stage "{stage}" twice.',
  "pipeline.probability": 'Stage "{stage}": the probability is a whole percent from 0 to 100, got {value}.',
  "pipeline.closed": 'Deal "{id}" is {outcome}. A person reopens it before it moves.',
  "pipeline.outcome-needs-person":
    'Moving deal "{id}" to {stage} marks it {outcome}. That is a person\'s decision: ask them to close it.',
  "pipeline.actor-required": "Closing or reopening a deal needs the id of the person who does it.",
  "pipeline.no-outcome-stage": "The pipeline has no {outcome} stage.",
  "pipeline.lost-reason": 'Marking deal "{id}" lost needs a reason.',
  "pipeline.not-closed": 'Deal "{id}" is open; there is nothing to reopen.',
  "pipeline.value-not-object":
    'Deal "{id}": the value is an object, like { valueMinor: 12500000, currency: "NOK", valueStatus: "known", valueSource: "Quote 114" }.',
  "pipeline.unknown-field": 'Deal "{id}": no value field "{field}". Fields: {fields}.',
  "pipeline.value-minor":
    'Deal "{id}": valueMinor is a whole, non-negative amount in minor units (12500 is 125.00), or null; got {value}.',
  "pipeline.currency": 'Deal "{id}": the currency is a three-letter code like NOK, got "{value}".',
  "pipeline.value-status": 'Deal "{id}": no value status "{status}". Statuses: {statuses}.',
  "pipeline.value-needs-source":
    'Deal "{id}": a {status} value needs both an amount and its source (valueSource), such as a quote number.',
  "pipeline.date-format": 'Deal "{id}": the date is written YYYY-MM-DD, got "{value}".',
  "pipeline.no-deal": 'No deal "{id}". Deals: {ids}.',
  "pipeline.no-owner": 'Deal "{id}": no owner "{owner}". Owners: {owners}.',
  "pipeline.issue.no-stage": 'Deal "{id}" is in stage "{stage}", which the pipeline does not list.',
  "pipeline.issue.no-value": 'Deal "{id}" has no value.',
  "pipeline.issue.unverified":
    'Deal "{id}" has an amount nobody vouched for: it is left out of the totals until it is known or estimated, with a source.',
  "pipeline.issue.close-passed": 'Deal "{id}" was expected to close {date} and is still open.',
  "pipeline.issue.stale": 'Deal "{id}" has not changed stage in {days} days.',
  "pipeline.grouping": 'No grouping "{value}". Groupings: {groupings}.',
  "pipeline.range-date": 'A date in the range is written YYYY-MM-DD, got "{value}".',
  "pipeline.range-order": "The range runs from {from} to {to}: the end comes before the start.",
  "pipeline.no-stage-row": 'No stage "{id}" among the open stages. Stages: {ids}.',
  "pipeline.no-period": 'No period "{id}". Periods: {ids}.',
} as const;

export const pipelineMessages = /* @__PURE__ */ createMessages(PIPELINE_EN);
