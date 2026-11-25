import { createMessages } from "./message-render.js";

export const AMOUNT_EN = {
  "amount.not-minor": "Amount must be a safe integer in minor units (e.g. 12500 = 125.00 {currency}), got {value}.",
  "amount.below-min": "Amount {minor} (minor units) is below minMinor {min}.",
  "amount.above-max": "Amount {minor} (minor units) exceeds maxMinor {max}.",
} as const;

export const amountMessages = /* @__PURE__ */ createMessages(AMOUNT_EN);
