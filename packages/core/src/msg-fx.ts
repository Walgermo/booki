import { createMessages } from "./message-render.js";

/** The "fx." sentences, on their own: a module that needs only these loads only these. */
export const FX_EN = {
  "fx.rate-format": "An exchange rate is a whole number of millionths above zero (11.2345 is 11234500), got {value}.",
  "fx.amount-format": "An amount is a whole number of minor units, got {value}.",
  "fx.no-rate": "No exchange rate from {from} to {to} on or before {date}. Add one before posting in {from}.",
  "fx.amount-mismatch":
    "{amount} {currency} minor units at rate {rate} is {expected} {base} minor units, not {actual}.",
} as const;

export const fxMessages = /* @__PURE__ */ createMessages(FX_EN);
