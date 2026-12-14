/**
 * The server guards for accounting's writes: posting a voucher, releasing a
 * payment run, closing a period, finalizing an invoice and submitting VAT.
 * Each is `guard` from `@booki-aui/core/base/server` with the books' rule.
 */
import { assertReadyToClose, type CloseSummary, type CloseTask } from "./close.js";
import { finalizeInvoice, type Invoice } from "./invoice.js";
import { isIsoDate } from "./iso-date.js";
import { BookiError } from "./msg.js";
import { releaseBatch, type PaymentBatch } from "./payment-batch.js";
import { STANDARD_ROLES, can, type Deed, type Permission } from "./permissions.js";
import { guard, type GuardContext, type Verdict } from "./server-base.js";
import { assertVatReturnReady, type VatReturnComputation } from "./vat-return.js";
import { assertPostable, type VoucherBalance, type VoucherLine, type VoucherRules } from "./voucher.js";

/**
 * Post a voucher: balanced, closed lists, open period. Only a person with
 * `period.adjust-closed` may post into a soft-closed period; an agent never.
 */
export function guardPostVoucher(
  context: GuardContext,
  input: { lines: VoucherLine[]; date: string; rules?: VoucherRules },
): Verdict<VoucherBalance> {
  const roles = context.roles ?? context.policy?.roles ?? STANDARD_ROLES;
  const mayAdjustClosed =
    context.actor?.kind === "person" && can(context.actor, roles, "period.adjust-closed", { entity: context.entity });
  return guard(context, "voucher.post", () => {
    // A date that does not exist ("2026-02-30") would roll into the next month and past a closed period.
    if (!isIsoDate(input.date))
      throw new BookiError("period.posting-date-format", { value: JSON.stringify(input.date) });
    return assertPostable(input.lines, input.rules ?? {}, { date: input.date, mayAdjustClosed });
  });
}

/**
 * Release a payment batch to the bank: enough current approvals, no
 * duplicates, and the person releasing did not approve it themselves.
 */
export function guardReleasePayments(
  context: GuardContext,
  input: { batch: PaymentBatch; requiredApprovals?: number },
): Verdict<PaymentBatch> {
  const deeds: Deed[] = [
    ...(context.deeds ?? []),
    ...input.batch.approvals.map((approval) => ({
      actorId: approval.approverId,
      permission: "payment.approve" as Permission,
    })),
  ];
  return guard({ ...context, deeds }, "payment.release", () => releaseBatch(input.batch, input.requiredApprovals));
}

/** Close a period: every task done and every sign-off in. */
export function guardClosePeriod(context: GuardContext, input: { tasks: CloseTask[] }): Verdict<CloseSummary> {
  return guard(context, "period.close", () => assertReadyToClose(input.tasks));
}

/** Finalize a sales invoice under a number: no issues, number unused. */
export function guardFinalizeInvoice(
  context: GuardContext,
  input: { invoice: Invoice; number: string; others?: Invoice[] },
): Verdict<Invoice> {
  return guard(context, "invoice.finalize", () => finalizeInvoice(input.invoice, input.number, input.others));
}

/** Submit a VAT return: computed from a valid schema, with no open issues. */
export function guardSubmitVatReturn(
  context: GuardContext,
  input: { computation: VatReturnComputation },
): Verdict<VatReturnComputation> {
  return guard(context, "vat.submit", () => {
    assertVatReturnReady(input.computation);
    return input.computation;
  });
}
