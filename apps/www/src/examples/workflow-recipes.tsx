import { useState } from "react";
import {
  ApprovalChain,
  AuditTrail,
  DataTable,
  Button,
  RecordPicker,
  ChangeReview,
  MoneyAmount,
  personOnly,
  type ApprovalRequest,
  type AuditEvent,
} from "@booki-aui/react";
import { EvidenceViewer } from "@booki-aui/react/auditing";
import { ExchangeRateField, TaxAllocation } from "@booki-aui/react/accounting";
import { useLang } from "@/lib/lang";

const tasks = [
  { id: "R1", owner: "Alex", due: "2026-12-30", reason: "Expense split", source: "#source-document" },
  { id: "R2", owner: "Kai", due: "2026-12-31", reason: "Rate override", source: "#conversion" },
];
export function ReviewQueue() {
  const { t } = useLang();
  const [id, setId] = useState("R1");
  const [requests, setRequests] = useState<Record<string, ApprovalRequest>>({});
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const task = tasks.find((item) => item.id === id)!;
  return (
    <>
      <DataTable
        aria-label={t("Review queue", "Til vurdering")}
        rows={tasks}
        columns={[
          { id: "reason", header: t("Reason", "Årsak"), value: (r) => r.reason },
          { id: "owner", header: t("Owner", "Ansvarlig"), value: (r) => r.owner },
          { id: "due", header: t("Due", "Frist"), value: (r) => r.due },
        ]}
      />
      <RecordPicker
        scope="review"
        label={t("Review item", "Sak")}
        selected={id}
        items={tasks.map((item) => ({ id: item.id, label: item.reason }))}
        onSelectedChange={setId}
      />
      <a className="site-link" href={task.source}>
        {t("Inspect source", "Se kilde")} · {task.reason}
      </a>
      <ApprovalChain
        key={id}
        actor="reviewer"
        request={
          requests[id] ?? { id, requesterId: task.owner, amountMinor: id === "R1" ? 12500 : 24000, decisions: [] }
        }
        chain={[{ id: "review", name: t("Reviewer", "Kontrollør"), approvers: [{ id: "reviewer" }] }]}
        onRequestChange={(request, details) => {
          if (details.source === "agent") {
            details.cancel?.();
            return;
          }
          setRequests((prior) => ({ ...prior, [id]: request }));
          setEvents((prior) => [
            ...prior,
            {
              actor: "reviewer",
              action: details.reason,
              id: crypto.randomUUID(),
              at: new Date().toISOString(),
              target: id,
            },
          ]);
        }}
      />
      <AuditTrail events={events} />
    </>
  );
}
const deals = [
  { id: "D1", name: "Workshop", amountMinor: 250000, currency: "USD", source: "Offer 42" },
  { id: "D2", name: "Support", amountMinor: null, currency: "EUR", source: null },
];
export function DealHandoff() {
  const { t } = useLang();
  const [id, setId] = useState("D1");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [won, setWon] = useState<string[]>([]);
  const deal = deals.find((x) => x.id === id)!;
  return (
    <>
      <RecordPicker
        scope="sales"
        label={t("Deal", "Avtale")}
        items={deals.map((x) => ({ id: x.id, label: x.name }))}
        selected={id}
        onSelectedChange={setId}
      />
      <p>
        {deal.name} ·{" "}
        {deal.amountMinor === null || !deal.source ? (
          t("Amount and source needed", "Mangler beløp og kilde")
        ) : (
          <>
            <MoneyAmount value={deal.amountMinor} currency={deal.currency} /> · {deal.source}
          </>
        )}
      </p>
      <Button
        disabled={!deal.source || deal.amountMinor === null || Boolean(drafts[id])}
        onClick={() => setDrafts((old) => ({ ...old, [id]: old[id] ?? "Q-" + id }))}
      >
        {t("Prepare quote", "Lag tilbudsutkast")}
      </Button>
      {drafts[id] ? (
        <p role="status">
          {drafts[id]} · {deal.name} · {deal.currency} · {t("Draft only", "Kun utkast")}
        </p>
      ) : null}
      <Button
        data-agent-confirm={personOnly("Only a person marks a deal won")}
        disabled={!drafts[id] || won.includes(id)}
        onClick={() => setWon((old) => [...old, id])}
      >
        {won.includes(id) ? t("Won", "Vunnet") : t("Mark won", "Merk vunnet")}
      </Button>
    </>
  );
}
type ImportRow = Record<string, string>;
const sample = [
  { ref: "A", cents: "1250" },
  { ref: "C", cents: "?" },
  { ref: "B", cents: "480" },
  { ref: "B", cents: "450" },
];
export function dryRun(rows: ImportRow[], key: string, amount: string, accepted: ReadonlySet<number>) {
  // A corrected row may come before an already accepted reference.
  const seen = new Set([...accepted].map((index) => rows[index]?.[key]?.trim()));
  return rows.map((row, index) => {
    const ref = row[key]?.trim();
    const value = row[amount]?.trim();
    const valid = key !== amount && ref && /^\d+$/.test(value ?? "") && Number.isSafeInteger(Number(value));
    const status = accepted.has(index) ? "accepted" : !valid ? "invalid" : seen.has(ref!) ? "duplicate" : "ready";
    if (valid) seen.add(ref!);
    return { id: String(index + 1), index, status, minor: valid ? Number(value) : null };
  });
}
export function ImportMapper() {
  const { t } = useLang();
  const [rows, setRows] = useState<ImportRow[]>(sample);
  const [accepted, setAccepted] = useState(new Set<number>());
  const [key, setKey] = useState("ref");
  const [amount, setAmount] = useState("cents");
  const preview = dryRun(rows, key, amount, accepted);
  const ready = preview.filter((row) => row.status === "ready");
  const columns = Object.keys(sample[0]!).map((id) => ({ id, label: id }));
  return (
    <>
      {accepted.size === 0 ? (
        <>
          <RecordPicker
            scope="columns"
            label={t("Reference column", "Referansekolonne")}
            items={columns}
            selected={key}
            onSelectedChange={setKey}
          />
          <RecordPicker
            scope="columns"
            label={t("Minor units column", "Kolonne med minste enhet")}
            items={columns}
            selected={amount}
            onSelectedChange={setAmount}
          />
        </>
      ) : null}
      <DataTable
        aria-label={t("Dry run", "Forhåndsvisning")}
        noExport
        rows={preview}
        columns={[
          { id: "row", header: t("Row", "Rad"), value: (row) => row.id },
          { id: "status", header: "Status", value: (row) => row.status },
          { id: "minor", header: t("Cents", "Cent"), value: (row) => row.minor },
        ]}
      />
      <div data-agent-hidden="" data-agent-secret="">
        {preview
          .filter((row) => row.status === "duplicate" || row.status === "invalid")
          .map(({ index, id }) => (
            <div key={id}>
              {id}{" "}
              {Object.keys(sample[0]!).map((column) => (
                <label key={column}>
                  {column}{" "}
                  <input
                    aria-label={t("Row", "Rad") + " " + id + " · " + column}
                    value={rows[index]![column]}
                    onChange={(event) =>
                      setRows(rows.map((row, i) => (i === index ? { ...row, [column]: event.target.value } : row)))
                    }
                  />
                </label>
              ))}
            </div>
          ))}
      </div>
      <Button
        disabled={!ready.length}
        data-agent-confirm={personOnly("A person accepts reviewed rows")}
        onClick={() => setAccepted((old) => new Set([...old, ...ready.map((row) => row.index)]))}
      >
        {t("Accept ready rows", "Godta klare rader")} ({ready.length})
      </Button>
    </>
  );
}
export function WorkflowRecipes() {
  const { t } = useLang();
  const [version, setVersion] = useState("v1");
  const [chosen, setChosen] = useState<string[]>([]);
  return (
    <section className="my-10 grid min-w-0 gap-6" id="workflow-recipes">
      <h2>{t("Workflows with a human review", "Arbeidsflyter med menneskelig kontroll")}</h2>
      <p>
        {t(
          "These examples use local sample data. Nothing is submitted to a service.",
          "Eksemplene bruker lokale testdata. Ingen opplysninger sendes til en tjeneste.",
        )}
      </p>
      <div className="site-sheet grid min-w-0 gap-4 p-5">
        <h3>ReviewQueue · RecordPicker</h3>
        <ReviewQueue />
      </div>
      <div id="source-document" className="site-sheet grid gap-4 p-5">
        <h3>EvidenceViewer · TaxAllocation</h3>
        <EvidenceViewer
          label={t("Receipt", "Kvittering")}
          permitted
          reference={{ id: "Receipt 12", claimId: "R1", version: "2", page: 1 }}
          currentVersion="2"
          region={{ x: 0.05, y: 0.28, width: 0.85, height: 0.5 }}
          renderPage={() => <div className="p-8">Workshop · $125.00 · Tax $25.00</div>}
        />
        <TaxAllocation
          allocation={{
            grossMinor: 12500,
            vatMinor: 2500,
            deductibleBps: 5000,
            expense: "6100",
            tax: "1400",
            payable: "2100",
          }}
        />
      </div>
      <div id="conversion" className="site-sheet grid gap-4 p-5">
        <h3>ExchangeRateField · ChangeReview</h3>
        <ExchangeRateField
          input={{
            amountMinor: 20000,
            from: "EUR",
            to: "USD",
            date: "2026-12-01",
            rate: { date: "2026-12-01", from: "EUR", to: "USD", rateScaled: 1200000, source: "Example" },
          }}
        />
        <ChangeReview
          fields={[
            { id: "1", label: "Rate", original: "1.1", current: "1.2", proposed: "1.3" },
            {
              id: "2",
              label: "Region",
              original: "West",
              current: chosen.includes("2") ? "East" : "West",
              proposed: "East",
            },
          ]}
          expected={version}
          version="v2"
          onReload={() => setVersion("v2")}
          onApply={(ids) => setChosen(ids)}
        />
      </div>
      <div className="site-sheet grid min-w-0 gap-4 p-5">
        <h3>DealHandoff</h3>
        <DealHandoff />
      </div>
      <div className="site-sheet grid min-w-0 gap-4 p-5">
        <h3>ImportMapper</h3>
        <ImportMapper />
      </div>
    </section>
  );
}
