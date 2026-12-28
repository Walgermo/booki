import { createParts, type Parts } from "@ui-sdk/react/primitive";
import { changeReview } from "@booki-aui/primitives/change-review";
import { useBookiLocaleOptional } from "./locale.js";
export { changeReview };
const TAGS = { root: "div" } as const;
const parts: Parts<typeof changeReview, typeof TAGS> = createParts(changeReview, TAGS);
export const ChangeReviewRoot: typeof parts.Root = parts.Root;

import { reviewState, type ReviewField } from "@booki-aui/primitives/change-review";
import { personOnly } from "@booki-aui/primitives/person-only";
import { useState } from "react";
export type ChangeReviewProps = {
  fields: ReviewField[];
  version: string;
  expected: string;
  onReload: () => void;
  onApply: (ids: string[], version: string, event: Event) => void;
  label?: string;
};
export function ChangeReview(props: ChangeReviewProps) {
  return <Review key={JSON.stringify([props.version, props.expected, props.fields])} {...props} />;
}
function Review({ fields, version, expected, onReload, onApply, label }: ChangeReviewProps) {
  const nb = useBookiLocaleOptional().language === "nb";
  const { changes, stale } = reviewState({ fields, version, expected });
  const [selected, set] = useState<string[]>([]);
  return (
    <ChangeReviewRoot
      fields={fields}
      expected={expected}
      version={version}
      data-slot="change-review"
      aria-label={label ?? (nb ? "Se endringer" : "Review changes")}
    >
      <p>{nb ? "Opprinnelig · foreslått · nå" : "Original · proposed · current"}</p>
      {fields.map((item, i) => {
        const conflict = changes[i]!.conflict || fields.filter((f) => f.id === item.id).length !== 1;
        return (
          <label key={i}>
            <input
              type="checkbox"
              disabled={conflict || stale || item.secret}
              checked={selected.includes(item.id)}
              onChange={(e) => set(e.target.checked ? [...selected, item.id] : selected.filter((x) => x !== item.id))}
            />{" "}
            {item.label} · {item.secret ? "•••" : [item.original, item.proposed, item.current].join(" · ")}{" "}
            {conflict ? (nb ? "Konflikt" : "Conflict") : ""}
          </label>
        );
      })}
      {stale ? <p role="alert">{nb ? "Ny versjon tilgjengelig" : "A newer version is available"}</p> : null}
      <button type="button" onClick={onReload}>
        {nb ? "Last på nytt" : "Reload"}
      </button>
      <button
        type="button"
        data-person-only={personOnly("Applying a proposal needs a person")}
        disabled={!selected.length || stale}
        onClick={(event) => {
          onApply(selected, version, event.nativeEvent);
          set([]);
        }}
      >
        {nb ? "Bruk valgte" : "Apply selected"}
      </button>
    </ChangeReviewRoot>
  );
}
