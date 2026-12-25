import { useSenseLocale } from "../i18n/LocaleProvider.js";

export function LocaleSwitcher() {
  const { locale, toggleLocale } = useSenseLocale();
  return <button className="sense-locale-switcher" type="button" onClick={toggleLocale} lang={locale === "ar" ? "en" : "ar"} aria-label={locale === "ar" ? "Switch language to English" : "غيّر اللغة إلى العربية"}>
    {locale === "ar" ? "English" : "العربية"}
  </button>;
}
