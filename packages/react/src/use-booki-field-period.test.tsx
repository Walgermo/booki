import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { mount } from "@ui-sdk/core/testing";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  BOOKI_HISTORY_KEYS,
  BookiLocaleProvider,
  bookiFieldPeriod,
  createBookiAgent,
  createBookiHistory,
  useBookiField,
  type BookiFieldPeriod,
  type BookiFieldPeriodArgs,
} from "./index.js";

afterEach(() => cleanup());

// A range picker the product already has: one gesture gives both dates, and it keeps its own copy.
function RangePicker(props: { start: string; end: string; onChange: (start: string, end: string, e: Event) => void }) {
  const [shown] = useState(`${props.start} – ${props.end}`);
  return (
    <div>
      <output>{shown}</output>
      <button type="button" onClick={(e) => props.onChange("2026-04-01", "2026-06-30", e.nativeEvent)}>
        Q2
      </button>
      <button type="button" onClick={(e) => props.onChange("2026-06-30", "2026-04-01", e.nativeEvent)}>
        Backwards
      </button>
    </div>
  );
}

function PeriodField(props: Omit<BookiFieldPeriodArgs, "kind" | "label">) {
  return useBookiField({ kind: "period", label: "Periode", ...props }, ({ value, change, refusal }) => (
    <div>
      <RangePicker key={`${value.start}/${value.end}`} start={value.start} end={value.end} onChange={change} />
      {refusal ? <p role="alert">{refusal}</p> : null}
    </div>
  ));
}

const Q1 = { start: "2026-01-01", end: "2026-03-31" };

function Owned({ from = Q1, onValueChange, ...rest }: Partial<BookiFieldPeriodArgs> & { from?: BookiFieldPeriod }) {
  const [value, setValue] = useState(from);
  return (
    <PeriodField
      {...rest}
      value={value}
      onValueChange={(next, details) => {
        setValue(next);
        onValueChange?.(next, details);
      }}
    />
  );
}

type Result = { ok: boolean; error?: { message: string } };
const entryOf = (agent: ReturnType<typeof createBookiAgent>) =>
  agent.snapshot().filter((c) => c.component === "field-period") as unknown as Record<string, unknown>[];

