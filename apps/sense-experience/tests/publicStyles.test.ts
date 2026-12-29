import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The public site's styles were once dropped when another page's styles were added.
describe("public site styles", () => {
  const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  it.each(["sense-platform", "sense-nav", "sense-hero", "sense-hero-media img", "sense-experience-grid", "sense-card-image img", "sense-discover-layout", "sense-booking-layout", "sense-partner-hero", "sense-footer"])("defines .%s", (selector) => {
    expect(css).toMatch(new RegExp(`\\.${selector}\\s*[,{]`));
  });
});
