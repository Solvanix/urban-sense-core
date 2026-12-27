import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("public visitor presentation", () => {
  const source = readFileSync(new URL("../src/ui/TourismPublicSite.tsx", import.meta.url), "utf8");
  it("excludes demo bookings, live status and internal operation navigation", () => {
    expect(source).not.toMatch(/<SeminarBookingCard|<LiveVisitStatus|href: "\/أطلس-المنظومة"|onNavigate\("\/launchpad"\)|<form className="sense-request-form"/);
    expect(source).toContain("طباعة خطتي");
    expect(source).toContain("لا نطلب اسمًا أو هاتفًا");
  });
});
