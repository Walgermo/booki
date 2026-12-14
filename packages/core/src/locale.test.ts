import { describe, expect, it } from "vitest";
import {
  NO_PROFILE,
  US_PROFILE,
  completeProfile,
  getBookiProfile,
  type BookiBaseCopy,
  type BookiLocaleProfile,
} from "./locale/index.js";

describe("a profile from the base alone", () => {
  it("takes accounting's sections and the words it leaves out from Booki's profile for the country", () => {
    const profile = completeProfile({
      country: "NO",
      locale: "nb-NO",
      currency: "NOK",
      copy: { approve: "Bekreft time" },
    });
    expect(profile.tax).toEqual(NO_PROFILE.tax);
    expect(profile.accounts).toEqual(NO_PROFILE.accounts);
    expect(profile.copy.approve).toBe("Bekreft time");
    expect(profile.copy.cancel).toBe(NO_PROFILE.copy.cancel);
    expect(profile.minorDigits).toBe(2);
  });

  it("falls back to the US profile for a country Booki does not ship, with the currency's own digits", () => {
    const profile = completeProfile({
      country: "JP",
      locale: "ja-JP",
      currency: "JPY",
    });
    expect(profile).toMatchObject({
      country: "JP",
      locale: "ja-JP",
      currency: "JPY",
      minorDigits: 0,
    });
    expect(profile.copy.cancel).toBe(US_PROFILE.copy.cancel);
  });

  it("returns a whole profile as it is", () => {
    expect(completeProfile(NO_PROFILE)).toBe(NO_PROFILE);
  });

  it("makes a base-only profile given to getBookiProfile whole", () => {
    const profile: BookiLocaleProfile = getBookiProfile("FI", {
      FI: { country: "FI", locale: "fi-FI", currency: "EUR" },
    });
    expect(profile).toMatchObject({
      country: "FI",
      currency: "EUR",
      minorDigits: 2,
    });
    expect(profile.bankAccount).toEqual(US_PROFILE.bankAccount);
  });

  it("does not take an Object method for a profile", () => {
    expect(() => getBookiProfile("constructor")).toThrow(expect.objectContaining({ code: "locale.no-profile" }));
  });

  it("keeps the base's words and accounting's apart", () => {
    const base: (keyof BookiBaseCopy)[] = [
      "amount",
      "cancel",
      "close",
      "none",
      "invalidAmount",
      "date",
      "text",
      "select",
      "approve",
      "reject",
      "escalate",
      "typeToConfirm",
      "exceptionTitle",
      "proposedByAgent",
      "emptyAudit",
    ];
    // Every shipped profile still has every word, base and accounting.
    for (const key of base) expect(typeof NO_PROFILE.copy[key]).toBe("string");
    expect(Object.keys(NO_PROFILE.copy).length).toBeGreaterThan(base.length);
  });
});
