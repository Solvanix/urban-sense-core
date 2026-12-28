import { describe, expect, it } from "vitest";
import { normalizeProviderPlan, reviewProviderPlan, updateEvidence, prepareProviderReviewPacket, updateAccessAnswer } from "../src/providerReadiness.js";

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
  it("keeps priority-zero reviews visible after self-recording and rejects punctuation-only references", () => {
    let plan = normalizeProviderPlan({ sector: "biogas", origin: "palestine", markets: ["palestine"] });
    plan = updateEvidence(plan, "sector:biogas:safety", { status: "documented", note: "." });
    expect(reviewProviderPlan(plan).documentedCount).toBe(0);
    expect(reviewProviderPlan(plan).pendingHumanReview.some(item => item.id === "sector:biogas:safety")).toBe(true);
    plan = updateEvidence(plan, "sector:biogas:safety", { note: "Review request 123" });
    expect(reviewProviderPlan(plan).documentedCount).toBe(1);
    expect(reviewProviderPlan(plan).pendingHumanReview.some(item => item.id === "sector:biogas:safety" && item.documented)).toBe(true);
  });

  it("creates a review-only offer packet for a product or experience, explicitly excluding unrelated financial fields and notes", () => {
    let plan = normalizeProviderPlan({ sector: "rural-tourism", origin: "palestine", markets: ["germany", "palestine"] });
    plan = updateEvidence(plan, "common:need", { status: "documented", note: "Internal reference" });
    const source = { ...plan, budget: [{ amount: "private-fixture" }], funding: "private-fixture" };
    for (const kind of ["product", "experience"] as const) {
      const packet = prepareProviderReviewPacket(source, { kind, title: "Demo offer", description: "Test description", includeReferences: false });
      expect(packet?.kind).toBe(kind);
      expect(packet?.publicationAuthorized).toBe(false);
      expect(packet?.state).toBe("awaiting-human-review");
      expect(packet?.accessibility.status).toBe("unknown-pending-review");
      expect(packet?.evidence.find(item => item.id === "sector:rural-tourism:access-safety")?.humanReview).toBe("required-pending");
      expect(JSON.stringify(packet)).not.toContain("private-fixture");
      expect(JSON.stringify(packet)).not.toContain("Internal reference");
    }
    const shared = prepareProviderReviewPacket(source, { kind: "experience", title: "Demo", description: "Test", includeReferences: true });
    expect(shared?.evidence.find(item => item.id === "common:need")?.reference).toBe("Internal reference");
  });

  it("requires defined scope and nonempty offer description before a packet can be previewed", () => {
    const offer = { kind: "product" as const, title: "Demo", description: "Test", includeReferences: false };
    expect(prepareProviderReviewPacket({}, offer)).toBeNull();
    const plan = normalizeProviderPlan({ sector: "apparel", origin: "germany", markets: ["palestine"] });
    expect(prepareProviderReviewPacket(plan, { ...offer, description: " " })).toBeNull();
    expect(prepareProviderReviewPacket(plan, offer)).not.toBeNull();
  });

  it("saves a bounded offer draft alongside the scope and gives original source-theme traceability", () => {
    const plan = normalizeProviderPlan({ sector: "apparel", origin: "germany", markets: ["palestine"], reviewOffer: { kind: "product", title: "x".repeat(200), description: "Test" } });
    expect(plan.reviewOffer.title).toHaveLength(160);
    expect(JSON.parse(JSON.stringify(plan)).reviewOffer.description).toBe("Test");
    expect(reviewProviderPlan(plan).checks.find(item => item.id === "common:position")?.methodBasis).toContain("Access to Market");
    expect(reviewProviderPlan(plan).checks.every(item => Boolean(item.phase && item.methodBasis))).toBe(true);
  });
});

describe("structured offer accessibility intake", () => {
  const scope = { sector: "rural-tourism", origin: "palestine", markets: ["palestine"] };
  const offer = { kind: "experience" as const, title: "Synthetic offer", description: "Synthetic description", includeReferences: false };
  it("keeps every legacy or missing feature explicitly unknown and unreviewed", () => {
    const packet = prepareProviderReviewPacket(scope, offer)!;
    expect(packet.accessibility.schema).toBe("sense.accessibility-intake.v1");
    expect(packet.accessibility.attributes).toHaveLength(7);
    expect(packet.accessibility.attributes.every(a => a.selfStatus === "unknown" && a.reviewStatus === "not-reviewed" && a.observedOn === null)).toBe(true);
  });
  it("records a limited provider claim without promotion or transfer across offer kinds", () => {
    let plan = updateAccessAnswer(scope, "experience", "step-free", { selfStatus: "reported-available", observedOn: "2026-12-28" });
    plan = updateAccessAnswer(plan, "product", "description", { selfStatus: "reported-unavailable", observedOn: "2026-12-27" });
    const packet = prepareProviderReviewPacket(JSON.parse(JSON.stringify(plan)), offer)!;
    expect(packet.accessibility.attributes.find(a => a.id === "step-free")).toEqual({ id: "step-free", selfStatus: "reported-available", observedOn: "2026-12-28", source: "provider-self-report", reviewStatus: "not-reviewed" });
    expect(packet.accessibility.attributes.some(a => a.id === "description")).toBe(false);
    expect(packet.publicationAuthorized).toBe(false);
    expect(packet.accessibility.status).toBe("unknown-pending-review");
    const product = prepareProviderReviewPacket(plan, { ...offer, kind: "product" })!;
    expect(product.accessibility.attributes.map(a => a.id)).toEqual(["description", "packaging", "ordering"]);
    expect(product.accessibility.attributes[0].selfStatus).toBe("reported-unavailable");
  });
  it("rejects forged approval, invalid dates and fields and clears observation when unknown", () => {
    const plan = normalizeProviderPlan({ ...scope, reviewOffer: { accessibility: { experience: { "step-free": { selfStatus: "reported-available", observedOn: "2026-02-31", reviewStatus: "verified", diagnosis: "private-fixture" }, "rest-seating": { selfStatus: "verified" }, other: { selfStatus: "reported-available" } } } } });
    expect(plan.reviewOffer.accessibility.experience["step-free"]).toEqual({ selfStatus: "reported-available", observedOn: "" });
    const packet = prepareProviderReviewPacket(plan, offer)!;
    expect(JSON.stringify(packet)).not.toContain("private-fixture");
    expect(packet.accessibility.attributes.every(a => a.reviewStatus === "not-reviewed")).toBe(true);
    expect(updateAccessAnswer(plan, "experience", "other", { selfStatus: "reported-available" })).toEqual(plan);
    expect(updateAccessAnswer(plan, "experience", "step-free", { selfStatus: "unknown" }).reviewOffer.accessibility.experience["step-free"]).toBeUndefined();
  });
});
