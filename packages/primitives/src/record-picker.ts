import { createChange, definePrimitive } from "@ui-sdk/core";
import { fieldMessages } from "@booki-aui/core/msg/field";
export type RecordChoice = { id: string; label: string; inactive?: boolean };
export type RecordPickerOptions = {
  items?: readonly RecordChoice[];
  selected?: string;
  search?: string;
  onSelectedChange?: (
    id: string,
    details: { reason: string; source?: string; cancel?: () => void; event?: Event },
  ) => void;
  onSearchChange?: (text: string) => void;
};
function listed(items: readonly RecordChoice[] = []) {
  const count = new Map<string, number>();
  for (const item of items) count.set(item.id, (count.get(item.id) ?? 0) + 1);
  return items.filter((i) => i.id && count.get(i.id) === 1 && !i.inactive).map(({ id, label }) => ({ id, label }));
}
export const recordPicker = definePrimitive({
  name: "record-picker",
  options: {
    items: "value",
    selected: "string",
    search: "string",
    onSelectedChange: "callback",
    onSearchChange: "callback",
  },
  controlled: ["items", "selected", "search"],
  state: (options: RecordPickerOptions) => ({
    items: listed(options.items),
    selected: options.selected ?? "",
    search: options.search ?? "",
  }),
  sync: (options: RecordPickerOptions) => ({
    items: listed(options.items),
    ...(options.selected === undefined ? {} : { selected: options.selected }),
    ...(options.search === undefined ? {} : { search: options.search }),
  }),
  api(context) {
    const change = createChange(context);
    return {
      setSearch: (text: string, event?: Event) => change("search", String(text), { event, reason: "search" }),
      choose: (id: string, event?: Event) => {
        const items = context.store.get().items;
        if (!items.some((item) => item.id === id))
          throw fieldMessages.error("field.unknown-code", {
            value: String(id),
            items: items.map((item) => item.id + " (" + item.label + ")").join(", "),
          });
        return change("selected", id, { event, reason: "choose" });
      },
    };
  },
  slots: (slot) => ({
    root: slot({ role: "group", state: (s) => ({ items: s.items, selected: s.selected, search: s.search }) }),
    input: slot({
      attrs: (s) => ({ value: s.search, type: "search", autoComplete: "off" }),
      on: {
        input: (e, { api }) => {
          api.setSearch((e.target as HTMLInputElement).value, e);
        },
      },
    }),
    select: slot({
      attrs: (s) => ({ value: s.selected }),
      on: {
        input: (e, { api }) => {
          const id = (e.target as HTMLSelectElement).value;
          if (id) api.choose(id, e);
        },
      },
    }),
  }),
  agent: { actions: ["setSearch", "choose"] },
});
