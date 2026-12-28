import { createMessages } from "./message-render.js";

/** The "chart." sentences, on their own: a module that needs only these loads only these. */
export const CHART_EN = {
  "chart.mapping-invalid":
    "Choose one mapping per account for {year}. Available mappings: {items}. Accounts: {accounts}.",
  "chart.no-account": 'No account "{number}" in the chart. Accounts: {numbers}.',
  "chart.no-account-more":
    'No account "{number}" in the chart of {count}. Closest: {numbers}. find(text) searches by number or name.',
  "chart.no-class": 'No account class "{class}". Classes: {classes}.',
  "chart.no-class-for-number": "Account {number} is outside every account class: {classes}.",
  "chart.class-mismatch": "Account {number} is marked class {class} ({range}), but its number is outside that range.",
  "chart.type-mismatch": "Account {number} is {type}, but class {class} ({range}) holds {types}.",
  "chart.unknown-type": '"{type}" is not an account type. Types: {types}.',
  "chart.duplicate": "Account {number} appears {count} times in the chart.",
  "chart.name-empty": "Account {number} needs a name.",
  "chart.missing-standard":
    "Account {number} has no SAF-T standard account. mapStandard(number, standardAccount) maps it.",
  "chart.standard-format": 'Standard account "{value}" is not a SAF-T standard account: 2 or 4 digits, like "1500".',
  "chart.unknown-standard": 'No standard account "{value}". Standard accounts: {values}.',
  "chart.unknown-vat-code": 'No VAT code "{code}". VAT codes: {codes}.',
  "chart.locked": "Account {number} has postings, so its {field} is fixed. Add a new account and deactivate this one.",
  "chart.exists": "Account {number} already exists. Edit it by its number, or pick a free number.",
  "chart.new-needs": "A new account {number} needs a name and a type. Types: {types}.",
  "chart.number-text": 'An account number is digits as text, like "1500"; got {got}.',
  "chart.nothing-proposed": "propose needs at least one change, such as {example}.",
  "chart.no-proposal": "There is no proposed change to the chart of accounts.",
  "chart.proposal-blocked": "The proposed chart has errors, so it cannot be committed: {issues}",
  "chart.bad-status": '"{value}" is not an account status. Use active, inactive, or "" for all.',
  "chart.type-not-in-class": "Account {number} is {type}, which class {class} does not hold. It holds {types}.",
  "chart.no-row": "There is no row {row} in the chart. It has {rows} rows, counted from 0.",
  "chart.ambiguous":
    "Account {number} is in the chart {count} times, so which one to change cannot be told. Give one a new number first: propose({ number, newNumber }).",
  "chart.no-category": 'No category "{id}". Categories: {ids}.',
  "chart.category-folded": 'Category "{id}" is folded into "Other"; setLimit(null) first.',
  "chart.other-folds": '"Other" folds {count} categories together; setLimit(null) to show them, then drill into one.',
  "chart.no-step": 'No step "{id}". Steps: {ids}.',
  "chart.balance-not-step": '"{id}" is a balance, not a step. Steps: {ids}.',
  "chart.bad-range": 'The range must be one of {ranges}; got "{value}".',
  "chart.month-format": 'A month is written YYYY-MM, such as 2026-03; got "{value}".',
  "chart.bad-limit": 'The limit must be a whole number, 1 or above, or null to show every bar; got "{value}".',
  "chart.month-outside-in-data":
    'No month {period} in the range {range} ({from} to {to}). It is in the data: setRange("all") first.',
  "chart.month-outside-data":
    "No month {period} in the range {range} ({from} to {to}). The data runs from {earliest} to {latest}.",
} as const;

export const chartMessages = /* @__PURE__ */ createMessages(CHART_EN);
