/**
 * @booki-aui/primitives/base: the controls every industry can use. Fields for
 * money and currency, tables, approval chains, documents and sign-off, sheets,
 * charts and KPIs, and the agent's rules for a person's decisions.
 *
 * The domains build on this: `@booki-aui/primitives/accounting`, `/auditing`
 * and `/sales`. The base never uses them, so an app outside accounting takes
 * none of it.
 */
// Brings ui-sdk's public renderer types into the build, so the emitted
// declarations name them from "@ui-sdk/core/renderer" rather than inlining
// ui-sdk's private files.
import type {} from "@ui-sdk/core/renderer";

export {
  lockOptions,
  type LockOptions,
  type LockState,
  lockState,
  isLocked,
  inputLockAttrs,
  selectLockAttrs,
  restoreSelect,
} from "./lock.js";
export { refuseDenied } from "./access.js";
export {
  type ChartRange,
  CHART_RANGES,
  type PeriodValue,
  isPeriod,
  monthIndex,
  periodAt,
  isChartRange,
  rangePeriods,
  percentChange,
  sharePercent,
  round1,
  type Direction,
  directionOf,
  type SeriesSummary,
  summarize,
  niceStep,
  type Ticks,
  niceTicks,
  linearScale,
  linePath,
  barPath,
  type RankedItem,
  type RankedRow,
  rankWithOther,
  type WaterfallInput,
  type WaterfallStep as ChartMathWaterfallStep,
  waterfall,
  spreadLabels,
  labelEvery,
  DEFAULT_SNAPSHOT_POINTS,
  observeWidth,
  periodName,
  compactMoney,
  formatPercent,
  seriesColor,
} from "./chart-math.js";
export {
  type AmountFieldOptions,
  type AmountFieldState,
  formatMinor,
  rangeError,
  amountField,
} from "./amount-field.js";
export {
  type Options as ApprovalChainOptions,
  approvalChain,
} from "./approval-chain.js";
export {
  type Options as DocumentSignoffOptions,
  type LevelView,
  documentSignoff,
} from "./document-signoff.js";
export {
  type Options as DocumentEditorOptions,
  type BlockView,
  type DocumentAuditEvent,
  type MenuItem,
  type ProposalView,
  type SlashCommand,
  DEFAULT_COMMANDS,
  documentEditor,
  menuId,
  optionId,
  triggerAt,
} from "./document-editor.js";
export { type Options as SheetStackOptions, sheetStack } from "./sheet-stack.js";
export {
  type AgentDecision,
  type AgentDecisionRow,
  type AgentPolicyOptions,
  type AgentPolicyStep,
  actAndRecord,
  withRecordedAct,
  bookiAllow,
  bookiRegisterTools,
  isAllowed,
} from "./agent-policy.js";
export { isPersonOnly, personOnly, personOnlyFor, registerPolicy } from "./person-only.js";
export {
  type Details as BarChartDetails,
  type BarItem,
  type BarRow,
  type Options as BarChartOptions,
  validLimit,
  barChart,
} from "./bar-chart.js";
export {
  DEFAULT_CURRENCIES,
  type AgentItem as CurrencySelectAgentItem,
  type CurrencySelectOptions,
  type CurrencySelectState,
  currencySelect,
} from "./currency-select.js";
export {
  type DataTableColumn,
  type AnyRow,
  type Options as DataTableOptions,
  idOf,
  initialQuery,
  dataTable,
} from "./data-table.js";
export {
  type KpiGood,
  type Options as KpiStatOptions,
  SPARK_POINTS,
  kpiStat,
} from "./kpi-stat.js";
export {
  type Details as TrendChartDetails,
  type TrendSeries,
  type TrendSeriesSnapshot,
  type TrendDrilled,
  type Options as TrendChartOptions,
  type Clean,
  clean,
  DEFAULT_RANGE,
  trendChart,
} from "./trend-chart.js";

export { recordPicker } from "./record-picker.js";

export { changeReview } from "./change-review.js";
