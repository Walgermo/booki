import { definePrimitive } from "@ui-sdk/core";
import { allocateTax, type Allocation } from "@booki-aui/core/tax-allocation";
export type TaxAllocationOptions = { allocation?: Allocation };
function read({ allocation }: TaxAllocationOptions) {
  return {
    allocation: allocation
      ? {
          grossMinor: allocation.grossMinor,
          vatMinor: allocation.vatMinor,
          deductibleBps: allocation.deductibleBps,
          ...allocateTax(allocation),
        }
      : null,
  };
}
export const taxAllocation = definePrimitive({
  name: "tax-allocation",
  options: { allocation: "value" },
  controlled: ["allocation"],
  state: read,
  sync: read,
  api: (ctx) => ({ preview: () => ctx.store.get().allocation }),
  slots: (slot) => ({ root: slot({ role: "group", state: (s) => ({ allocation: s.allocation }) }) }),
  agent: { actions: ["preview"] },
});
