import { createMessages } from "./message-render.js";

/** The "assets." sentences, on their own: a module that needs only these loads only these. */
export const ASSETS_EN = {
  "assets.what.asset-acquisition-date": 'Asset "{id}": the acquisition date',
  "assets.what.asset-disposal-date": 'Asset "{id}": the disposal date',
  "assets.what.cost": "cost (minor units)",
  "assets.what.residual": "residual value (minor units)",
  "assets.what.useful-life": "useful life (months)",
  "assets.what.rate": "the yearly rate (basis points)",
  "assets.what.proceeds": "disposal proceeds (minor units)",
  "assets.what.acquisition-date": "The acquisition date",
  "assets.what.disposal-date": "The disposal date",
  "assets.what.period-start": "The period start",
  "assets.what.period-end": "The period end",
  "assets.date-format": "{what} must be a real date written YYYY-MM-DD, got {value}.",
  "assets.whole-range": 'Asset "{id}": {what} is a whole number from {min} to {max}, got {value}.',
  "assets.whole-min": 'Asset "{id}": {what} is a whole number of at least {min}, got {value}.',
  "assets.id-required": "Every asset needs a non-empty text `id`.",
  "assets.unknown-method": 'Asset "{id}": unknown depreciation method {method}. Use one of: {methods}.',
  "assets.disposed-before-acquired": 'Asset "{id}": disposed on {disposed}, before it was acquired on {acquired}.',
  "assets.proceeds-without-date": 'Asset "{id}": has disposal proceeds but no disposal date.',
  "assets.list-shape": "Assets are a list of fixed assets.",
  "assets.id-twice": 'Asset id "{id}" appears twice. Ids must be unique.',
  "assets.period-code": '{value} is not a period code. Use a month like "2026-03" or a year like "2026".',
  "assets.already-disposed": 'Asset "{id}" was already disposed of on {date} and cannot be disposed of again.',
  "assets.dispose-before-acquired":
    'Asset "{id}" cannot be disposed of on {date}: it was acquired on {acquired}. Use that date or later.',
  "assets.run-account": "A depreciation run needs `{option}`: { number, name } of the account to post to.",
  "assets.already-run": "Depreciation for {period} has already been run. The same period cannot be depreciated twice.",
  "assets.run-overlaps":
    "Depreciation for {period} overlaps the run already made for {done} ({months}). The same month cannot be depreciated twice.",
  "assets.skip.not-acquired": 'Asset "{id}" is acquired on {acquired}, after {period}.',
  "assets.skip.disposed": 'Asset "{id}" was disposed of on {date}.',
  "assets.skip.residual-equals-cost": 'Asset "{id}" has a residual value equal to its cost.',
  "assets.skip.fully-depreciated": 'Asset "{id}" is fully depreciated before {period}.',
  "assets.skip.nothing-in-period": 'Asset "{id}" has no depreciation falling in {period}.',
  "assets.no-assets": "there are no assets.",
  "assets.nothing-to-run": "Nothing to depreciate in {period}: {reasons}",
  "assets.no-asset": 'No asset "{id}". Assets: {ids}.',
} as const;

export const assetsMessages = /* @__PURE__ */ createMessages(ASSETS_EN);
