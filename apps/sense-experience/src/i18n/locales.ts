export type TextDirection = "ltr" | "rtl";
export type LocaleStage = "launch" | "first_wave" | "pilot" | "planned";

export type SenseLocale = {
  code: string;
  englishName: string;
  nativeName: string;
  direction: TextDirection;
  stage: LocaleStage;
  translationStatus: "source" | "planned" | "pilot_review_required";
};

export const SENSE_DEFAULT_LOCALE = "ar";
export const SENSE_FALLBACK_LOCALE = "en";

/**
 * Locale availability is a product roadmap, not a claim that every page is translated.
 * Keep the stage and translationStatus explicit until reviewed content is shipped.
 */
export const SENSE_LOCALES = [
  { code: "ar", englishName: "Arabic", nativeName: "العربية", direction: "rtl", stage: "launch", translationStatus: "source" },
  { code: "en", englishName: "English", nativeName: "English", direction: "ltr", stage: "launch", translationStatus: "planned" },
  { code: "fr", englishName: "French", nativeName: "Français", direction: "ltr", stage: "first_wave", translationStatus: "planned" },
  { code: "de", englishName: "German", nativeName: "Deutsch", direction: "ltr", stage: "first_wave", translationStatus: "planned" },
  { code: "ru", englishName: "Russian", nativeName: "Русский", direction: "ltr", stage: "first_wave", translationStatus: "planned" },
  { code: "it", englishName: "Italian", nativeName: "Italiano", direction: "ltr", stage: "first_wave", translationStatus: "planned" },
  { code: "es", englishName: "Spanish", nativeName: "Español", direction: "ltr", stage: "first_wave", translationStatus: "planned" },
  { code: "pl", englishName: "Polish", nativeName: "Polski", direction: "ltr", stage: "first_wave", translationStatus: "planned" },
  { code: "ro", englishName: "Romanian", nativeName: "Română", direction: "ltr", stage: "first_wave", translationStatus: "planned" },
  { code: "tr", englishName: "Turkish", nativeName: "Türkçe", direction: "ltr", stage: "pilot", translationStatus: "planned" },
  { code: "hi", englishName: "Hindi", nativeName: "हिन्दी", direction: "ltr", stage: "pilot", translationStatus: "planned" },
  { code: "zh-Hans", englishName: "Chinese (Simplified)", nativeName: "简体中文", direction: "ltr", stage: "pilot", translationStatus: "planned" },
  { code: "id", englishName: "Indonesian", nativeName: "Bahasa Indonesia", direction: "ltr", stage: "pilot", translationStatus: "planned" },
  { code: "fil", englishName: "Filipino", nativeName: "Filipino", direction: "ltr", stage: "pilot", translationStatus: "planned" },
  { code: "ko", englishName: "Korean", nativeName: "한국어", direction: "ltr", stage: "pilot", translationStatus: "pilot_review_required" },
  { code: "ja", englishName: "Japanese", nativeName: "日本語", direction: "ltr", stage: "pilot", translationStatus: "planned" },
  { code: "pt", englishName: "Portuguese", nativeName: "Português", direction: "ltr", stage: "planned", translationStatus: "planned" },
  { code: "nl", englishName: "Dutch", nativeName: "Nederlands", direction: "ltr", stage: "planned", translationStatus: "planned" },
  { code: "uk", englishName: "Ukrainian", nativeName: "Українська", direction: "ltr", stage: "planned", translationStatus: "planned" },
  { code: "el", englishName: "Greek", nativeName: "Ελληνικά", direction: "ltr", stage: "planned", translationStatus: "planned" },
  { code: "hy", englishName: "Armenian", nativeName: "Հայերեն", direction: "ltr", stage: "planned", translationStatus: "planned" }
] as const satisfies readonly SenseLocale[];

export type SenseLocaleCode = (typeof SENSE_LOCALES)[number]["code"];

const localeByCode = new Map<string, SenseLocale>(SENSE_LOCALES.map((locale) => [locale.code.toLowerCase(), locale]));

export function resolveSenseLocale(candidate: string | null | undefined): SenseLocale {
  if (!candidate) return localeByCode.get(SENSE_DEFAULT_LOCALE)!;
  const normalized = candidate.trim().replaceAll("_", "-").toLowerCase();
  const exact = localeByCode.get(normalized);
  if (exact) return exact;

  const base = normalized.split("-")[0];
  return localeByCode.get(base) ?? localeByCode.get(SENSE_DEFAULT_LOCALE)!;
}

export function getSenseLocaleDirection(candidate: string | null | undefined): TextDirection {
  return resolveSenseLocale(candidate).direction;
}

export function getSenseLocaleFallbackChain(candidate: string | null | undefined): string[] {
  const locale = resolveSenseLocale(candidate);
  if (locale.code === SENSE_DEFAULT_LOCALE) return [SENSE_DEFAULT_LOCALE];
  if (locale.code === SENSE_FALLBACK_LOCALE) return [SENSE_FALLBACK_LOCALE, SENSE_DEFAULT_LOCALE];
  return [locale.code, SENSE_FALLBACK_LOCALE, SENSE_DEFAULT_LOCALE];
}
