export type SenseLocale = "ar" | "en";
export const DEFAULT_LOCALE: SenseLocale = "ar";
export const LOCALE_STORAGE_KEY = "sense-experience-locale-v1";

export function normalizeLocale(value: unknown): SenseLocale {
  return value === "en" ? "en" : "ar";
}

export function localeDirection(locale: SenseLocale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function localeLabel(locale: SenseLocale): string {
  return locale === "ar" ? "العربية" : "English";
}

export function readStoredLocale(storage: Pick<Storage, "getItem">): SenseLocale {
  try { return normalizeLocale(storage.getItem(LOCALE_STORAGE_KEY)); } catch { return DEFAULT_LOCALE; }
}

export function persistLocale(storage: Pick<Storage, "setItem">, locale: SenseLocale): void {
  try { storage.setItem(LOCALE_STORAGE_KEY, locale); } catch { /* Storage may be unavailable; in-memory locale still works. */ }
}