describe("useBookiField kind period", () => {
  it("held by the primitive itself, every key follows the change", () => {
    const view = mount(bookiFieldPeriod as never, {} as never, "<root></root>");
    try {
      const api = view.api as unknown as { setPeriod: (...args: unknown[]) => boolean };
      expect(api.setPeriod("2026-01-01", "2026-03-31")).toBe(true);
      const text = "2026-01-01/2026-03-31";
      expect(view.state).toMatchObject({ ...Q1, period: text, value: text });
      expect(api.setPeriod(text)).toBe(false);
    } finally {
      view.unmount();
    }
  });

  it("is one snapshot entry with both dates", () => {
    const agent = createBookiAgent({ agentId: "test" });
    render(<Owned />);
    expect(entryOf(agent)).toEqual([
      expect.objectContaining({
        label: "Periode",
        ...Q1,
        value: "2026-01-01/2026-03-31",
        refusal: null,
        actions: ["setPeriod"],
      }),
    ]);
    expect(entryOf(agent)[0]!.periodFormat).toContain("YYYY-MM-DD");
  });

  it("an agent sets both in one change, and an uncontrolled picker keyed by the value shows them", async () => {
    const agent = createBookiAgent({ agentId: "test" });
    const onValueChange = vi.fn();
    render(<Owned onValueChange={onValueChange} />);
    const result = (await agent.act({
      steps: [
        { ref: "Periode", action: "setPeriod", args: ["2026-07-01", "2026-09-30"] },
        { ref: "Periode", action: "expect", args: ["2026-07-01/2026-09-30"] },
      ],
    })) as Result;
    expect(result.ok).toBe(true);
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]).toMatchObject([
      { start: "2026-07-01", end: "2026-09-30" },
      { reason: "set-period", source: "agent" },
    ]);
    expect(screen.getByRole("status").textContent).toBe("2026-07-01 – 2026-09-30");
    const wrong = (await agent.act({
      steps: [{ ref: "Periode", action: "expect", args: ["2026-07-01/2026-07-31"] }],
    })) as Result;
    expect(wrong.error?.message).toMatch(/is "2026-07-01\/2026-09-30", not "2026-07-01\/2026-07-31"/);
  });

  it("a person's pick is one change, and theirs", () => {
    const onValueChange = vi.fn();
    render(<Owned onValueChange={onValueChange} />);
    fireEvent.click(screen.getByText("Q2"));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]![0]).toEqual({ start: "2026-04-01", end: "2026-06-30" });
    expect(onValueChange.mock.calls[0]![1].source).not.toBe("agent");
  });

  it("refuses a person's period that ends before it starts, in the screen's language, and keeps the old one", () => {
    const agent = createBookiAgent({ agentId: "test" });
    const onValueChange = vi.fn();
    render(
      <BookiLocaleProvider country="US">
        <Owned onValueChange={onValueChange} />
      </BookiLocaleProvider>,
    );
    fireEvent.click(screen.getByText("Backwards"));
    expect(screen.getByRole("alert").textContent).toContain("ends 2026-04-01, before it starts 2026-06-30");
    expect(entryOf(agent)[0]).toMatchObject(Q1);
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText("Q2"));
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it.each([
    [["2026-01-01"], /two dates/],
    [[Q1], /two dates/],
    [["", ""], /two dates/],
    [["2026-01-01", ""], /two dates/],
    [["2026-02-30", "2026-03-31"], /"2026-02-30".*YYYY-MM-DD/],
    [["2026-01-01", "31.03.2026"], /"31.03.2026".*YYYY-MM-DD/],
    [["2026-03-31", "2026-01-01"], /before it starts/],
  ])("refuses an agent's %j and changes neither date", async (args, why) => {
    const agent = createBookiAgent({ agentId: "test" });
    const onValueChange = vi.fn();
    render(<Owned onValueChange={onValueChange} />);
    const result = (await agent.act({ steps: [{ ref: "Periode", action: "setPeriod", args }] })) as Result;
    expect(result.ok).toBe(false);
    expect(result.error?.message).toMatch(why);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(entryOf(agent)[0]).toMatchObject(Q1);
  });

  it("says why in Norwegian to an agent that reads Norwegian", async () => {
    const agent = createBookiAgent({ agentId: "test", language: "nb" });
    render(<Owned />);
    const result = (await agent.act({
      steps: [{ ref: "Periode", action: "setPeriod", args: ["2026-03-31", "2026-01-01"] }],
    })) as Result;
    expect(result.error?.message).toContain("Perioden slutter 2026-01-01, før den starter 2026-03-31");
  });

  it("takes one day, and with allowEmpty is cleared as a whole", async () => {
    const agent = createBookiAgent({ agentId: "test" });
    render(<Owned allowEmpty />);
    const act = async (...args: unknown[]) =>
      ((await agent.act({ steps: [{ ref: "Periode", action: "setPeriod", args }] })) as Result).ok;
    expect(await act("2026-05-17", "2026-05-17")).toBe(true);
    expect(entryOf(agent)[0]).toMatchObject({ value: "2026-05-17/2026-05-17" });
    expect(await act("2026-05-17", null)).toBe(false);
    expect(await act(null)).toBe(true);
    expect(entryOf(agent)[0]).toMatchObject({ start: "", end: "", value: "" });
  });

  it("undo puts both dates back, with the key period recorded", async () => {
    const agent = createBookiAgent({ agentId: "test" });
    const history = createBookiHistory(agent, { keys: [...BOOKI_HISTORY_KEYS, "period"] });
    try {
      render(<Owned />);
      await agent.act({ steps: [{ ref: "Periode", action: "setPeriod", args: ["2026-07-01", "2026-09-30"] }] });
      expect(entryOf(agent)[0]).toMatchObject({ start: "2026-07-01", end: "2026-09-30" });
      expect(await history.undoSource("agent")).toEqual([]);
      expect(entryOf(agent)[0]).toMatchObject(Q1);
    } finally {
      history.destroy();
    }
  });

  it("a product that does not pass the new value back keeps the old one", async () => {
    const agent = createBookiAgent({ agentId: "test" });
    render(<PeriodField value={Q1} />);
    await agent.act({ steps: [{ ref: "Periode", action: "setPeriod", args: ["2026-07-01", "2026-09-30"] }] });
    expect(entryOf(agent)[0]).toMatchObject({ ...Q1, value: "2026-01-01/2026-03-31" });
  });

  it("disabled and readOnly: no agent action, and a person's pick does nothing", () => {
    for (const lock of [{ disabled: true }, { readOnly: true }]) {
      const agent = createBookiAgent({ agentId: "test" });
      const onValueChange = vi.fn();
      render(<Owned {...lock} onValueChange={onValueChange} />);
      expect(entryOf(agent)[0]!.actions ?? []).toEqual([]);
      fireEvent.click(screen.getByText("Q2"));
      expect(onValueChange).not.toHaveBeenCalled();
      cleanup();
    }
  });

  it("group: false leaves the product's own group the only one", () => {
    const agent = createBookiAgent({ agentId: "test" });
    render(<Owned group={false} />);
    expect(screen.queryByRole("group")).toBeNull();
    expect(entryOf(agent)[0]).toMatchObject({ label: "Periode" });
  });
});
