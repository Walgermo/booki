import type { SaveStatus } from "@booki-aui/core/save";
import { useBookiLocaleOptional } from "./locale.js";
const labels = { pending: "Lagrer", saved: "Lagret", stale: "Ny versjon", refused: "Avvist", partial: "Delvis lagret" };
export function SaveFeedback({ save }: { save?: SaveStatus }) {
  const { language } = useBookiLocaleOptional();
  if (!save) return null;
  return (
    <p role="status" data-slot="save-feedback" data-status={save.status}>
      {language === "nb" ? labels[save.status] : save.status} · {save.affected.join(", ")} {save.code}
    </p>
  );
}
