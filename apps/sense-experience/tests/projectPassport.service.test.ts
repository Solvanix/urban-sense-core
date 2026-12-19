import { describe, expect, it } from "vitest";
import { createMemoryProviderInterestStore, submitProviderInterest } from "../server/providerInterestService.js";
import {
  createMemoryProjectPassportStore,
  getMyPassport,
  recordMyPassportAssessment,
  saveMyPassportDraft
} from "../server/projectPassportService.js";

const interestInput = {
  brandName: "مشروع اختبار",
  providerType: "artisan" as const,
  area: "منطقة اختبار",
  contactName: "صاحب مشروع اختباري",
  contactChannel: "test@example.invalid",
  shortDescription: "بيانات اصطناعية لاختبار حفظ جواز المشروع دون نشر أو تواصل حقيقي.",
  reviewConsent: true as const
};
const owner = async () => {
  const interestStore = createMemoryProviderInterestStore();
  const receipt = await submitProviderInterest(interestStore, interestInput);
  return { interestStore, owner: { reference: receipt.reference, accessCode: receipt.accessCode } };
};
const scores = {
  visitorQuality: 2,
  sustainability: 3,
  innovation: 1,
  digitalMarketing: 2,
  financialModel: 2,
  reviewableEvidence: 3,
  experienceAudienceClarity: 2
};

describe("Rural Passport persistence service", () => {
  it("requires the provider's reference and secret access code before saving", async () => {
    const { interestStore, owner: credentials } = await owner();
    const passportStore = createMemoryProjectPassportStore();
    await expect(saveMyPassportDraft(interestStore, passportStore, { ...credentials, accessCode: "wrong-access-code-that-is-long-enough" }, {
      questionnaireVersion: "sense-rural-tourism-seven-lens-v1",
      answers: { name: "اختبار" },
      consentDataProcessing: true
    })).rejects.toThrow("Provider access could not be verified.");
  });

  it("saves and resumes a consented draft without exposing private contact data", async () => {
    const { interestStore, owner: credentials } = await owner();
    const passportStore = createMemoryProjectPassportStore();
    const saved = await saveMyPassportDraft(interestStore, passportStore, credentials, {
      questionnaireVersion: "sense-rural-tourism-seven-lens-v1",
      answers: { projectName: "بيت الحرفة", audience: "زوار محليون" },
      consentDataProcessing: true
    });
    const resumed = await getMyPassport(interestStore, passportStore, credentials);
    expect(saved.id).toBe(resumed?.profile.id);
    expect(resumed?.profile.answers).toMatchObject({ projectName: "بيت الحرفة" });
    expect(JSON.stringify(resumed)).not.toContain("test@example.invalid");
  });

  it("keeps each assessment immutable and calculates the seven equal-weight lenses server-side", async () => {
    const { interestStore, owner: credentials } = await owner();
    const passportStore = createMemoryProjectPassportStore();
    await saveMyPassportDraft(interestStore, passportStore, credentials, {
      questionnaireVersion: "sense-rural-tourism-seven-lens-v1",
      answers: { projectName: "مشروع تجريبي" },
      consentDataProcessing: true
    });
    const first = await recordMyPassportAssessment(interestStore, passportStore, credentials, scores, new Date("2026-12-20T10:00:00.000Z"));
    const second = await recordMyPassportAssessment(interestStore, passportStore, credentials, { ...scores, sustainability: 4 }, new Date("2026-12-21T10:00:00.000Z"));
    const history = await getMyPassport(interestStore, passportStore, credentials);
    expect(first.score).toBe(54);
    expect(second.score).toBe(57);
    expect(history?.assessments).toHaveLength(2);
    expect(history?.assessments[0]?.scores.sustainability).toBe(3);
  });

  it("rejects scores outside the seven 0–4 rubric", async () => {
    const { interestStore, owner: credentials } = await owner();
    const passportStore = createMemoryProjectPassportStore();
    await saveMyPassportDraft(interestStore, passportStore, credentials, {
      questionnaireVersion: "sense-rural-tourism-seven-lens-v1",
      answers: {},
      consentDataProcessing: true
    });
    await expect(recordMyPassportAssessment(interestStore, passportStore, credentials, { ...scores, visitorQuality: 5 })).rejects.toThrow();
  });
});
