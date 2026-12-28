import { createParts, type Parts } from "@ui-sdk/react/primitive";
import { recordPicker, type RecordChoice, type RecordPickerOptions } from "@booki-aui/primitives/record-picker";
import { useState, useEffect, useMemo } from "react";
import { useBookiLocaleOptional } from "./locale.js";
export { recordPicker, type RecordChoice };
const TAGS = { root: "div", input: "input", select: "select" } as const;
const parts: Parts<typeof recordPicker, typeof TAGS> = createParts(recordPicker, TAGS);
export const RecordPickerRoot: typeof parts.Root = parts.Root;
type Page = { items: readonly RecordChoice[]; more: boolean };
export type RecordPickerProps = Pick<RecordPickerOptions, "selected" | "onSelectedChange"> & {
  label: string;
  scope: string;
  items?: readonly RecordChoice[];
  pageSize?: number;
  load?: (options: {
    scope: string;
    search: string;
    page: number;
    limit: number;
    signal: AbortSignal;
  }) => Promise<Page>;
};
export function RecordPicker(props: RecordPickerProps) {
  return <ScopedPicker key={props.scope} {...props} />;
}
function ScopedPicker({
  items = [],
  label,
  scope,
  selected,
  onSelectedChange,
  load,
  pageSize = 20,
}: RecordPickerProps) {
  const nb = useBookiLocaleOptional().language === "nb";
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const limit = Number.isSafeInteger(pageSize) && pageSize > 0 ? pageSize : 20;
  const request = useMemo(() => ({ search, page, scope, limit, load }), [search, page, scope, limit, load]);
  const [remote, setRemote] = useState<{ request: typeof request; result?: Page }>();
  useEffect(() => {
    if (!request.load) return;
    const controller = new AbortController();
    const { scope, search, page, limit } = request;
    void request.load({ scope, search, page, limit, signal: controller.signal }).then(
      (result) => {
        if (!controller.signal.aborted) setRemote({ request, result });
      },
      () => {
        if (!controller.signal.aborted) setRemote({ request });
      },
    );
    return () => controller.abort();
  }, [request]);
  const list = useMemo(() => {
    const counts = new Map<string, number>();
    for (const row of items) counts.set(row.id, (counts.get(row.id) ?? 0) + 1);
    const query = search.toLowerCase();
    return items.filter(
      (i) => !i.inactive && counts.get(i.id) === 1 && (i.id + " " + i.label).toLowerCase().includes(query),
    );
  }, [items, search]);
  const result = load
    ? remote?.request === request
      ? remote.result
      : undefined
    : { items: list.slice(page * limit, (page + 1) * limit), more: list.length > (page + 1) * limit };
  return (
    <RecordPickerRoot
      data-slot="record-picker"
      aria-label={label}
      items={result?.items ?? []}
      selected={selected}
      onSelectedChange={onSelectedChange}
      search={search}
      onSearchChange={(value) => {
        setSearch(value);
        setPage(0);
      }}
    >
      {({ items }: { items: RecordChoice[] }) => (
        <>
          <parts.Input aria-label={label + (nb ? " · søk" : " · search")} />
          <parts.Select aria-label={label}>
            {selected && !items.some((i) => i.id === selected) ? (
              <option disabled value={selected}>
                {selected}
              </option>
            ) : null}
            <option value="" disabled>
              {label}
            </option>
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} · {item.label}
              </option>
            ))}
          </parts.Select>
          {!result ? (
            <span role="status">
              {remote?.request === request ? (nb ? "Kunne ikke hente" : "Could not load") : nb ? "Henter…" : "Loading…"}
            </span>
          ) : null}
          {page > 0 || result?.more ? (
            <div>
              <button type="button" disabled={!page} onClick={() => setPage(page - 1)}>
                {nb ? "Forrige" : "Previous"}
              </button>{" "}
              {page + 1}{" "}
              <button type="button" disabled={!result?.more} onClick={() => setPage(page + 1)}>
                {nb ? "Neste" : "Next"}
              </button>
            </div>
          ) : null}
        </>
      )}
    </RecordPickerRoot>
  );
}
