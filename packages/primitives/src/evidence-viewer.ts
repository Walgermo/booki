import { definePrimitive } from "@ui-sdk/core";
export type EvidenceReference = { id: string; version: string; page: number; claimId: string };
export type EvidenceViewerOptions = { reference?: EvidenceReference; currentVersion?: string; permitted?: boolean };
export function evidenceState({ reference: ref, currentVersion, permitted }: EvidenceViewerOptions) {
  const status =
    !permitted || !ref || !Number.isSafeInteger(ref.page) || ref.page < 1 || !ref.version
      ? "unavailable"
      : ref.version !== currentVersion
        ? "stale"
        : "available";
  return {
    status,
    reference:
      status === "available" && ref ? { id: ref.id, page: ref.page, claimId: ref.claimId, version: ref.version } : null,
  };
}
export const evidenceViewer = definePrimitive({
  name: "evidence-viewer",
  options: { reference: "value", currentVersion: "string", permitted: "boolean" },
  controlled: ["status", "reference"],
  state: evidenceState,
  sync: evidenceState,
  api: (ctx) => ({ locate: () => ctx.store.get().reference }),
  slots: (slot) => ({ root: slot({ role: "group", state: (s) => ({ reference: s.reference, status: s.status }) }) }),
  agent: { actions: ["locate"] },
});
