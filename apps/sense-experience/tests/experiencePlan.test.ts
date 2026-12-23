import { describe, expect, it } from "vitest";
import { createExperiencePlanDraft, totalExperiencePlanBudget, type ExperiencePlanDraft } from "../src/onboarding/experiencePlan.js";

const validDraft: ExperiencePlanDraft = {
  title: "ورشة زيتون وحكاية",
  theme: "الزيتون والذاكرة المحلية",
  objective: "أن يشارك الضيف في نشاط عملي ويتعرف إلى قصة المنتج وموسمه ومجتمعه.",
  targetAudience: "زوار مهتمون بالثقافة والطعام",
  locationArea: "منطقة عامة في بيت لحم",
  durationMinutes: 120,
  groupSize: 12,
  format: "workshop",
  activities: ["استقبال وتعريف بالمكان", "مشاركة عملية في نشاط الحرفة"],
  equipment: "أدوات الورشة ومستلزمات السلامة",
  accessibilityPlan: "التحقق ميدانياً من المدخل والسطح والجلوس ودورات المياه والبدائل قبل الإعلان.",
  safetyRisks: "تحديد المخاطر المرتبطة بالأدوات والمواد وتعيين مسؤول وإجراء إيقاف آمن.",
  marketEvidence: "مقابلات أولية مع زوار محتملين ومراجعة عروض مشابهة بتاريخ محدد.",
  feedbackMethod: "سؤال ختامي وملاحظة اختيارية بعد التجربة.",
  sustainabilityActions: "شراء مدخلات محلية وتقليل النفايات وتوضيح الأثر للمضيف.",
  developmentBudget: 100,
  marketingBudget: 50,
  operatingBudget: 200,
  contingencyBudget: 35,
  privateNotes: "ملاحظة داخلية لا تُعرض على الزائر."
};

describe("experience design planner", () => {
  it("accepts a complete local planning draft", () => {
    expect(createExperiencePlanDraft(validDraft)).toEqual(validDraft);
  });

  it("requires an explicit accessibility plan and safety risks", () => {
    expect(() => createExperiencePlanDraft({ ...validDraft, accessibilityPlan: "", safetyRisks: "" })).toThrow();
  });

  it("limits group size to a practical bounded range", () => {
    expect(() => createExperiencePlanDraft({ ...validDraft, groupSize: 0 })).toThrow();
    expect(() => createExperiencePlanDraft({ ...validDraft, groupSize: 101 })).toThrow();
  });

  it("calculates budget totals without inventing revenue", () => {
    expect(totalExperiencePlanBudget(validDraft)).toBe(385);
  });
});
