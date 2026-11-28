import { createMessages } from "./message-render.js";

/** The "select." sentences, on their own: a module that needs only these loads only these. */
export const SELECT_EN = {
  "select.unknown-account": 'No account "{value}". Its items: {items}.',
  "select.unknown-account-more":
    'No account "{value}" among the {count}. Closest: {items}. query({ within, text }) finds one by number or whole word.',
  "select.unknown-tax-code": 'No tax code "{value}". Its items: {items}.',
  "select.unknown-tax-code-more":
    'No tax code "{value}" among the {count}. Closest: {items}. query({ within, text }) finds one by code or whole word.',
  "select.unknown-currency": 'No currency "{value}". Its items: {items}.',
  "select.unknown-currency-more":
    'No currency "{value}" among the {count}. Closest: {items}. query({ within, text }) finds one.',
  "select.unknown-period": 'No period "{value}". Its items: {items}.',
  "select.unknown-attestation": 'No attestation status "{value}". Its items: {items}.',
} as const;

export const selectMessages = /* @__PURE__ */ createMessages(SELECT_EN);
