import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ApprovalGate } from "./approval-gate.js";
import { BookiLocaleProvider, useBookiLocale } from "./locale.js";
import { MoneyAmount } from "./money-amount.js";

afterEach(() => cleanup());

function Country() {
  const { profile } = useBookiLocale();
  return <span data-testid="country">{`${profile.country} ${profile.currency} ${profile.minorDigits}`}</span>;
}

describe("a provider given the base alone", () => {
  it("renders the base controls in the app's own words and format", () => {
    render(
      <BookiLocaleProvider
        defaultCountry="FI"
        profiles={{ FI: { country: "FI", locale: "fi-FI", currency: "EUR", copy: { approve: "Vahvista varaus" } } }}
      >
        <Country />
        <MoneyAmount value={123450} />
        <ApprovalGate />
      </BookiLocaleProvider>,
    );
    expect(screen.getByTestId("country").textContent).toBe("FI EUR 2");
    expect(screen.getByText("Vahvista varaus")).toBeTruthy();
    expect(document.body.textContent).toMatch(/1\s?234,50/);
  });
});
