import { createParts, type Parts } from "@ui-sdk/react/primitive";
import { taxAllocation } from "@booki-aui/primitives/tax-allocation";
import { useBookiLocaleOptional } from "./locale.js";
export { taxAllocation };
const TAGS = { root: "div" } as const;
const parts: Parts<typeof taxAllocation, typeof TAGS> = createParts(taxAllocation, TAGS);
export const TaxAllocationRoot: typeof parts.Root = parts.Root;

import { allocateTax, type Allocation } from "@booki-aui/core/tax-allocation";
import { MoneyAmount } from "./money-amount.js";
export function TaxAllocation({ allocation, label }: { allocation: Allocation; label?: string }) {
  const { language } = useBookiLocaleOptional();
  const nb = language === "nb";
  const { deductibleMinor, expenseMinor } = allocateTax(allocation);
  return (
    <TaxAllocationRoot
      allocation={allocation}
      data-slot="tax-allocation"
      aria-label={label ?? (nb ? "MVA-fordeling" : "Tax allocation")}
    >
      <span>
        {nb ? "Fradrag" : "Deductible"} · {allocation.deductibleBps / 100}% · {allocation.tax}{" "}
        <MoneyAmount value={deductibleMinor} />
      </span>
      <span>
        {nb ? "Kostnad" : "Expense"} · {allocation.expense} <MoneyAmount value={expenseMinor} />
      </span>
      <span>
        {nb ? "Kredit" : "Credit"} · {allocation.payable} <MoneyAmount value={allocation.grossMinor} />
      </span>
      <small>
        {nb
          ? "Avrundet til nærmeste minste enhet, halvpart opp. Resten går til kostnad."
          : "Rounded half up to a minor unit. Expense takes the remainder."}
      </small>
    </TaxAllocationRoot>
  );
}
