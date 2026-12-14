import { completeProfile } from "@booki-aui/core";

/**
 * The base of a locale is all a workshop needs: country, number format and
 * currency. `completeProfile` fills in the rest. The workshop is in Norway
 * whatever the screen says, so the language is the provider's `language`.
 */
export const PROFILES = { NO: completeProfile({ country: "NO", locale: "nb-NO", currency: "NOK" }) };
