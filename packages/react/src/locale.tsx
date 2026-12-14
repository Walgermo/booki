import {
  getBookiProfile,
  inLanguage,
  profileLanguage,
  type BookiLanguage,
  type BookiLocaleInput,
  type BookiLocaleProfile,
  type CountryCode,
} from "@booki-aui/core/locale";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { preloadNorwegian } from "./say.js";

export type BookiLocaleContextValue = {
  country: CountryCode;
  /** The language of Booki's words on this screen. */
  language: BookiLanguage;
  profile: BookiLocaleProfile;
  setCountry: (country: CountryCode) => void;
};

const BookiLocaleContext = createContext<BookiLocaleContextValue | null>(null);

export type BookiLocaleProviderProps = {
  children: ReactNode;
  defaultCountry?: CountryCode;
  country?: CountryCode;
  onCountryChange?: (country: CountryCode) => void;
  /**
   * The language of Booki's words, whatever the country: `country="NO"
   * language="en"` is an English screen for a company in Norway. Money, numbers,
   * VAT and account formats stay the country's. Default: the profile's
   * `language`, else Norwegian for `NO` and English for every other country.
   */
  language?: BookiLanguage;
  /**
   * Profiles for countries Booki does not ship, or your own for those it does,
   * by code. See `defineProfile`. An app outside accounting may give the base
   * alone (language, format, currency, and any words of its own): the rest
   * comes from `completeProfile`.
   */
  profiles?: Record<string, BookiLocaleProfile | BookiLocaleInput>;
};

function BookiLocaleProvider({
  children,
  defaultCountry = "NO",
  country: controlled,
  onCountryChange,
  language: languageProp,
  profiles,
}: BookiLocaleProviderProps) {
  const [uncontrolled, setUncontrolled] = useState<CountryCode>(defaultCountry);
  const country = controlled ?? uncontrolled;
  const profile = useMemo(() => {
    const found = getBookiProfile(country, profiles);
    return languageProp ? inLanguage(found, languageProp) : found;
  }, [country, profiles, languageProp]);
  const language = profileLanguage({ country, language: profile.language });
  // Norwegian refusals read from a catalogue fetched on demand: start it now.
  useEffect(() => {
    if (language === "nb") void preloadNorwegian();
  }, [language]);

  const setCountry = useCallback(
    (next: CountryCode) => {
      if (controlled === undefined) setUncontrolled(next);
      onCountryChange?.(next);
    },
    [controlled, onCountryChange],
  );

  const value = useMemo<BookiLocaleContextValue>(
    () => ({
      country,
      language,
      profile,
      setCountry,
    }),
    [country, language, profile, setCountry],
  );

  return <BookiLocaleContext.Provider value={value}>{children}</BookiLocaleContext.Provider>;
}

function useBookiLocale(): BookiLocaleContextValue {
  const ctx = useContext(BookiLocaleContext);
  if (!ctx) {
    throw new Error("useBookiLocale must be used within BookiLocaleProvider");
  }
  return ctx;
}

function useBookiLocaleOptional(): BookiLocaleContextValue {
  const ctx = useContext(BookiLocaleContext);
  return (
    ctx ?? {
      country: "NO",
      language: "nb",
      profile: getBookiProfile("NO"),
      setCountry: () => undefined,
    }
  );
}

/**
 * The locale for text with words in it, such as a month's name. Where the
 * chosen language is not the number format's, a date reads day first in that
 * language. With no language chosen it is the profile's own locale.
 */
function wordLocale({ locale, language }: BookiLocaleProfile): string {
  if (!language || locale.toLowerCase().startsWith(language)) return locale;
  return language === "nb" ? "nb-NO" : "en-GB";
}

export { wordLocale };
export { BookiLocaleProvider, useBookiLocale, useBookiLocaleOptional };
