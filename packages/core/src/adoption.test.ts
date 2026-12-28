import { it, expect } from "vitest";
import { createBookiSave, type SaveResult } from "./save.js";
import { allocateTax } from "./tax-allocation.js";
import { sumVoucher, vatPostings } from "./voucher.js";
import { quoteExchange } from "./fx.js";
import { lockThrough, setPeriodStatus } from "./period-lock.js";
import { mapGroupings } from "./chart-of-accounts.js";
it("ignores late responses, blocks overlapping edits and retries only the failed IDs", async () => {
  let finish!: (result: SaveResult<number>) => void;
  const pending = new Promise<SaveResult<number>>((resolve) => {
    finish = resolve;
  });
  const runs: string[][] = [];
  const controller = createBookiSave(0, "1", async (request) => {
    runs.push(request.ids);
    if (runs.length === 1) return pending;
    if (runs.length === 2) return { status: "partial", value: 3, version: "3", failed: ["b"], code: "network" };
    return { status: "saved", version: "4", value: 4 };
  });
  const late = controller.save(1, ["a"]);
  expect(controller.save(2, ["b"])).toBe(false);
  controller.reload(2, "2");
  finish({ status: "saved", version: "old", value: 1 });
  await late;
  expect(controller.read().value).toBe(2);
  await controller.save(4, ["a", "b"]);
  expect(controller.read().save?.status).toBe("partial");
  await controller.retry();
  expect(runs).toEqual([["a"], ["a", "b"], ["b"]]);
  expect(controller.retry()).toBe(false);
  expect(controller.read().value).toBe(4);
});
it("reuses the request ID after an unknown outcome and requires reload on stale data", async () => {
  const ids: string[] = [];
  const controller = createBookiSave(1, "v1", async (input) => {
    ids.push(input.requestId);
    if (ids.length === 1) throw Error("lost");
    return { status: "stale", code: "version" };
  });
  await controller.save(2, ["a"]);
  await controller.retry();
  expect(ids[1]).toBe(ids[0]);
  expect(controller.save(3, ["a"])).toBe(false);
});
it.each([
  [0, 0],
  [5000, 126],
  [10000, 251],
])("allocates %i basis points once", (deductibleBps, expected) => {
  const result = allocateTax({
    deductibleBps,
    grossMinor: 1251,
    vatMinor: 251,
    tax: "2710",
    expense: "6800",
    payable: "2400",
  });
  expect(result.deductibleMinor).toBe(expected);
  expect(sumVoucher(result.lines).balanced).toBe(true);
  expect(result.lines.every((line) => !line.vatCode)).toBe(true);
  expect(vatPostings(result.lines, [{ code: "25", percent: 25 }]).reduce((n, l) => n + l.debitMinor, 0)).toBe(1251);
});
it("validates each quoted currency, date and source", () => {
  const rate = { from: "EUR", to: "NOK", date: "2026-01-01", rateScaled: 11725000, source: "fixture" };
  expect(quoteExchange(100000, "EUR", "NOK", rate.date, rate).convertedMinor).toBe(1172500);
  for (const override of [{ to: "USD" }, { from: "USD" }, { date: "2026-01-02" }, { source: "" }])
    expect(() => quoteExchange(100, "EUR", "NOK", rate.date, { ...rate, ...override })).toThrow();
});
it("limits locking to remaining months and preserves hard closes", () => {
  const { next, changed } = lockThrough([{ code: "2026-02", status: "hard-closed" }], "2026-03");
  expect(changed).toEqual(["2026-01", "2026-03"]);
  expect(lockThrough(next, "2026-03").changed).toHaveLength(0);
  expect(() => setPeriodStatus(next, "2026-03", "open")).toThrow();
});
it("matches year, category and code without accepting duplicate decisions", () => {
  const entry = { number: "1000", name: "A", type: "asset" as const, active: true };
  const mapping = { number: "1000", category: "a", code: "12", year: 2026 };
  expect(mapGroupings([entry], [mapping], 2026, [mapping])[0]?.groupings).toHaveLength(1);
  expect(() => mapGroupings([entry], [mapping, mapping], 2026, [mapping])).toThrow();
  expect(() => mapGroupings([entry], [mapping], 2025, [mapping])).toThrow();
});

import { guardSave } from "./server.js";
it("checks permission, stale versions and duplicate requests before invoking a write", () => {
  const actor = { id: "manager", kind: "person" as const, roles: ["manager"] };
  let calls = 0;
  const write = () => ++calls;
  const operation = "supplier-invoice.approve";
  const transaction = { expectedVersion: "v1", currentVersion: "v1" };
  expect(guardSave({ actor }, operation, transaction, write)).toMatchObject({ ok: true, value: 1 });
  const stale = { ...transaction, currentVersion: "v2" };
  expect(guardSave({ actor }, operation, stale, write)).toMatchObject({ ok: false, status: 409 });
  const replay = { ...stale, receipt: 1 };
  expect(guardSave({ actor }, operation, replay, write)).toMatchObject({ ok: true, value: 1 });
  expect(guardSave({ actor: { ...actor, kind: "agent" } }, operation, replay, write)).toMatchObject({ ok: false });
  expect(calls).toBe(1);
});
