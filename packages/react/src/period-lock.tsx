import { lockThrough } from "@booki-aui/core/period-lock";
import { personOnly } from "@booki-aui/primitives/person-only";
import { useState } from "react";
import { usePart, usePrimitive } from "@ui-sdk/react/primitive";
import type { SaveStatus } from "@booki-aui/core/save";
import { SaveFeedback } from "./save-feedback.js";
import { formatPeriod } from "@booki-aui/core/period";
import type { BookiChangeDetails } from "./change-details.js";
import { type PeriodState, type PeriodStatus } from "@booki-aui/core/period-lock";
import { createParts, type Parts } from "@ui-sdk/react/primitive";
import { useAccessFor } from "./access.js";
import { useBookiLocaleOptional, wordLocale } from "./locale.js";
import { useSay } from "./say.js";
import { useWorkflowCopy } from "./workflow-copy.js";
import { periodLock } from "@booki-aui/primitives/period-lock";

const TAGS = { root: "div", set: "button" } as const;
// Typed by name, so the declarations refer to the definition instead of spelling it out per part.
const parts: Parts<typeof periodLock, typeof TAGS> = createParts(periodLock, TAGS);
const PeriodLockRoot: (typeof parts)["Root"] = parts.Root;
const PeriodLockSet: (typeof parts)["Set"] = parts.Set;

export type PeriodLockProps = {
  compact?: boolean;
  /** Host re-authorizes the person, writes an audit row and supplies refreshed periods. */
  reopen?: {
    canRequest: (period: PeriodState) => boolean;
    request: (period: PeriodState, reason: string, event: Event) => void;
  };
  save?: SaveStatus;
  /** The period codes to list, e.g. `["2026-01", "2026-02"]`. */
  codes: string[];
  periods?: PeriodState[];
  defaultPeriods?: PeriodState[];
  onPeriodsChange?: (periods: PeriodState[], details: BookiChangeDetails) => void;
  className?: string;
  "aria-label"?: string;
};

/** Composed period list: each period, its status, and the buttons that change it. */
function PeriodLock({
  compact,
  reopen,
  save,
  codes,
  periods,
  defaultPeriods,
  onPeriodsChange,
  className,
  "aria-label": ariaLabel,
}: PeriodLockProps) {
  const copy = useWorkflowCopy();
  const nb = useBookiLocaleOptional().language === "nb";
  const [target, setTarget] = useState("");
  const [reason, setReason] = useState("");

  function accessDenied() {
    return access.denied?.setStatus || save?.status === "pending" || save?.status === "stale";
  }
  const { profile } = useBookiLocaleOptional();
  const say = useSay();
  const access = useAccessFor({ setStatus: "period.close" });
  const label: Record<PeriodStatus, string> = {
    open: copy.open,
    "soft-closed": copy.softClosed,
    "hard-closed": copy.hardClosed,
  };
  const handle = usePrimitive(periodLock, { save, periods, defaultPeriods, denied: access.denied, onPeriodsChange });
  return usePart(
    handle,
    "root",
    {},
    {
      className,
      "aria-label": ariaLabel ?? copy.periods,
      children: (state: { periods: PeriodState[]; refusal: string }) => (
        <>
          <SaveFeedback save={save} />
          {compact ? (
            <div data-slot="period-strip">
              {codes
                .filter((c) => /^\d{4}-\d{2}$/.test(c))
                .map((code) => {
                  const entry = state.periods.find((p) => p.code === code);
                  return (
                    <button
                      type="button"
                      key={code}
                      aria-pressed={target === code}
                      onClick={() => {
                        setTarget(code);
                        setReason("");
                      }}
                    >
                      {code} · {label[entry?.status ?? "open"]}
                    </button>
                  );
                })}
              {target && codes.includes(target)
                ? (() => {
                    const entry = state.periods.find((p) => p.code === target);
                    const { changed } = lockThrough(state.periods, target);
                    return (
                      <div data-slot="period-preview">
                        <p>
                          {target} {entry?.lockedBy} {entry?.lockedAt}
                        </p>
                        {changed.length ? (
                          <>
                            <p>{changed.join(", ")}</p>
                            <button
                              type="button"
                              data-person-only={personOnly("Locking periods requires a person")}
                              disabled={Boolean(accessDenied())}
                              onClick={(e) => handle.api.lockThrough(target, e.nativeEvent)}
                            >
                              {nb ? "Lås til og med" : "Lock through"} {target}
                            </button>
                          </>
                        ) : null}
                        {entry && entry.status !== "open" && reopen?.canRequest(entry) ? (
                          <>
                            <input
                              data-agent-secret=""
                              aria-label={nb ? "Begrunnelse" : "Reason"}
                              value={reason}
                              onChange={(e) => setReason(e.target.value)}
                            />
                            <button
                              type="button"
                              data-person-only={personOnly("Reopening requires a person")}
                              disabled={!reason.trim() || Boolean(accessDenied())}
                              onClick={(e) => {
                                reopen.request(entry, reason.trim(), e.nativeEvent);
                                setReason("");
                              }}
                            >
                              {copy.reopenPeriod}
                            </button>
                          </>
                        ) : null}
                      </div>
                    );
                  })()
                : null}
            </div>
          ) : (
            <table data-slot="period-lock-table">
              <thead>
                <tr>
                  <th>{copy.period}</th>
                  <th>{copy.status}</th>
                  <th>
                    <span data-slot="visually-hidden">{copy.status}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {codes.map((code) => {
                  const status = state.periods.find((p) => p.code === code)?.status ?? "open";
                  const name = formatPeriod(code, wordLocale(profile));
                  return (
                    <tr key={code} data-status={status}>
                      <td>{name}</td>
                      <td data-slot="period-lock-status">
                        {label[status]} {state.periods.find((p) => p.code === code)?.lockedBy}{" "}
                        {state.periods.find((p) => p.code === code)?.lockedAt}
                      </td>
                      <td data-slot="period-lock-actions">
                        {status === "open" ? (
                          <PeriodLockSet value={`${code}|soft-closed`} aria-label={`${copy.closePeriod}: ${name}`}>
                            {copy.closePeriod}
                          </PeriodLockSet>
                        ) : null}
                        {status === "soft-closed" ? (
                          <>
                            <PeriodLockSet value={`${code}|hard-closed`} aria-label={`${copy.lockPeriod}: ${name}`}>
                              {copy.lockPeriod}
                            </PeriodLockSet>
                            <PeriodLockSet
                              value={`${code}|open`}
                              data-variant="secondary"
                              aria-label={`${copy.reopenPeriod}: ${name}`}
                            >
                              {copy.reopenPeriod}
                            </PeriodLockSet>
                          </>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
          {state.refusal ? (
            <p data-slot="period-lock-error" role="alert">
              {say(state.refusal)}
            </p>
          ) : null}
        </>
      ),
    },
    "div",
  );
}

export { PeriodLock, PeriodLockRoot, PeriodLockSet, periodLock };
export type { PeriodState, PeriodStatus };
