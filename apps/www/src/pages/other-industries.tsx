import { useState } from "react";
import { Link } from "react-router-dom";
import { InstallBlock } from "@/components/install-block";
import { OnThisPage } from "@/components/on-this-page";
import { Section } from "@/components/section";
import { SiteAgentCursor } from "@/components/site-agent-cursor";
import { BookingActions } from "@/examples/booking-actions";
import actionsSource from "@/examples/booking-actions.tsx?raw";
import policySource from "@/examples/booking-policy.ts?raw";
import { useLang, usePageMeta } from "@/lib/lang";

const META = {
  title: { en: "Booki in your industry · Booki", nb: "Booki i din bransje · Booki" },
  description: {
    en: "Take Booki's base without accounting, declare what stays with people in a policy, and enforce it on the screen and the server.",
    nb: "Bruk basen i Booki uten regnskap, bestem i en policy hva som er forbeholdt mennesker, og håndhev det på skjermen og serveren.",
  },
};

const LAYERS = [
  {
    entry: "@booki-aui/react",
    en: "Every industry: money, tables, documents and sign-off, approval chains, charts, buttons and dialogs, and the agent's bridge, cursor and log.",
    nb: "Alle bransjer: penger, tabeller, dokumenter og signering, godkjenningskjeder, grafer, knapper og dialoger, og agentens bro, peker og logg.",
  },
  {
    entry: "/accounting",
    en: "Vouchers, invoices, payments, bank, periods and VAT.",
    nb: "Bilag, faktura, betaling, bank, perioder og mva.",
  },
  {
    entry: "/auditing",
    en: "Workpapers, findings, evidence and client requests.",
    nb: "Arbeidspapirer, funn, dokumentasjon og forespørsler til klienten.",
  },
  {
    entry: "/sales",
    en: "Pipeline, activities, forecast and recurring revenue.",
    nb: "Salgsløp, aktiviteter, prognose og gjentakende inntekt.",
  },
];

const ASK = `const press = (ref) => window.agent.act({ steps: [{ ref, action: "press", args: [] }] })

console.log(await press("Hold 14:00"))
console.log(await press("Confirm booking"))`;

const ROOT = `import { BookiAccessProvider, createBookiAgent } from "@booki-aui/react"
import { bookingPolicy } from "./booking-policy"

createBookiAgent({ policy: bookingPolicy })

<BookiAccessProvider actor={person} roles={bookingPolicy.roles} dutyRules={bookingPolicy.dutyRules}>
  {children}
</BookiAccessProvider>`;

const SERVER = `import { guard, toHttp } from "@booki-aui/core/server"
import { bookingPolicy } from "./booking-policy"

// actor comes from your sign-in: { id, kind: "person" | "agent", roles }
const verdict = guard({ actor, policy: bookingPolicy }, "booking.confirm", () => confirm(booking))
const { status, body } = toHttp(verdict) // 403 for an agent, with a sentence that says whom to ask`;

