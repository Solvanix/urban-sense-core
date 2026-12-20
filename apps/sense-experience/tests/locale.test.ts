import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, localeDirection, normalizeLocale, readStoredLocale } from "../src/i18n/locale.js";

describe("SENSE locale foundation", () => {
  it("defaults safely to Arabic and normalizes unsupported values", () => {
    expect(DEFAULT_LOCALE).toBe("ar");
    expect(normalizeLocale("fr")).toBe("ar");
    expect(normalizeLocale("en")).toBe("en");
  });

  it("maps language to the correct reading direction", () => {
    expect(localeDirection("ar")).toBe("rtl");
    expect(localeDirection("en")).toBe("ltr");
  });

  it("restores the selected locale without changing unrelated visitor state", () => {
    const values = new Map([[LOCALE_STORAGE_KEY, "en"]]);
    expect(readStoredLocale({ getItem: (key) => values.get(key) ?? null })).toBe("en");
    expect(values.get("sense-experience-plan-v2")).toBeUndefined();
  });

  it("falls back to Arabic when storage is unavailable", () => {
    expect(readStoredLocale({ getItem: () => { throw new Error("blocked"); } })).toBe("ar");
  });
});
