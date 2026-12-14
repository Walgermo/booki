import { InstallBlock } from "@/components/install-block";
import { OnThisPage } from "@/components/on-this-page";
import { Section } from "@/components/section";
import { useLang, usePageMeta } from "@/lib/lang";

const META = {
  title: { en: "Moving to 0.6 · Booki", nb: "Flytt til 0.6 · Booki" },
  description: {
    en: "In 0.6 the root of each Booki package is its base. Accounting, auditing and sales have entries of their own. See which imports move.",
    nb: "I 0.6 er hovedinngangen i hver Booki-pakke basen. Regnskap, revisjon og salg har egne innganger. Se hvilke importer som flyttes.",
  },
};

const GUIDE = "https://github.com/Walgermo/booki/blob/main/docs/migrate-0.6.md";

const BEFORE = `import { DataTable, VoucherComposer } from "@booki-aui/react"
import { localize, voucherIssues } from "@booki-aui/core"
import { guardPostVoucher, toHttp } from "@booki-aui/core/server"`;

const AFTER = `import { DataTable } from "@booki-aui/react"
import { VoucherComposer } from "@booki-aui/react/accounting"
import { voucherIssues } from "@booki-aui/core/accounting"
import { localize } from "@booki-aui/core/messages"
import { toHttp } from "@booki-aui/core/server"
import { guardPostVoucher } from "@booki-aui/core/accounting/server"`;

const MOVED = [
  {
    entry: "/accounting",
    en: "Vouchers, invoices, payments, bank, periods, VAT, accounts and ledgers. Also the date, period, bank and company number fields.",
    nb: "Bilag, faktura, betaling, bank, perioder, mva, kontoer og reskontro. Også feltene for dato, periode, bankkonto og organisasjonsnummer.",
  },
  {
    entry: "/auditing",
    en: "Workpapers, findings, evidence, attestation and client requests.",
    nb: "Arbeidspapirer, funn, dokumentasjon, attestasjon og forespørsler til klienten.",
  },
  {
    entry: "/sales",
    en: "Pipeline, activities, funnel, forecast and recurring revenue.",
    nb: "Salgsløp, aktiviteter, trakt, prognose og gjentakende inntekt.",
  },
  {
    entry: "@booki-aui/core/messages",
    en: "localize, BookiError and the sentences in English and Norwegian.",
    nb: "localize, BookiError og setningene på engelsk og norsk.",
  },
];

export function MigratePage() {
  const { lang, t } = useLang();
  usePageMeta(META);
  const imports = t("Change the imports", "Endre importene");
  const moved = t("What moved", "Dette er flyttet");
  const steps = t("Move an app", "Flytt en app");
  const same = t("What stays the same", "Dette er som før");
  return (
    <article>
      <h1 className="site-page-title mt-0 mb-0">{t("Moving to 0.6", "Flytt til 0.6")}</h1>
      <p className="mt-4 max-w-prose text-lg text-muted-foreground">
        {t(
          "The root of each package is now its base: what every industry uses. Accounting, auditing and sales have entries of their own. The controls and rules are the same; only the import path changes.",
          "Hovedinngangen i hver pakke er nå basen: det alle bransjer bruker. Regnskap, revisjon og salg har egne innganger. Kontrollene og reglene er de samme. Bare importstien endres.",
        )}
      </p>
      <OnThisPage
        links={[
          ["imports", imports],
          ["moved", moved],
          ["steps", steps],
          ["same", same],
        ]}
      />
      <Section
        id="imports"
        title={imports}
        note={t("A name is in one entry only.", "Hvert navn finnes i bare én inngang.")}
      >
        <InstallBlock label={t("Before", "Før")} command={BEFORE} />
        <InstallBlock label={t("In 0.6", "I 0.6")} command={AFTER} />
      </Section>
      <Section
        id="moved"
        title={moved}
        note={t("The full lists are in the guide.", "De fullstendige listene står i veiledningen.")}
      >
        <dl className="site-rows mt-0 mb-0">
          {MOVED.map((item) => (
            <div key={item.entry}>
              <dt>
                <code>{item.entry}</code>
              </dt>
              <dd>{lang === "nb" ? item.nb : item.en}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5">
          <a className="site-link" href={GUIDE}>
            {t("Find every name that moved", "Finn alle navnene som er flyttet")}
          </a>
        </p>
      </Section>
      <Section
        id="steps"
        title={steps}
        note={t("The type check finds the imports for you.", "Typesjekken finner importene for deg.")}
      >
        <ol className="m-0 list-decimal space-y-3 pl-5">
          <li>
            {t(
              "Change the imports first, if you are on 0.5.8: it has the domain entries already.",
              "Endre importene først hvis du er på 0.5.8. Den har allerede inngangene for fagområdene.",
            )}
          </li>
          <li>
            {t(
              "Upgrade all the Booki packages together, and run the type check. It names each import to move.",
              "Oppgrader alle Booki-pakkene samtidig, og kjør typesjekken. Den navngir hver import som må flyttes.",
            )}
          </li>
          <li>
            {t("Check custom elements yourself: ", "Sjekk custom elements selv: ")}
            <code>import "@booki-aui/web"</code>{" "}
            {t(
              "registers only the base's tags. A tag that is not registered stays inert and gives no error. Import ",
              "registrerer bare taggene i basen. En tagg som ikke er registrert, gjør ingenting og gir ingen feil. Importer ",
            )}
            <code>@booki-aui/web/accounting</code> {t("as well.", "i tillegg.")}
          </li>
        </ol>
      </Section>
      <Section id="same" title={same} note={t("No rule is weaker than before.", "Ingen regel er svakere enn før.")}>
        <p>
          {t(
            "An import of one control from its own entry works as before. Without a policy of your own, the standard roles and duty rules still apply, and the decisions reserved for people are refused to an agent whichever entry you import.",
            "Import av én kontroll fra dens egen inngang virker som før. Uten en egen policy gjelder fortsatt standardrollene og reglene for arbeidsdeling, og avgjørelsene som er forbeholdt mennesker, avvises for en agent uansett hvilken inngang du importerer.",
          )}
        </p>
      </Section>
    </article>
  );
}
