import { describe, expect, it } from "vitest";
import { normalizeProviderPlan, reviewProviderPlan, updateEvidence } from "../src/providerReadiness.js";

describe("SENSE provider market readiness", () => {
  it("opens legacy plans without inventing scope or documented evidence", () => {
    const review = reviewProviderPlan(undefined);
    expect(review.plan.sector).toBe("unspecified");
    expect(review.plan.markets).toEqual([]);
    expect(review.missingScope).toHaveLength(3);
    expect(review.documentedCount).toBe(0);
  });

  it("supports Palestine plus Germany for a Palestinian clothing business", () => {
    const review = reviewProviderPlan({ sector: "apparel", origin: "palestine", markets: ["germany", "palestine", "germany"], stage: "prototype" });
    expect(review.plan.markets).toEqual(["palestine", "germany"]);
    expect(review.missingScope).toEqual([]);
    expect(review.checks.map(item => item.id)).toContain("sector:apparel:sample");
    expect(review.checks.map(item => item.id)).toContain("route:palestine:germany:review");
    expect(review.checks.map(item => item.id)).toContain("route:palestine:palestine:review");
    expect(review.checks.some(item => item.id.startsWith("sector:biogas:"))).toBe(false);
  });

  it("distinguishes a German-origin brand targeting Germany and Palestine", () => {
    const check = reviewProviderPlan({ sector: "apparel", origin: "germany", markets: ["germany", "palestine"] }).checks;
    expect(check.find(item => item.id === "route:germany:germany:review")?.title).toContain("المحلي");
    expect(check.find(item => item.id === "route:germany:palestine:review")?.title).toContain("بلد الانطلاق");
  });

  it("prioritizes qualified safety review for green offerings", () => {
    const review = reviewProviderPlan({ sector: "biogas", origin: "palestine", markets: ["palestine"] });
    expect(review.next[0]?.id).toBe("sector:biogas:safety");
    expect(review.next[0]?.action).toContain("مختص مؤهل");
    expect(review.senseFit).toContain("SENSE Commerce");
  });

  it("links rural tourism to the existing Routes and experience workflow", () => {
    const review = reviewProviderPlan({ sector: "rural-tourism", origin: "palestine", markets: ["palestine"] });
    expect(review.senseFit).toContain("SENSE Routes");
    expect(review.next[0]?.id).toBe("sector:rural-tourism:access-safety");
  });

  it("requires a note as well as the self-documented status; does not count planned tasks", () => {
    let plan = updateEvidence({}, "common:need", { status: "documented", note: "  " });
    expect(reviewProviderPlan(plan).documentedCount).toBe(0);
    plan = updateEvidence(plan, "common:need", { note: "Public research reference, 2026-12-28" });
    expect(reviewProviderPlan(plan).documentedCount).toBe(1);
    plan = updateEvidence(plan, "common:position", { status: "planned", note: "Interview planned" });
    expect(reviewProviderPlan(plan).documentedCount).toBe(1);
    expect(reviewProviderPlan(plan).next.some(item => item.id === "common:need")).toBe(false);
  });

  it("never reuses notes from another origin, but preserves them when returning to that scope", () => {
    let plan = normalizeProviderPlan({ sector: "apparel", origin: "germany", markets: ["palestine"] });
    plan = updateEvidence(plan, "route:germany:palestine:review", { status: "documented", note: "Reference A" });
    plan = updateEvidence(plan, "common:need", { status: "documented", note: "Reference B" });
    expect(reviewProviderPlan(plan).documentedCount).toBe(2);
    expect(reviewProviderPlan({ ...plan, origin: "palestine" }).documentedCount).toBe(1);
    expect(reviewProviderPlan({ ...plan, markets: ["germany"] }).documentedCount).toBe(1);
    expect(reviewProviderPlan({ ...plan, markets: ["palestine"] }).documentedCount).toBe(2);
  });

  it("normalizes corrupt saved values and rejects inactive or unrecognized check IDs", () => {
    const plan = normalizeProviderPlan({ sector: "fake", origin: null, stage: "fake", markets: ["fake", "germany", 29],
      evidence: { "common:need": { status: "fake", note: 1 }, "common:position": { status: "planned", note: "x".repeat(1000) }, unknown: { status: "documented", note: "x" } } });
    expect(plan.sector).toBe("unspecified");
    expect(plan.origin).toBe("unspecified");
    expect(plan.stage).toBe("idea");
    expect(plan.markets).toEqual(["germany"]);
    expect(plan.evidence["common:need"]).toBeUndefined();
    expect(plan.evidence["common:position"].note).toHaveLength(600);
    expect(plan.evidence.unknown).toBeUndefined();
    expect(updateEvidence(plan, "sector:biogas:safety", { status: "documented", note: "invalid" })).toEqual(plan);
  });

  it("round-trips user notes in an existing local workbench plan", () => {
    let providerReadiness = normalizeProviderPlan({ sector: "craft-cnc", origin: "palestine", markets: ["europe-other"] });
    providerReadiness = updateEvidence(providerReadiness, "sector:craft-cnc:sample", { status: "documented", note: "Sample review reference" });
    const saved = JSON.parse(JSON.stringify({ id: "BIZ-test", providerReadiness }));
    expect(reviewProviderPlan(saved.providerReadiness).documentedCount).toBe(1);
    expect(reviewProviderPlan(saved.providerReadiness).plan).toEqual(providerReadiness);
  });
});
