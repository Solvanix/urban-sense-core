import { describe, expect, it } from "vitest";
import {
  getSenseLocaleDirection,
  getSenseLocaleFallbackChain,
  resolveSenseLocale,
  SENSE_LOCALES
} from "../src/i18n/locales.js";

describe("SENSE locale registry", () => {
  it("includes the requested priority and pilot languages without claiming they are translated", () => {
    const codes = SENSE_LOCALES.map((locale) => locale.code);
    expect(codes).toEqual(expect.arrayContaining(["ar", "en", "ru", "de", "hi", "ko", "fr", "it", "es", "pl", "ro"]));
    expect(resolveSenseLocale("ko").translationStatus).toBe("pilot_review_required");
    expect(resolveSenseLocale("de").translationStatus).toBe("planned");
  });

  it("uses RTL only for Arabic in the current registry", () => {
    expect(getSenseLocaleDirection("ar")).toBe("rtl");
    expect(getSenseLocaleDirection("ar-EG")).toBe("rtl");
    expect(getSenseLocaleDirection("ru")).toBe("ltr");
    expect(getSenseLocaleDirection("ko")).toBe("ltr");
  });

  it("resolves regional locale tags to their supported base locale", () => {
    expect(resolveSenseLocale("de-DE").code).toBe("de");
    expect(resolveSenseLocale("zh-Hans-CN").code).toBe("zh-Hans");
    expect(resolveSenseLocale("pt_BR").code).toBe("pt");
  });

  it("falls back from a selected locale to English and then Arabic", () => {
    expect(getSenseLocaleFallbackChain("ko")).toEqual(["ko", "en", "ar"]);
    expect(getSenseLocaleFallbackChain("en")).toEqual(["en", "ar"]);
    expect(getSenseLocaleFallbackChain("ar")).toEqual(["ar"]);
  });

  it("defaults safely for unknown or missing locale values", () => {
    expect(resolveSenseLocale("xx-YY").code).toBe("ar");
    expect(resolveSenseLocale(undefined).code).toBe("ar");
  });
});
