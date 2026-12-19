import { describe, expect, it } from "vitest";
import { createMemoryProviderInterestStore, submitProviderInterest } from "../server/providerInterestService.js";
import { createMemoryProjectPassportStore } from "../server/projectPassportService.js";
import { createMemoryReviewerIdentityStore } from "../server/reviewerIdentityService.js";
import { appRouter } from "../server/router.js";

const interestInput = {
  brandName: "مشروع اختبار",
  providerType: "artisan" as const,
  area: "منطقة اختبار",
  contactName: "صاحب مشروع اختباري",
  contactChannel: "private@example.invalid",
  shortDescription: "بيانات اصطناعية لاختبار واجهة جواز المشروع دون نشر أو تواصل حقيقي.",
  reviewConsent: true as const
};
const scores = {
  visitorQuality: 2, sustainability: 3, innovation: 1, digitalMarketing: 2,
  financialModel: 2, reviewableEvidence: 3, experienceAudienceClarity: 2
};

describe("project Passport API", () => {
  it("saves and retrieves a private owner draft using the existing one-time access credential", async () => {
    const store = createMemoryProviderInterestStore();
    const passportStore = createMemoryProjectPassportStore();
    const reviewerStore = createMemoryReviewerIdentityStore();
    const caller = appRouter.createCaller({ store, passportStore, reviewerStore, reviewer: null });
    const receipt = await caller.providerInterest.submit(interestInput);
    const owner = { reference: receipt.reference, accessCode: receipt.accessCode };
    const saved = await caller.projectPassport.saveDraft({
      ...owner,
      draft: { questionnaireVersion: "sense-rural-tourism-seven-lens-v1", answers: { projectName: "مشروع محلي" }, consentDataProcessing: true }
    });
    const result = await caller.projectPassport.getMine(owner);
    expect(result.profile.id).toBe(saved.id);
    expect(result.profile.answers).toMatchObject({ projectName: "مشروع محلي" });
    expect(JSON.stringify(result)).not.toContain("private@example.invalid");
  });

  it("rejects invalid owner credentials and malformed seven-lens scores", async () => {
    const store = createMemoryProviderInterestStore();
    const passportStore = createMemoryProjectPassportStore();
    const caller = appRouter.createCaller({ store, passportStore, reviewerStore: createMemoryReviewerIdentityStore(), reviewer: null });
    const receipt = await caller.providerInterest.submit(interestInput);
    await expect(caller.projectPassport.saveDraft({
      reference: receipt.reference, accessCode: "wrong-access-code-that-is-long-enough",
      draft: { questionnaireVersion: "sense-rural-tourism-seven-lens-v1", answers: {}, consentDataProcessing: true }
    })).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(caller.projectPassport.recordAssessment({
      reference: receipt.reference, accessCode: receipt.accessCode,
      scores: { ...scores, visitorQuality: 5 }
    })).rejects.toThrow();
  });

  it("records assessment history as append-only records and computes the score on the server", async () => {
    const store = createMemoryProviderInterestStore();
    const passportStore = createMemoryProjectPassportStore();
    const caller = appRouter.createCaller({ store, passportStore, reviewerStore: createMemoryReviewerIdentityStore(), reviewer: null });
    const receipt = await caller.providerInterest.submit(interestInput);
    const owner = { reference: receipt.reference, accessCode: receipt.accessCode };
    await caller.projectPassport.saveDraft({
      ...owner,
      draft: { questionnaireVersion: "sense-rural-tourism-seven-lens-v1", answers: { projectName: "مشروع" }, consentDataProcessing: true }
    });
    const first = await caller.projectPassport.recordAssessment({ ...owner, scores });
    const second = await caller.projectPassport.recordAssessment({ ...owner, scores: { ...scores, sustainability: 4 } });
    const history = await caller.projectPassport.getMine(owner);
    expect(first.score).toBe(54);
    expect(second.score).toBe(57);
    expect(history.assessments).toHaveLength(2);
  });
});
