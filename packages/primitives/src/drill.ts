import { createChange } from "@ui-sdk/core";

type DrillContext = {
  store: { get: () => Record<string, unknown>; set: (patch: Record<string, unknown>) => void };
  options: () => Record<string, unknown>;
};

/**
 * The drill every report chart shares: one item by id, or null to clear it.
 * An unknown id is refused with the ids that exist, from the catalogue:
 * `refuse` makes that error from the chart's own slice, so a chart does not
 * load the whole catalogue for one sentence.
 */
export function createDrill(
  context: DrillContext,
  ids: () => string[],
  refuse: (params: { id: string; ids: string }) => Error,
  refresh: () => void,
) {
  const change = createChange(context as never) as unknown as (
    key: string,
    value: unknown,
    details: { reason: string; event?: Event },
  ) => boolean;
  return (value: unknown, event?: Event) => {
    if (value === null || value === undefined || value === "") {
      if (!event && context.store.get().drill === null) return true;
      const ok = change("drill", null, { reason: "clear-drill", event });
      if (ok) refresh();
      return ok;
    }
    const id = String(value);
    const listed = ids();
    if (!listed.includes(id)) {
      throw refuse({
        id,
        ids: `${listed.slice(0, 20).join(", ") || "none"}${listed.length > 20 ? `, … (${listed.length})` : ""}`,
      });
    }
    if (!event && context.store.get().drill === id) return true;
    const ok = change("drill", id, { reason: "drill", event });
    if (ok) refresh();
    return ok;
  };
}

/** Runs a person's action and shows its refusal in the control. */
export function shownIn<T>(context: DrillContext, run: () => T): T {
  try {
    return run();
  } catch (error) {
    context.store.set({ refusal: (error as Error).message });
    throw error;
  }
}
