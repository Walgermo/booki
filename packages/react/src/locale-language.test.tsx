import { NO_PROFILE, defineProfile } from "@booki-aui/core/locale";
import { money } from "@booki-aui/core/money";
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { readFileSync, readdirSync } from "node:fs";
import process from "node:process";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { BookiAccessProvider, useBookiAccess } from "./access.js";
import { AccountingPeriodSelect } from "./accounting-period-select.js";
import { ActivityTimeline } from "./activity-timeline.js";
import { AgentStatus } from "./agent-status.js";
import { AmountField } from "./amount-field.js";
import { BankAccountInput } from "./bank-account-input.js";
import { createBookiAgent } from "./booki-agent.js";
import { CurrencySelect } from "./currency-select.js";
import { InvoiceNumberInput } from "./invoice-number-input.js";
import { BookiLocaleProvider, useBookiLocale, type BookiLocaleProviderProps } from "./locale.js";
import { MoneyAmount } from "./money-amount.js";
import { OrganizationNumberInput } from "./organization-number-input.js";
import { PaymentBatch } from "./payment-batch.js";
import { PaymentReferenceInput } from "./payment-reference-input.js";
import { PeriodLock } from "./period-lock.js";
import { TaxCodeSelect } from "./tax-code-select.js";
import { VoucherComposer } from "./voucher-composer.js";

afterEach(() => cleanup());

const show = (props: Omit<BookiLocaleProviderProps, "children">, children: ReactNode) =>
  render(<BookiLocaleProvider {...props}>{children}</BookiLocaleProvider>);

/** What a person sees and what a screen reader says. */
function page(): string {
  const named = [...document.querySelectorAll("[aria-label],[placeholder]")].flatMap((node) => [
    node.getAttribute("aria-label") ?? "",
    node.getAttribute("placeholder") ?? "",
  ]);
  return [document.body.textContent, ...named].join(" | ").replace(/\u00a0|\u202f/g, " ");
}

function Language() {
  const { language, country } = useBookiLocale();
  return <i>{`${country}/${language}`}</i>;
}
function Why() {
  return <p>{useBookiAccess()?.why("payment.release") ?? "may"}</p>;
}

const controls = (
  <BookiAccessProvider actor={{ id: "kari", roles: ["manager"] }}>
    <Language />
    <Why />
    <AmountField />
    <BankAccountInput />
    <PaymentReferenceInput />
    <OrganizationNumberInput />
    <InvoiceNumberInput />
    <TaxCodeSelect />
    <CurrencySelect />
    <AccountingPeriodSelect year={2026} granularity="month" defaultValue="2026-05" />
    <PeriodLock codes={["2026-05"]} />
    <VoucherComposer editable accounts={[{ number: "1500", name: "Acme" }]} />
    <PaymentBatch />
    <AgentStatus state="waiting" />
    <ActivityTimeline
      activities={[{ id: "a1", kind: "note", at: "2026-05-04", by: "kari", subject: "Acme" } as never]}
    />
    <MoneyAmount value={money(2490_00, "NOK")} />
  </BookiAccessProvider>
);

const NORWEGIAN =
  /[æøå]|\b(beløp|periode|konto|kontonummer|siffer|linje|godkjenn|valuta|lukk|velg|mai|faktura\w*|mva)\b/i;

const INVALID = (
  <>
    <BankAccountInput kontonummer="12345678901" />
    <PaymentReferenceInput defaultValue="12345" />
    <OrganizationNumberInput defaultValue="123456789" />
  </>
);

