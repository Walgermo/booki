/**
 * @booki-aui/react/base: the React controls every industry can use. Fields for
 * money and currency, tables, approval chains and gates, documents and
 * sign-off, sheets, charts and KPIs, buttons and dialogs, the locale, and the
 * agent's bridge, cursor, log and status.
 *
 * The domains build on this: `@booki-aui/react/accounting`, `/auditing` and
 * `/sales`. The base never uses them, so an app outside accounting takes none
 * of it.
 */

export {
  BookiLocaleProvider,
  useBookiLocale,
  useBookiLocaleOptional,
  type BookiLocaleContextValue,
  type BookiLocaleProviderProps,
} from "./locale.js";
export { MoneyAmount, type MoneyAmountProps } from "./money-amount.js";
export { DocsIcon, GitHubIcon, TextLink, type TextLinkProps } from "./text-link.js";
export {
  AmountField,
  AmountFieldCurrency,
  AmountFieldInput,
  AmountFieldRoot,
  amountField,
  type AmountFieldProps,
} from "./amount-field.js";
export { AmountInput, type AmountInputProps } from "./amount-input.js";
export {
  CurrencySelect,
  CurrencySelectRoot,
  CurrencySelectTrigger,
  CurrencySelectList,
  CurrencySelectOption,
  CurrencySelectControl,
  currencySelect,
  type CurrencySelectProps,
} from "./currency-select.js";
export type { BookiFormProps } from "./form-props.js";
export { ApprovalGate, type ApprovalGateProps } from "./approval-gate.js";
export {
  ExceptionBanner,
  type ExceptionBannerProps,
} from "./exception-banner.js";
export {
  AuditTrail,
  type AuditEvent,
  type AuditTrailProps,
} from "./audit-trail.js";
export { CountryToggle, type CountryToggleProps } from "./country-toggle.js";
export {
  attachAudit,
  createBookiAgent,
  createBookiHistory,
  BOOKI_HISTORY_KEYS,
  createHistory,
  describeEntry,
  isHistoryRestoring,
  proposeChanges,
  registerTools,
  stageChanges,
  type AgentBridge,
  type AttachAuditOptions,
  type BookiHistoryOptions,
  type AttachAuditPush,
  type AgentDecision,
  type CreateBookiAgentOptions,
  type RegisterToolsOptions,
} from "./booki-agent.js";
export {
  AgentPresence,
  AgentProposal,
  attachAgentPresence,
  useAgentProposal,
  type AgentActivity,
  type AgentPresenceController,
  type AgentPresenceProps,
  type AgentProposalProps,
  type ProposedChange,
} from "./agent-presence.js";
export {
  AgentCursor,
  narrateNorwegian,
  createAgentCursor,
  type AgentCursorController,
  type AgentCursorOptions,
  type AgentCursorPhase,
  type AgentCursorProps,
  type AgentCursorState,
  type AgentCursorStep,
} from "./agent-cursor.js";
export {
  ApprovalChain,
  ApprovalChainApprove,
  ApprovalChainEscalate,
  ApprovalChainReject,
  ApprovalChainRoot,
  approvalChain,
  type ApprovalChainProps,
  type ApprovalDecision,
  type ApprovalLevel,
  type ApprovalRequest,
} from "./approval-chain.js";
export {
  BookiAccessProvider,
  useBookiAccess,
  type BookiAccess,
  type BookiAccessProviderProps,
  type Actor,
  type Deed,
  type DutyRule,
  type Entity,
  type Permission,
  type Role,
} from "./access.js";
export * from "./document-editor.js";
export * from "./document-signoff.js";
export * from "./sheet-stack.js";
export * from "./confirm-dialog.js";
export { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from "./button.js";
export { IconButton, type IconButtonProps } from "./icon-button.js";
export {
  AgentLog,
  useAgentLog,
  type AgentLogProps,
  type AgentLogRow,
  type AgentLogStatus,
  type UseAgentLogOptions,
} from "./agent-log.js";
export { AgentSnapshot, type AgentSnapshotEntry, type AgentSnapshotProps } from "./agent-snapshot.js";
export {
  AgentStatus,
  Spinner,
  type AgentStatusProps,
  type AgentStatusState,
  type SpinnerProps,
} from "./agent-status.js";
export { Card, type CardProps } from "./card.js";
export { Field, type FieldProps } from "./field.js";
export { Toolbar, ToolbarGroup, ToolbarSeparator, type ToolbarGroupProps, type ToolbarProps } from "./toolbar.js";
export * from "./toasts.js";
export * from "./data-table.js";
export * from "./trend-chart.js";
export * from "./bar-chart.js";
export * from "./kpi-stat.js";
export * from "./use-booki-field.js";

/**
 * Wrap a component of your own so the agent operates it like Booki's controls:
 * named actions, declared state, and a person's click reported as theirs.
 */
export { createChange, definePrimitive } from "@ui-sdk/core";
export {
  createParts,
  usePart,
  usePrimitive,
  type PartProps,
  type Parts,
  type PrimitiveHandle,
} from "@ui-sdk/react/primitive";
export {
  type AgentDecisionRow,
  type AgentPolicyOptions,
  actAndRecord,
  withRecordedAct,
  isAllowed,
} from "@booki-aui/primitives/agent-policy";
export type { BookiChangeDetails } from "./change-details.js";
export { personOnly, personOnlyFor, registerPolicy } from "@booki-aui/primitives/person-only";

export * from "./record-picker.js";

export * from "./change-review.js";
