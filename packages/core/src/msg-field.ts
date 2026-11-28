import { createMessages } from "./message-render.js";

/** The "field." sentences, on their own: a module that needs only these loads only these. */
export const FIELD_EN = {
  "field.person-only-code": '"{item}" is a person\'s choice here. Ask them to pick it themselves.',
  "field.unknown-code": 'No option "{value}". The options, as value (label): {items}.',
  "field.unknown-code-more":
    'No option "{value}" among the {count}. Closest: {items}. query({ within, text }) finds one by code or whole word.',
  "field.account-not-digits":
    'Account number "{value}" can only hold digits. Send digits only, with no letters or separators.',
  "field.account-empty": "An account number is needed here: {min} to {max} digits.",
  "field.account-empty-chart": "An account number is needed here: pick one of the {count} accounts in the chart.",
  "field.account-not-text": 'setAccount takes the account number as digits, like "4711". Got {got}.',
  "field.account-range": "minLength {min} is greater than maxLength {max}, so no account number fits.",
  "field.account-length": 'Account number "{value}" must be {min} to {max} digits.',
  "field.unknown-account": 'No account "{value}" in the chart. The accounts, as number (name): {items}.',
  "field.unknown-account-more":
    'No account "{value}" in the chart of {count}. Closest: {items}. query({ within, text }) finds one by number or whole word.',
} as const;

export const fieldMessages = /* @__PURE__ */ createMessages(FIELD_EN);