describe("BookiLocaleProvider language", () => {
  it("gives a company in Norway an English screen, with Norway's money and formats", () => {
    show({ country: "NO", language: "en" }, controls);
    const text = page();
    expect(text).toContain("NO/en");
    expect(text.match(NORWEGIAN)?.[0]).toBeUndefined();
    expect(text).toMatch(/may not do "payment.release"/);
    expect(text).toContain("May 2026");
    expect(text).toContain("4 May 2026");
    // Norway's still: the number format, KID, and the 11-digit account.
    expect(text).toContain("2 490,00");
    expect(text).toContain("KID");
    expect(text).toContain("25% VAT");
    expect(document.querySelector('[data-slot="iban-input"]')).toBeNull();
  });

  it("gives a company in the US a Norwegian screen, with dollars", async () => {
    show({ country: "US", language: "nb" }, controls);
    expect(page()).toContain("US/nb");
    expect(page()).toContain("Beløp (USD)");
    expect(page()).toContain("mai 2026");
    expect(page()).toContain("ABA-rutenummer, 9 siffer");
    expect(page()).not.toContain("Routing number");
    // The refusals' catalogue loads for the language, not for the country.
    await waitFor(() => expect(page()).toContain('har ikke lov til "payment.release"'));
  });

  it("is as before without one", () => {
    show({ country: "NO" }, controls);
    expect(page()).toContain("NO/nb");
    expect(page()).toContain("Beløp (NOK)");
    cleanup();
    show({ country: "US" }, controls);
    expect(page()).toContain("US/en");
    expect(page()).toContain("Amount (USD)");
  });

  it("says why a number is refused in the screen's language, on the page and to the browser", () => {
    const said = () => [
      document.body.textContent,
      ...[...document.querySelectorAll("input")].map((input) => input.validationMessage),
    ];
    show({ country: "NO", language: "en" }, INVALID);
    expect(said().join("|")).toMatch(/Invalid account number \(mod11\).*Invalid KID.*Invalid organization number/);
    expect(said().join("|")).not.toMatch(/Ugyldig/);
    cleanup();
    show({ country: "NO" }, INVALID);
    expect(said().join("|")).toMatch(/Ugyldig kontonummer \(mod11\).*Ugyldig KID.*Ugyldig organisasjonsnummer/);
    expect(said().join("|")).not.toMatch(/Invalid/);
  });

  it("comes from the profile too, and the provider's wins", () => {
    const profiles = { NO: defineProfile(NO_PROFILE, { language: "en" }) };
    show({ country: "NO", profiles }, controls);
    expect(page()).toContain("NO/en");
    expect(page()).toContain("Amount (NOK)");
    cleanup();
    show({ country: "NO", profiles, language: "nb" }, controls);
    expect(page()).toContain("Beløp (NOK)");
  });

  it("refuses a typed amount in the screen's language, read in the country's format", () => {
    show({ country: "NO", language: "en" }, <AmountField />);
    const input = document.querySelector("input")!;
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "abc" } });
    fireEvent.blur(input);
    const alert = () => document.body.innerHTML;
    expect(alert()).not.toMatch(/Skriv|beløp/i);
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "1 234,50" } });
    fireEvent.blur(input);
    expect(input.value.replace(/\s/g, " ")).toBe("1 234,50");
  });

  it("leaves what an agent reads and does the same in either language", async () => {
    const read = async (language: "en" | "nb") => {
      const agent = createBookiAgent({ agentId: "test" });
      show({ country: "NO", language }, <AmountField aria-label="Total" />);
      const result = (await agent.act({ steps: [{ ref: "Total", action: "setMinor", args: [-1] }] })) as {
        error?: { message: string };
      };
      const entry = agent.snapshot().find((item) => item.component === "amount-field") as unknown as { minor: number };
      cleanup();
      return [result.error?.message, entry.minor];
    };
    const english = await read("en");
    expect(english[0]).toBeTruthy();
    expect(await read("nb")).toEqual(english);
  });
});

it("no control picks its words by country", () => {
  const src = `${process.cwd()}/src`;
  const found = readdirSync(src)
    .filter((name) => /\.tsx?$/.test(name) && !name.includes(".test."))
    .filter((name) =>
      readFileSync(`${src}/${name}`, "utf8")
        .split("\n")
        // A CSV's separator is the country's: it is what its Excel opens.
        .some((line) => /country [!=]== "NO"/.test(line) && !line.includes("delimiter")),
    );
  expect(found).toEqual([]);
});
