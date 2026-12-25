import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_LOCALE, localeDirection, LOCALE_STORAGE_KEY, normalizeLocale, readStoredLocale, type SenseLocale } from "./locale.js";

type LocaleContextValue = { locale: SenseLocale; direction: "rtl" | "ltr"; setLocale: (locale: SenseLocale) => void; toggleLocale: () => void };
const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SenseLocale>(() => typeof window === "undefined" ? DEFAULT_LOCALE : readStoredLocale(window.localStorage));

  const setLocale = useCallback((next: SenseLocale) => {
    const normalized = normalizeLocale(next);
    setLocaleState(normalized);
    if (typeof window !== "undefined") {
      try { window.localStorage.setItem(LOCALE_STORAGE_KEY, normalized); } catch { /* Keep the current session usable without storage. */ }
    }
  }, []);

  const toggleLocale = useCallback(() => setLocale(locale === "ar" ? "en" : "ar"), [locale, setLocale]);
  const direction = localeDirection(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    document.documentElement.dataset.senseLocale = locale;
  }, [locale, direction]);

  const value = useMemo(() => ({ locale, direction, setLocale, toggleLocale }), [locale, direction, setLocale, toggleLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useSenseLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useSenseLocale must be used within LocaleProvider");
  return value;
}
