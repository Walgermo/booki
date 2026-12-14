import { describe, expect, it } from "vitest";
import {
  BOOKI_PROFILES,
  NO_PROFILE,
  US_PROFILE,
  completeProfile,
  defineProfile,
  getBookiProfile,
  inLanguage,
  profileLanguage,
} from "./locale/index.js";
import { localize } from "./messages.js";

/** Every text a person reads in a profile. Account names and the demo are the company's own data. */
function texts(value: unknown, key = ""): string[] {
  if (["kind", "code", "defaultGranularity", "placeholder", "accounts", "demo"].includes(key)) return [];
  if (typeof value === "string") return [value];
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([name, item]) => texts(item, name));
}
const words = ({ copy, tax, bankAccount, paymentReference, organizationNumber, period, sca }: typeof NO_PROFILE) =>
  texts({ copy, tax, bankAccount, paymentReference, organizationNumber, period, sca });

describe("inLanguage", () => {
  it("puts Norway's words in English and keeps what is Norway's", () => {
    const english = inLanguage(NO_PROFILE, "en");
    expect(english).toMatchObject({
      country: "NO",
      language: "en",
      locale: "nb-NO",
      currency: "NOK",
      copy: { approve: "Approve", organizationNumber: "Organization number", paymentReference: "KID" },
      tax: { label: "VAT", defaultPercent: 25 },
      bankAccount: { kind: "kontonummer", label: "Account number" },
      sca: { kind: "bankid", title: "Confirm with BankID" },
    });
    expect(english.tax.codes[2]).toEqual({ code: "MVA25", label: "25% VAT", percent: 25 });
    expect(english.copy.amountExTax).toBe("Amount excl. VAT");
    expect(english.accounts).toEqual(NO_PROFILE.accounts);
    expect(words(english).filter((text) => /[æøå]|siffer|Kontonummer|Periode|mva/i.test(text))).toEqual([]);
  });

  it("puts every other country's words in Norwegian, and back as they were", () => {
    for (const profile of Object.values(BOOKI_PROFILES)) {
      const to = profileLanguage(profile) === "nb" ? "en" : "nb";
      const there = inLanguage(profile, to);
      const back = inLanguage(there, to === "nb" ? "en" : "nb");
      expect({ ...back, language: undefined }).toEqual({ ...profile, language: undefined });
    }
    const left = words(inLanguage(US_PROFILE, "nb")).filter((text) => words(US_PROFILE).includes(text));
    // Names that are the same in both languages.
    expect([...new Set(left)].sort()).toEqual(["EIN", "Employer Identification Number", "Passkey"]);
    expect(inLanguage(US_PROFILE, "nb").tax.codes[1]!.label).toBe("8.875% avgift");
  });

  it("leaves words of the app's own alone", () => {
    const own = defineProfile(NO_PROFILE, { copy: { approve: "Bekreft timen" }, tax: { label: "Moms" } });
    const english = inLanguage(own, "en");
    expect(english.copy).toMatchObject({ approve: "Bekreft timen", reject: "Reject" });
    expect(english.tax.label).toBe("Moms");
  });

  it("refuses a language it has no words in, and says which it has", () => {
    let refusal: unknown;
    try {
      inLanguage(NO_PROFILE, "de" as "en");
    } catch (error) {
      refusal = error;
    }
    expect((refusal as Error).message).toBe('Booki has no words in "de". Languages: en, nb.');
    expect(localize(refusal, "nb")).toBe('Booki har ingen ord på "de". Språk: en, nb.');
  });
});

describe("a profile with a language", () => {
  it("is completed in that language, with the words given on top", () => {
    const base = { country: "NO", locale: "nb-NO", currency: "NOK", language: "en" } as const;
    const profile = completeProfile({ ...base, copy: { approve: "Confirm booking" } });
    expect(profile.copy).toMatchObject({ approve: "Confirm booking", cancel: "Cancel" });
    expect(profileLanguage(getBookiProfile("NO", { NO: base }))).toBe("en");
  });

  it("is defined in that language", () => {
    const profile = defineProfile(NO_PROFILE, { language: "en", copy: { approve: "Sign" } });
    expect(profile.copy).toMatchObject({ approve: "Sign", reject: "Reject" });
  });

  it("without one is as before: Norwegian for NO, English elsewhere", () => {
    expect(getBookiProfile("NO")).toBe(NO_PROFILE);
    expect(Object.values(BOOKI_PROFILES).map(profileLanguage)).toEqual(["nb", "en", "en", "en", "en", "en"]);
    expect(completeProfile({ country: "NO", locale: "en-GB", currency: "NOK" }).copy.approve).toBe("Attester");
  });
});
