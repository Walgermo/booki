import type { VoucherLine } from "./voucher.js";
import { moneyMessages } from "./msg-money.js";
export type Allocation = {
  grossMinor: number;
  vatMinor: number;
  deductibleBps: number;
  expense: string;
  tax: string;
  payable: string;
};
/** Round recoverable tax half up, allocating the remainder to expense. No VAT code on split rows. */
export function allocateTax({ grossMinor, vatMinor, deductibleBps, expense, tax, payable }: Allocation) {
  if (
    ![grossMinor, vatMinor, deductibleBps].every(Number.isSafeInteger) ||
    vatMinor < 0 ||
    vatMinor > grossMinor ||
    grossMinor <= 0 ||
    deductibleBps < 0 ||
    deductibleBps > 10000 ||
    ![expense, tax, payable].every((x) => x?.trim()) ||
    new Set([expense, tax, payable]).size !== 3
  )
    throw moneyMessages.error("money.invalid-allocation");
  const deductibleMinor = Number((BigInt(vatMinor) * BigInt(deductibleBps) + 5000n) / 10000n);
  const lines: VoucherLine[] = [expense, tax, payable]
    .map((account, index) => ({
      account,
      id: "allocation-" + index,
      accountName: account,
      debitMinor: [grossMinor - deductibleMinor, deductibleMinor, 0][index]!,
      creditMinor: index === 2 ? grossMinor : 0,
    }))
    .filter((row) => row.debitMinor || row.creditMinor);
  return { deductibleMinor, expenseMinor: grossMinor - deductibleMinor, lines };
}
