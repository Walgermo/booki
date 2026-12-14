import { dateMessages } from "@booki-aui/core/msg/date";
import { lockOptions, lockState } from "@booki-aui/primitives/lock";
import { createChange, definePrimitive, dispatch } from "@ui-sdk/core";
import { isIsoDate } from "./use-booki-field-date.js";

/**
 * The period kind of `useBookiField`: a start and an end date the product's own
 * range picker sets in one gesture, so they change together or not at all.
 *
 * The snapshot has both dates, and the two as one text, "2026-01-01/2026-03-31"
 * (the ISO 8601 interval), under `period` and `value`: `expect` compares one
 * value, and undo puts one key back.
 *
 * Renders as `<div role="group" data-slot="field-period">`.
 */

/** ISO `YYYY-MM-DD` for both, or `""` for both when there is none. */
export type BookiFieldPeriod = { start: string; end: string };

export type BookiFieldPeriodOptions = {
  value?: BookiFieldPeriod;
  /** The field may hold no period: `setPeriod("", "")` or `setPeriod(null)` clears it. */
  allowEmpty?: boolean;
  /** `false`: the root takes no `role="group"`, for a field that has its own labelled group. */
  group?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  onValueChange?: (period: BookiFieldPeriod, details: { reason: string; source?: string }) => void;
};

export type BookiFieldPeriodState = {
  start: string;
  end: string;
  /** Both dates as "start/end", or "" for none. */
  period: string;
  /** The same text, under the key `expect` compares. */
  value: string;
  /** What `setPeriod` takes. */
  periodFormat: string;
  refusal: string | null;
  allowEmpty: boolean;
  /** The root is a `role="group"`; false when the product's field has its own. */
  group: boolean;
  disabled: boolean;
  readOnly: boolean;
};

const FORMAT = 'setPeriod("YYYY-MM-DD", "YYYY-MM-DD"): the start, then the end';

const isNone = (value: unknown): boolean => value === undefined || value === null || value === "";

function held(value: BookiFieldPeriod | undefined) {
  const { start, end } = value ?? { start: "", end: "" };
  const period = start === "" && end === "" ? "" : `${start}/${end}`;
  return { start, end, period, value: period };
}

export const bookiFieldPeriod = definePrimitive({
  name: "field-period",
  options: {
    value: "value",
    allowEmpty: "boolean",
    group: "boolean",
    ...lockOptions,
    onValueChange: "callback",
  },
  controlled: ["value", "period", "start", "end", "periodFormat", "refusal"],
  state: (options: BookiFieldPeriodOptions): BookiFieldPeriodState => ({
    ...held(options.value),
    periodFormat: FORMAT,
    refusal: null,
    allowEmpty: options.allowEmpty ?? false,
    group: options.group ?? true,
    ...lockState(options),
  }),
  sync: (options: BookiFieldPeriodOptions): Partial<BookiFieldPeriodState> => {
    const next: Partial<BookiFieldPeriodState> = { ...lockState(options) };
    if (options.group !== undefined) next.group = options.group;
    if (options.allowEmpty !== undefined) next.allowEmpty = options.allowEmpty;
    if (options.value !== undefined) Object.assign(next, held(options.value));
    return next;
  },
  api: (context) => {
    const change = createChange(context);

    function commit(next: BookiFieldPeriod, reason: string, event?: Event): boolean {
      const { start, end, period } = context.store.get();
      const after = held(next);
      if (after.period === period) return false;
      // The product hears the change first and may cancel it.
      if (dispatch(context, "onValueChange", next, { reason, event })) return false;
      const ok = change("period", after.period, { reason, event });
      if (ok) context.store.set(after);
      // Controlled: the product passes the value back through sync; until it
      // does, the field keeps the value it holds.
      if (ok && context.options().value !== undefined) context.store.set(held({ start, end }));
      return ok;
    }

    return {
      /**
       * Agent and product path: two ISO dates that exist, the start no later than the end. Takes
       * "start/end" as one text too, which is what the snapshot holds and undo puts back.
       * With `allowEmpty`, no start and no end clears it.
       */
      setPeriod: (from: unknown, to?: unknown, event?: Event): boolean => {
        if (context.store.get().allowEmpty && isNone(from) && isNone(to)) {
          return commit({ start: "", end: "" }, "clear", event);
        }
        const one = isNone(to) && typeof from === "string" ? from.split("/") : [];
        const [start, end] = one.length === 2 ? one : [from, to];
        if (typeof start !== "string" || typeof end !== "string" || start === "" || end === "") {
          throw dateMessages.error("date.period-two-dates");
        }
        const wrong = [start, end].find((date): boolean => !isIsoDate(date));
        if (wrong !== undefined) throw dateMessages.error("date.invalid", { value: wrong.slice(0, 80) });
        if (end < start) throw dateMessages.error("date.period-reversed", { start, end });
        return commit({ start, end }, "set-period", event);
      },
      showRefusal: (message: string | null) => context.store.set({ refusal: message }),
    };
  },
  slots: (slot) => ({
    // Names the field for the agent when the root takes no `aria-label` (`group: false`).
    label: slot({ attrs: () => ({ "data-slot": "visually-hidden" }) }),
    root: slot({
      role: (state) => (state.group ? "group" : undefined),
      roles: ["group"],
      attrs: (state) => ({
        "data-slot": "field-period",
        "data-disabled": state.disabled ? "" : undefined,
        "data-readonly": state.readOnly ? "" : undefined,
      }),
      state: (state) => ({ start: state.start, end: state.end, value: state.value, refusal: state.refusal }),
    }),
  }),
  agent: { actions: ["setPeriod"] },
});
