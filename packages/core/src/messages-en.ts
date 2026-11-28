import { MONEY_EN } from "./msg-money.js";
import { LOCALE_EN } from "./msg-locale.js";
import { AMOUNT_EN } from "./msg-amount.js";
import { TABLE_EN } from "./msg-table.js";
import { AGENT_INPUT_EN } from "./msg-agent-input.js";
import { AGENT_STATUS_EN } from "./msg-agent-status.js";

import { ACTIVITY_EN } from "./msg-activity.js";
import { AGENT_EN } from "./msg-agent.js";
import { AGENT_LOG_EN } from "./msg-agent-log.js";
import { AGENT_SNAPSHOT_EN } from "./msg-agent-snapshot.js";
import { AGENT_TOKEN_EN } from "./msg-agent-token.js";
import { AGING_EN } from "./msg-aging.js";
import { APPROVAL_EN } from "./msg-approval.js";
import { ASSETS_EN } from "./msg-assets.js";
import { ATTACHMENT_EN } from "./msg-attachment.js";
import { ATTESTATION_EN } from "./msg-attestation.js";
import { AUDIT_EN } from "./msg-audit.js";
import { BATCH_EN } from "./msg-batch.js";
import { BRIDGE_EN } from "./msg-bridge.js";
import { CHART_EN } from "./msg-chart.js";
import { CLOSE_EN } from "./msg-close.js";
import { DATE_EN } from "./msg-date.js";
import { DOC_EN } from "./msg-doc.js";
import { EXPENSE_EN } from "./msg-expense.js";
import { FIELD_EN } from "./msg-field.js";
import { FINDING_EN } from "./msg-finding.js";
import { FUNNEL_EN } from "./msg-funnel.js";
import { FX_EN } from "./msg-fx.js";
import { HISTORY_EN } from "./msg-history.js";
import { INVOICE_EN } from "./msg-invoice.js";
import { LEDGER_EN } from "./msg-ledger.js";
import { PERIOD_EN } from "./msg-period.js";
import { PERMISSIONS_EN } from "./msg-permissions.js";
import { PIPELINE_EN } from "./msg-pipeline.js";
import { RECONCILIATION_EN } from "./msg-reconciliation.js";
import { RECURRING_EN } from "./msg-recurring.js";
import { REFERENCE_EN } from "./msg-reference.js";
import { REQUEST_EN } from "./msg-request.js";
import { SELECT_EN } from "./msg-select.js";
import { SERVER_EN } from "./msg-server.js";
import { SHEETS_EN } from "./msg-sheets.js";
import { SIGNOFF_EN } from "./msg-signoff.js";
import { SUPPLIER_INVOICE_EN } from "./msg-supplier-invoice.js";
import { VAT_EN } from "./msg-vat.js";
import { VOUCHER_EN } from "./msg-voucher.js";
import { WORD_EN } from "./msg-word.js";

/**
 * The English sentence for every code. Core renders these with `msg`.
 * Each prefix keeps its sentences in its own msg-<prefix>.ts, so a module
 * loads only the slices it uses. Edit a sentence there, and its Norwegian twin
 * in messages-nb.ts with it.
 */
export const EN = {
  ...MONEY_EN,
  ...LOCALE_EN,
  ...AMOUNT_EN,
  ...TABLE_EN,
  ...AGENT_INPUT_EN,
  ...AGENT_STATUS_EN,
  ...ACTIVITY_EN,
  ...AGENT_EN,
  ...AGENT_LOG_EN,
  ...AGENT_SNAPSHOT_EN,
  ...AGENT_TOKEN_EN,
  ...AGING_EN,
  ...APPROVAL_EN,
  ...ASSETS_EN,
  ...ATTACHMENT_EN,
  ...ATTESTATION_EN,
  ...AUDIT_EN,
  ...BATCH_EN,
  ...BRIDGE_EN,
  ...CHART_EN,
  ...CLOSE_EN,
  ...DATE_EN,
  ...DOC_EN,
  ...EXPENSE_EN,
  ...FIELD_EN,
  ...FINDING_EN,
  ...FUNNEL_EN,
  ...FX_EN,
  ...HISTORY_EN,
  ...INVOICE_EN,
  ...LEDGER_EN,
  ...PERIOD_EN,
  ...PERMISSIONS_EN,
  ...PIPELINE_EN,
  ...RECONCILIATION_EN,
  ...RECURRING_EN,
  ...REFERENCE_EN,
  ...REQUEST_EN,
  ...SELECT_EN,
  ...SERVER_EN,
  ...SHEETS_EN,
  ...SIGNOFF_EN,
  ...SUPPLIER_INVOICE_EN,
  ...VAT_EN,
  ...VOUCHER_EN,
  ...WORD_EN,
} as const;
