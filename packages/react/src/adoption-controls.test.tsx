import { render, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { mount } from "@ui-sdk/core/testing";
import { it, expect, afterEach, vi } from "vitest";
import {
  createBookiAgent,
  BookiLocaleProvider,
  RecordPicker,
  recordPicker,
  ChangeReview,
  changeReview,
} from "./base.js";
import {
  taxAllocation,
  TaxAllocation,
  exchangeRateField,
  ExchangeRateField,
  PeriodLock,
  VoucherComposer,
  ChartOfAccounts,
} from "./accounting.js";
import { evidenceViewer, EvidenceViewer } from "./auditing.js";
afterEach(cleanup);
const allocation = {
  grossMinor: 100,
  vatMinor: 20,
  deductibleBps: 5000,
  expense: "6000",
  tax: "2700",
  payable: "2400",
};
const rate = { from: "USD", to: "NOK", date: "2026-01-01", source: "fixture", rateScaled: 10000000 };
const input = { ...rate, amountMinor: 1200, rate };
const reference = { id: "d", version: "2", claimId: "a", page: 3 };
const fields = [
  { id: "a", label: "A", original: "private", proposed: "hidden", current: "private", secret: true },
  { id: "b", label: "B", original: "x", current: "x", proposed: "y" },
];
const items = [
  { id: "1", label: "Same" },
  { id: "2", label: "Same" },
  { id: "3", label: "Gone", inactive: true },
];
it("mounts framework-free definitions with safe snapshots", () => {
  const picker = mount(recordPicker, { items }, "<root></root>");
  expect(picker.api.choose("2")).toBe(true);
  expect(() => picker.api.choose("3")).toThrow(/Same/);
  expect(() => picker.api.choose("unknown")).toThrow(/Same/);
  picker.unmount();
  const evidence = mount(evidenceViewer, { reference, currentVersion: "1", permitted: true }, "<root></root>");
  expect(evidence.api.locate()).toBeNull();
  evidence.unmount();
  const tax = mount(taxAllocation, { allocation }, "<root></root>");
  expect(tax.api.preview()?.deductibleMinor).toBe(10);
  tax.unmount();
  const fx = mount(exchangeRateField, { input }, "<root></root>");
  expect(fx.api.preview()?.convertedMinor).toBe(12000);
  fx.unmount();
  const review = mount(changeReview, { fields, expected: "v1", version: "v2" }, "<root></root>");
  expect(JSON.stringify(review.api.inspect())).not.toMatch(/private|hidden/);
  review.unmount();
});
it("uses the same safe views through the bridge and keeps decisions with people", async () => {
  const agent = createBookiAgent({ agentId: "test" });
  const apply = vi.fn();
  const view = render(
    <BookiLocaleProvider defaultCountry="US">
      <ChangeReview fields={fields} expected="1" version="1" onApply={apply} onReload={() => {}} />
      <EvidenceViewer
        label="Source"
        permitted
        reference={reference}
        currentVersion="2"
        renderPage={() => "sensitive paper"}
      />
      <RecordPicker label="Pick" scope="tenant" items={items} />
      <TaxAllocation allocation={allocation} />
      <ExchangeRateField input={input} />
    </BookiLocaleProvider>,
  );
  const all = agent.snapshot();
  expect(JSON.stringify(all)).not.toMatch(/private|sensitive paper|Gone/);
  for (const [component, action] of [
    ["record-picker", "choose"],
    ["tax-allocation", "preview"],
    ["exchange-rate-field", "preview"],
    ["evidence-viewer", "locate"],
    ["change-review", "inspect"],
  ] as const) {
    const entry = all.find((x) => x.component === component)!;
    expect(entry?.actions).toContain(action);
    expect((await agent.act({ steps: [{ ref: entry.ref, action, args: action === "choose" ? ["2"] : [] }] })).ok).toBe(
      true,
    );
  }
  expect(apply).not.toHaveBeenCalled();
  fireEvent.click(view.getAllByRole("checkbox")[1]!);
  fireEvent.click(view.getByText("Apply selected"));
  expect(apply).toHaveBeenCalledWith(["b"], "1", expect.anything());
});
it("rejects superseded search results and removed evidence access", async () => {
  type Page = { items: typeof items; more: boolean };
  let finish!: (page: Page) => void;
  const old = new Promise<Page>((resolve) => {
    finish = resolve;
  });
  const load = vi.fn(async ({ scope }: { scope: string }) =>
    scope === "old" ? old : { items: [{ id: "new", label: "Newest" }], more: false },
  );
  const screen = (scope: string) => (
    <>
      <RecordPicker label="Search" scope={scope} load={load} />
      <EvidenceViewer
        label="Source"
        permitted={scope === "old"}
        reference={reference}
        currentVersion="2"
        renderPage={() => "private document"}
      />
    </>
  );
  const view = render(screen("old"));
  expect(view.getByText("private document")).toBeTruthy();
  view.rerender(screen("new"));
  await view.findByText(/Newest/);
  finish({ items, more: false });
  await waitFor(() => expect(view.queryByText(/Same|private document/)).toBeNull());
});
it("keeps host refusals in the screen and the postability check", async () => {
  const agent = createBookiAgent({ agentId: "test" });
  const lines = [
    { id: "a", account: "1000", accountName: "A", debitMinor: 20, creditMinor: 0 },
    { id: "b", account: "3000", accountName: "B", creditMinor: 20, debitMinor: 0 },
  ];
  const view = render(
    <VoucherComposer
      defaultLines={lines}
      blockers={["Uploading"]}
      editable
      rapidEntry
      memos={{ a: "private memo" }}
      onMemoChange={() => {}}
    />,
  );
  expect(view.getByText("Uploading")).toBeTruthy();
  expect(JSON.stringify(agent.snapshot())).not.toContain("private memo");
  const call = () => agent.act({ steps: [{ ref: "Voucher lines", action: "assertPostable", args: [] }] });
  expect((await call()).ok).toBe(false);
  view.rerender(<VoucherComposer defaultLines={lines} blockers={[]} />);
  expect((await call()).ok).toBe(true);
});
it("supports amount-first entry and keeps invalid drafts for correction", () => {
  const onLinesChange = vi.fn();
  const view = render(
    <BookiLocaleProvider defaultCountry="US">
      <VoucherComposer
        editable
        rapidEntry
        accounts={[{ number: "1000", name: "Cash" }]}
        onLinesChange={onLinesChange}
      />
    </BookiLocaleProvider>,
  );
  const row = view.container.querySelector('[data-slot="voucher-draft"]')!;
  const debit = row.querySelector('input[inputmode="decimal"]') as HTMLInputElement;
  fireEvent.change(debit, { target: { value: "12.50" } });
  fireEvent.change(row.querySelector("select")!, { target: { value: "1000" } });
  fireEvent.click(row.querySelector("button")!);
  expect(onLinesChange.mock.calls[0]?.[0][0]).toMatchObject({ account: "1000", debitMinor: 1250 });
  const cell = view.container.querySelector('[data-slot="voucher-line-debit"]') as HTMLInputElement;
  fireEvent.change(cell, { target: { value: "oops" } });
  fireEvent.blur(cell);
  expect(cell.value).toBe("oops");
});
it("locks through a month and requests a reasoned reopen without unlocking locally", () => {
  const request = vi.fn();
  const onPeriodsChange = vi.fn();
  const view = render(
    <BookiLocaleProvider defaultCountry="US">
      <PeriodLock
        codes={["2026-02"]}
        compact
        onPeriodsChange={onPeriodsChange}
        reopen={{ canRequest: () => true, request }}
      />
    </BookiLocaleProvider>,
  );
  fireEvent.click(view.getByRole("button", { name: /2026-02/ }));
  fireEvent.click(view.getByText(/Lock through/));
  expect(onPeriodsChange.mock.calls[0]?.[0]).toHaveLength(2);
  fireEvent.change(view.getByLabelText("Reason"), { target: { value: "Correction" } });
  fireEvent.click(view.getByText(/Reopen/));
  expect(request).toHaveBeenCalledTimes(1);
  expect(onPeriodsChange).toHaveBeenCalledTimes(1);
});
it("lets a person create and map an account, then undo the mapping", () => {
  const onAccountsChange = vi.fn();
  const mapping = { number: "1100", year: 2026, category: "group", code: "11" };
  const view = render(
    <BookiLocaleProvider defaultCountry="US">
      <ChartOfAccounts
        maintain
        onAccountsChange={onAccountsChange}
        mapping={{ year: 2026, allowed: [mapping], suggestions: [mapping] }}
      />
    </BookiLocaleProvider>,
  );
  const inputs = view.container.querySelectorAll('[data-slot="chart-maintain"] input');
  fireEvent.change(inputs[0]!, { target: { value: "1100" } });
  fireEvent.change(inputs[1]!, { target: { value: "Cash" } });
  fireEvent.click(view.getByText("Add account"));
  expect(onAccountsChange.mock.calls[0]?.[0][0]).toMatchObject({ number: "1100", name: "Cash" });
  fireEvent.click(view.getByText(/1100 →/));
  expect(onAccountsChange.mock.calls[1]?.[0][0].groupings).toHaveLength(1);
  fireEvent.click(view.getByText("Undo edit"));
  expect(onAccountsChange.mock.calls[2]?.[0][0].groupings).toBeUndefined();
});
