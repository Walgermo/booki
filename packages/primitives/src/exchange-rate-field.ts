import { definePrimitive } from "@ui-sdk/core";
import { quoteExchange, type SourcedRate } from "@booki-aui/core/fx";
export type RateInput = { amountMinor: number; from: string; to: string; date: string; rate: SourcedRate };
function read({ input }: { input?: RateInput }) {
  return { quote: input ? quoteExchange(input.amountMinor, input.from, input.to, input.date, input.rate) : null };
}
export const exchangeRateField = definePrimitive({
  name: "exchange-rate-field",
  options: { input: "value" },
  controlled: ["quote"],
  state: read,
  sync: read,
  api: (ctx) => ({ preview: () => ctx.store.get().quote }),
  slots: (slot) => ({ root: slot({ role: "group", state: (s) => ({ quote: s.quote }) }) }),
  agent: { actions: ["preview"] },
});
