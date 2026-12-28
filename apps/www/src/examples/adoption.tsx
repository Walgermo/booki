import { useState } from "react";
import { AgentLog, Button, useBookiField } from "@booki-aui/react";
import { agent } from "@/agent";
import { useLang } from "@/lib/lang";
import { InstallBlock } from "@/components/install-block";

export function Adoption() {
  const { t } = useLang();
  const [minor, setMinor] = useState(0);
  const [start, setStart] = useState<number>();
  const [times, setTimes] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const label = t("Existing amount in cents", "Eksisterende beløp i øre");
  const field = useBookiField(
    { kind: "amount", label, value: minor, minMinor: 0, onValueChange: setMinor },
    ({ value, change, refusal }) => (
      <label>
        {label}{" "}
        <input inputMode="numeric" value={value} onChange={(e) => change(Number(e.target.value), e.nativeEvent)} />
        {refusal}
      </label>
    ),
  );
  async function run(amount: number) {
    const entry = agent.snapshot().find((e) => e.label === label && e.actions.includes("setMinor"));
    if (!entry || start === undefined) return;
    setBusy(true);
    try {
      const answer = await agent.act({ steps: [{ ref: entry.ref, action: "setMinor", args: [amount] }] });
      const outcome = answer.ok ? t("First action", "Første handling") : t("First refusal", "Første avvisning");
      setResult(outcome);
      setTimes((old) => ({ ...old, [outcome]: old[outcome] ?? Math.round(performance.now() - start) }));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="grid gap-4">
      <p>
        {t(
          "Keep the existing input. Give useBookiField its value in minor units and forward the original event with change. Run the bridge against the same field. These local timings cover your practice session only.",
          "Behold feltet. Gi useBookiField beløpet i øre og send hendelsen videre med change. Kjør agentbroen på samme felt. Tidene gjelder bare denne lokale øvelsen.",
        )}
      </p>
      <div className="site-sheet grid gap-3 p-5">
        {field}
        <div className="flex flex-wrap gap-2">
          <Button
            disabled={busy}
            onClick={() => {
              setTimes({});
              setStart(performance.now());
              setResult("");
            }}
          >
            {t("Start timer", "Start tidtaking")}
          </Button>
          <Button disabled={busy || start === undefined} onClick={() => void run(1250)}>
            setMinor(1250)
          </Button>
          <Button disabled={busy || start === undefined} onClick={() => void run(0.5)}>
            setMinor(0.5)
          </Button>
        </div>
        <output>
          {result}{" "}
          {Object.entries(times).map(([key, ms]) => (
            <span key={key}>
              {" "}
              · {key} {ms} ms
            </span>
          ))}
        </output>
        <AgentLog agent={agent} maxHeight="10rem" />
      </div>
      <InstallBlock
        label="React"
        language="jsx"
        command={`import { createBookiAgent, createBookiHistory, AgentLog, attachAudit, registerTools } from "@booki-aui/react"

// Initialize once in the browser. Provide a redacted audit sink.
const agent = createBookiAgent({ agentId: "assistant", allow: step => !step.confirm })
const history = createBookiHistory(agent)
const detach = attachAudit(agent, audit, { agentId: "assistant" })
const unregister = registerTools(agent, { allow: "bridge", audit, agentId: "assistant" })
// Render <AgentLog agent={agent} /> and expose history.undoSource("agent") for reversible edits.
// Call detach() and unregister() when leaving the screen.`}
      />
      <p>
        {t(
          "Use AgentLog for visible feedback and createBookiHistory for reversible edits. Record the original actor with attachAudit. A PERSON_ONLY server response means stop and hand the decision to an authorized person. Never retry with a different identity.",
          "Vis handlinger med AgentLog og bruk createBookiHistory for endringer som kan angres. Registrer aktøren med attachAudit. PERSON_ONLY betyr at en autorisert person må avgjøre saken. Ikke prøv med en annen identitet.",
        )}
      </p>
      <p>
        {t(
          "For asynchronous writes use createBookiSave with the controlled value and save status. Check the actor and version inside a server transaction with guardSave. Store the receipt with the write and retry only outstanding IDs.",
          "Bruk createBookiSave med kontrollert verdi og lagringsstatus ved asynkrone endringer. Kontroller aktør og versjon med guardSave i en transaksjon på serveren. Lagre kvitteringen samtidig og prøv bare utestående ID-er på nytt.",
        )}
      </p>
      <InstallBlock
        label={t("Server handler", "På serveren")}
        language="javascript"
        command={`import { guard, toHttp } from "@booki-aui/core/server"
// actor and scope come from authenticated server context
const verdict = guard({ actor, scope }, "audit.sign-off", () => sign(page))
return toHttp(verdict)`}
      />
    </div>
  );
}
