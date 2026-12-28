import { createParts, type Parts } from "@ui-sdk/react/primitive";
import { exchangeRateField } from "@booki-aui/primitives/exchange-rate-field";
import { useBookiLocaleOptional } from "./locale.js";
export { exchangeRateField };
const TAGS = { root: "div" } as const;
const parts: Parts<typeof exchangeRateField, typeof TAGS> = createParts(exchangeRateField, TAGS);
export const ExchangeRateFieldRoot: typeof parts.Root = parts.Root;

import { quoteExchange, RATE_SCALE } from "@booki-aui/core/fx";
import { type RateInput } from "@booki-aui/primitives/exchange-rate-field";
import { MoneyAmount } from "./money-amount.js";
import { personOnly } from "@booki-aui/primitives/person-only";
import { useState } from "react";
export type ExchangeRateFieldProps = {
  input: RateInput;
  label?: string;
  onReviewOverride?: (proposal: RateInput, event: Event) => void;
};
export function ExchangeRateField({ input, label, onReviewOverride }: ExchangeRateFieldProps) {
  const nb = useBookiLocaleOptional().language === "nb";
  const { from, to, amountMinor, date, rate } = input;
  const quote = quoteExchange(amountMinor, from, to, date, rate);
  const [override, setOverride] = useState<{ key: string; text: string }>();
  const key = JSON.stringify(quote);
  const text = override?.key === key ? override.text : "";
  const scaled = Number(text);
  return (
    <ExchangeRateFieldRoot
      input={input}
      data-slot="exchange-rate-field"
      aria-label={label ?? (nb ? "Valutakurs" : "Exchange rate")}
    >
      <span>
        {from} / {to} · {rate.rateScaled / RATE_SCALE} · {date} · {rate.source}
      </span>
      <span>
        <MoneyAmount value={amountMinor} currency={from} /> → <MoneyAmount value={quote.convertedMinor} currency={to} />
      </span>
      {onReviewOverride ? (
        <div data-agent-hidden="">
          <label>
            {nb ? "Ny kurs i milliondeler" : "New rate in millionths"}{" "}
            <input inputMode="numeric" value={text} onChange={(e) => setOverride({ key, text: e.target.value })} />
          </label>
          <button
            type="button"
            data-person-only={personOnly("A person reviews a new rate")}
            disabled={!/^\d+$/.test(text) || !Number.isSafeInteger(scaled) || scaled < 1}
            onClick={(e) =>
              onReviewOverride(
                { ...input, rate: { from, to, date, rateScaled: scaled, source: "manual" } },
                e.nativeEvent,
              )
            }
          >
            {nb ? "Send til vurdering" : "Request review"}
          </button>
        </div>
      ) : null}
    </ExchangeRateFieldRoot>
  );
}
