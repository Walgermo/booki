/**
 * @booki-aui/primitives/sales: the controls for sales. The deal pipeline,
 * activity, the funnel, the forecast and recurring revenue.
 * Built on `@booki-aui/primitives/base`.
 */
// Brings ui-sdk's public renderer types into the build, so the emitted
// declarations name them from "@ui-sdk/core/renderer" rather than inlining
// ui-sdk's private files.
import type {} from "@ui-sdk/core/renderer";

export {
  type Options as DealPipelineOptions,
  type PipelineOwner,
  DEAL_FORMAT,
  dealPipeline,
} from "./deal-pipeline.js";
export {
  type Options as ActivityTimelineOptions,
  type TimelinePerson,
  ACTIVITY_FORMAT,
  activityTimeline,
} from "./activity-timeline.js";
export { type Options as FunnelChartOptions, funnelChart } from "./funnel-chart.js";
export { type Options as ForecastChartOptions, forecastChart } from "./forecast-chart.js";
export { type Options as RecurringRevenueOptions, recurringRevenue } from "./recurring-revenue.js";
export { type Options as StageDurationOptions, stageDuration } from "./stage-duration.js";
