import { createParts, type Parts } from "@ui-sdk/react/primitive";
import { evidenceViewer } from "@booki-aui/primitives/evidence-viewer";
import { useBookiLocaleOptional } from "./locale.js";
export { evidenceViewer };
const TAGS = { root: "div" } as const;
const parts: Parts<typeof evidenceViewer, typeof TAGS> = createParts(evidenceViewer, TAGS);
export const EvidenceViewerRoot: typeof parts.Root = parts.Root;

import { evidenceState, type EvidenceViewerOptions } from "@booki-aui/primitives/evidence-viewer";
import type { ReactNode } from "react";
export type EvidenceViewerProps = EvidenceViewerOptions & {
  label: string;
  region?: { x: number; y: number; width: number; height: number };
  renderPage: (page: number, version: string) => ReactNode;
};
export function EvidenceViewer({ label, region, renderPage, ...options }: EvidenceViewerProps) {
  const nb = useBookiLocaleOptional().language === "nb";
  const { status, reference } = evidenceState(options);
  const valid =
    region &&
    [region.x, region.y, region.width, region.height].every((n) => Number.isFinite(n) && n >= 0) &&
    region.width > 0 &&
    region.height > 0 &&
    region.x + region.width <= 1 &&
    region.y + region.height <= 1;
  return (
    <EvidenceViewerRoot {...options} data-slot="evidence-viewer" aria-label={label}>
      {reference ? (
        <>
          <span>
            {reference.claimId} · {reference.id} · {reference.version} · {nb ? "Side" : "Page"} {reference.page}
          </span>
          <div key={JSON.stringify(reference)} data-agent-secret="" data-agent-hidden="" data-slot="evidence-page">
            {renderPage(reference.page, reference.version)}
            {valid ? (
              <span
                aria-hidden="true"
                data-slot="evidence-region"
                style={{
                  left: region.x * 100 + "%",
                  top: region.y * 100 + "%",
                  width: region.width * 100 + "%",
                  height: region.height * 100 + "%",
                }}
              />
            ) : null}
          </div>
        </>
      ) : (
        <p role="status">
          {status === "stale"
            ? nb
              ? "Kilden er endret"
              : "Source changed"
            : nb
              ? "Ingen tilgang"
              : "Source unavailable"}
        </p>
      )}
    </EvidenceViewerRoot>
  );
}
