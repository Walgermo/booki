import { definePrimitive } from "@ui-sdk/core";
export type ReviewField = {
  id: string;
  label: string;
  original: string;
  current: string;
  proposed: string;
  secret?: boolean;
};
export type ReviewOptions = { fields?: ReviewField[]; version?: string; expected?: string };
export function reviewState({ fields = [], version, expected }: ReviewOptions) {
  const stale = !version || version !== expected;
  return {
    stale,
    changes: fields.map(({ id, label, original, current, secret }) => ({
      id,
      label,
      conflict: original !== current,
      protected: Boolean(secret),
    })),
  };
}
export const changeReview = definePrimitive({
  name: "change-review",
  options: { fields: "value", version: "string", expected: "string" },
  controlled: ["changes", "stale"],
  state: reviewState,
  sync: reviewState,
  api: (ctx) => ({ inspect: () => ctx.store.get().changes }),
  slots: (slot) => ({ root: slot({ role: "group", state: (s) => ({ changes: s.changes, stale: s.stale }) }) }),
  agent: { actions: ["inspect"] },
});
