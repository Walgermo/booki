import { permissionsMessages } from "./msg-permissions.js";
import { basePolicy, definePolicy } from "./policy.js";

/**
 * Accounting's permissions, the separations of duty between them, and the
 * accountant, manager and controller roles to start from.
 */
export const accountingPolicy = /* @__PURE__ */ definePolicy({
  domain: "accounting",
  uses: [basePolicy],
  permissions: {
    "voucher.post": { description: "Post a voucher to the ledger." },
    "invoice.finalize": { personOnly: true, description: "Fix a sales invoice; corrections are credit notes after." },
    "supplier-invoice.approve": { personOnly: true, description: "Approve a supplier invoice for payment." },
    "supplier-invoice.approve-under-rule": {
      description: "Approve a supplier invoice under the company's rule, recorded as the rule's approval.",
    },
    "expense.approve": { personOnly: true, description: "Approve an expense claim." },
    "payment.approve": { personOnly: true, description: "Approve a payment run." },
    "payment.release": { personOnly: true, description: "Release an approved payment run to the bank." },
    "reconciliation.approve": { personOnly: true, description: "Approve a bank reconciliation match." },
    "period.close": { personOnly: true, description: "Close a period for posting." },
    "period.adjust-closed": { personOnly: true, description: "Post into a soft-closed period." },
    "close.sign-off": { personOnly: true, description: "Sign off the period close." },
    "vat.prepare": { description: "Prepare the VAT return." },
    "vat.submit": { personOnly: true, description: "Submit the VAT return." },
    "asset.run-depreciation": { description: "Run depreciation on the fixed asset register." },
    "asset.dispose": { personOnly: true, description: "Dispose of a fixed asset." },
    "chart.maintain": {
      description: "Commit a change to the chart of accounts, or activate or deactivate an account.",
    },
  },
  duties: [
    {
      first: "payment.approve",
      second: "payment.release",
      reason: permissionsMessages.msg("permissions.duty.approve-release"),
    },
    {
      first: "voucher.post",
      second: "close.sign-off",
      reason: permissionsMessages.msg("permissions.duty.post-sign-off"),
    },
    {
      first: "supplier-invoice.approve",
      second: "payment.approve",
      reason: permissionsMessages.msg("permissions.duty.invoice-payment"),
    },
  ],
  roles: [
    {
      id: "accountant",
      name: "Accountant",
      permissions: [
        "voucher.post",
        "invoice.finalize",
        "reconciliation.approve",
        "asset.run-depreciation",
        "evidence.remove",
        "vat.prepare",
      ],
    },
    {
      id: "manager",
      name: "Manager",
      permissions: [
        "approval.decide",
        "supplier-invoice.approve",
        "expense.approve",
        "payment.approve",
        "close.sign-off",
      ],
    },
    {
      id: "controller",
      name: "Controller",
      permissions: [
        "period.close",
        "period.adjust-closed",
        "close.sign-off",
        "vat.submit",
        "payment.release",
        "payment.approve",
        "approval.decide",
        "asset.dispose",
      ],
    },
  ],
});