export function OtherIndustriesPage() {
  const { lang, t } = useLang();
  usePageMeta(META);
  const [held, setHeld] = useState(0);
  const [confirmed, setConfirmed] = useState(0);
  const layers = t("Choose a layer", "Velg et lag");
  const policy = t("Declare a policy", "Lag en policy");
  const tryIt = t("Try it here", "Prøv her");
  const server = t("Check it on the server", "Sjekk på serveren");
  return (
    <article>
      <SiteAgentCursor />
      <h1 className="site-page-title mt-0 mb-0">{t("Booki in your industry", "Booki i din bransje")}</h1>
      <p className="mt-4 max-w-prose text-lg text-muted-foreground">
        {t(
          "Booking, healthcare, logistics or property: take the base, leave accounting out, and declare what the agent may do and what stays with people. This page uses a booking desk.",
          "Booking, helse, logistikk eller eiendom: bruk basen, la regnskap ligge, og bestem hva agenten kan gjøre og hva som er forbeholdt mennesker. Eksemplet her er en bookingskranke.",
        )}
      </p>
      <OnThisPage
        links={[
          ["layers", layers],
          ["policy", policy],
          ["try", tryIt],
          ["server", server],
        ]}
      />
      <Section
        id="layers"
        title={layers}
        note={t("The base never imports a domain.", "Basen importerer aldri et fagområde.")}
      >
        <dl className="site-rows mt-0 mb-0">
          {LAYERS.map((layer) => (
            <div key={layer.entry}>
              <dt>
                <code>{layer.entry}</code>
              </dt>
              <dd>{lang === "nb" ? layer.nb : layer.en}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5">
          {t(
            "The base is the root of each package, and a domain is an entry of its own: ",
            "Basen er hovedinngangen i hver pakke, og hvert fagområde har sin egen inngang: ",
          )}
          <code>@booki-aui/react/accounting</code>.{" "}
          {t(
            "The rules and the packages for other frameworks are divided the same way. Coming from an earlier version? ",
            "Reglene og pakkene for andre rammeverk er delt på samme måte. Kommer du fra en tidligere versjon? ",
          )}
          <Link className="site-link" to="/docs/migrate-0-6">
            {t("See what moved", "Se hva som er flyttet")}
          </Link>
          .
        </p>
      </Section>
      <Section
        id="policy"
        title={policy}
        note={t("One list for the screen and the server.", "Én liste for både skjermen og serveren.")}
      >
        <InstallBlock label="booking-policy.ts" command={policySource.trim()} />
        <p>
          <code>personOnly</code>{" "}
          {t(
            "keeps a decision with people, whatever role the agent has.",
            "forbeholder en avgjørelse for mennesker, uansett hvilken rolle agenten har.",
          )}{" "}
          <code>confirm</code>{" "}
          {t(
            "is the sentence the button is marked with. A misspelt permission in a role or a duty is refused, with the ones that exist.",
            "er setningen knappen merkes med. En feilstavet tillatelse i en rolle eller en regel avvises, med en liste over dem som finnes.",
          )}
        </p>
        <InstallBlock label={t("The root of your app", "Roten i appen")} command={ROOT} language="jsx" />
      </Section>
      <Section
        id="try"
        title={tryIt}
        note={t("Use the buttons and your browser console.", "Bruk knappene og nettleserkonsollen.")}
      >
        <div className="site-sheet p-5">
          <div className="flex flex-wrap gap-2">
            <BookingActions
              onHold={() => setHeld((count) => count + 1)}
              onConfirm={() => setConfirmed((count) => count + 1)}
            />
          </div>
          <p role="status" className="mt-4 mb-0">
            {t("Times held", "Tider holdt av")}: {held} · {t("Bookings confirmed", "Bookinger bekreftet")}: {confirmed}
          </p>
        </div>
        <p className="mt-5">
          {t(
            "Press both buttons yourself. Then let the agent try, from the browser console.",
            "Trykk på begge knappene selv. La så agenten prøve, fra nettleserkonsollen.",
          )}
        </p>
        <InstallBlock label={t("Browser console", "Nettleserkonsoll")} command={ASK} language="javascript" />
        <p>
          {t(
            "The agent holds the time. Confirming is refused as a person's decision, and the count stays where you left it.",
            "Agenten holder av tiden. Bekreftelsen avvises fordi et menneske må ta den, og telleren står der du forlot den.",
          )}
        </p>
        <InstallBlock label="booking-actions.tsx" command={actionsSource.trim()} language="jsx" />
      </Section>
      <Section
        id="server"
        title={server}
        note={t("The screen is not a security boundary.", "Skjermen er ikke en sikkerhetsgrense.")}
      >
        <InstallBlock label={t("Your API route", "API-ruten din")} command={SERVER} />
        <p>
          {t(
            "The guard takes the roles and duty rules from your policy. Booki's own person-only decisions, such as releasing a payment, stay with people whatever a policy says.",
            "Serverkontrollen henter roller og regler fra policyen din. Avgjørelsene Booki selv forbeholder mennesker, som å frigi en betaling, kan ingen policy gi til en agent.",
          )}
        </p>
        <p>
          <a className="site-link" href="https://github.com/Walgermo/booki/blob/main/docs/other-industries.md">
            {t("Read the full guide", "Les hele veiledningen")}
          </a>
          {" · "}
          <a className="site-link" href="https://github.com/Walgermo/booki/tree/main/examples/workshop">
            {t("See a whole app: a car repair workshop", "Se en hel app: et bilverksted")}
          </a>
        </p>
      </Section>
    </article>
  );
}
