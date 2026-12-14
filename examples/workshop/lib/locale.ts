import { completeProfile } from "@booki-aui/core";
import type { Lang } from "./copy";

/**
 * The base of a locale is all a workshop needs: language, number format and
 * currency. `completeProfile` fills in the rest. Booki picks its own controls'
 * words by country, so the English screen is "GB" here, with Norwegian kroner.
 */
export const PROFILES = {
  NO: completeProfile({ country: "NO", locale: "nb-NO", currency: "NOK" }),
  GB: completeProfile({ country: "GB", locale: "en-GB", currency: "NOK" }),
};

export const COUNTRY: Record<Lang, keyof typeof PROFILES> = { en: "GB", nb: "NO" };
