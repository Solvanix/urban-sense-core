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
  marketTestStatus: "not_started",
  marketTestTargetSegment: "",
  marketTestObjective: "",
  marketTestSuccessMetrics: "",
  marketTestDesign: "",
  marketTestPrototype: "",
  marketTestArea: "",
  marketTestExecutionSummary: "",
  marketTestEvidenceSummary: "",
  marketTestImprovements: "",
  marketTestDecision: "pending",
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


  it("requires the nine-step test plan fields before a test can be marked planned", () => {
    expect(() => createExperiencePlanDraft({ ...validDraft, marketTestStatus: "planned" })).toThrow();
    expect(createExperiencePlanDraft({
      ...validDraft,
      marketTestStatus: "planned",
      marketTestTargetSegment: "زوار مهتمون بالطعام والثقافة",
      marketTestObjective: "قياس وضوح القيمة واستعداد الشريحة لطلب التجربة.",
      marketTestSuccessMetrics: "عدد الاستفسارات المؤهلة ونسبة إكمال التجربة.",
      marketTestDesign: "اختبار محدود لمدة أسبوع مع مقابلة ختامية وموافقة المشاركين.",
      marketTestPrototype: "جلسة نموذجية واحدة ببرنامج محدد.",
      marketTestArea: "منطقة تجريبية معلومة"
    }).marketTestStatus).toBe("planned");
  });

  it("requires an execution record before a market test can be marked executed", () => {
    const planned = {
      ...validDraft,
      marketTestStatus: "executed" as const,
      marketTestTargetSegment: "زوار مهتمون بالطعام والثقافة",
      marketTestObjective: "قياس وضوح القيمة واستعداد الشريحة لطلب التجربة.",
      marketTestSuccessMetrics: "عدد الاستفسارات المؤهلة ونسبة إكمال التجربة.",
      marketTestDesign: "اختبار محدود لمدة أسبوع مع مقابلة ختامية وموافقة المشاركين.",
      marketTestPrototype: "جلسة نموذجية واحدة ببرنامج محدد.",
      marketTestArea: "منطقة تجريبية معلومة"
    };
    expect(() => createExperiencePlanDraft(planned)).toThrow();
    expect(createExperiencePlanDraft({
      ...planned,
      marketTestExecutionSummary: "نُفذت جلسة اختبار واحدة وسُجلت النتائج التشغيلية."
    }).marketTestStatus).toBe("executed");
  });

  it("does not allow an evaluated market test without execution evidence and a decision", () => {
    const planned = {
      ...validDraft,
      marketTestStatus: "evaluated" as const,
      marketTestTargetSegment: "زوار مهتمون بالطعام والثقافة",
      marketTestObjective: "قياس وضوح القيمة واستعداد الشريحة لطلب التجربة.",
      marketTestSuccessMetrics: "عدد الاستفسارات المؤهلة ونسبة إكمال التجربة.",
      marketTestDesign: "اختبار محدود لمدة أسبوع مع مقابلة ختامية وموافقة المشاركين.",
      marketTestPrototype: "جلسة نموذجية واحدة ببرنامج محدد.",
      marketTestArea: "منطقة تجريبية معلومة"
    };
    expect(() => createExperiencePlanDraft(planned)).toThrow();
    expect(createExperiencePlanDraft({
      ...planned,
      marketTestExecutionSummary: "نُفذت جلسة واحدة بموافقة المشاركين وسجلنا ملاحظات دون بيانات تعريفية.",
      marketTestEvidenceSummary: "ثلاث ملاحظات مكتوبة؛ العينة صغيرة ولا تمثل السوق كله.",
      marketTestImprovements: "اختصرنا زمن الانتظار وأضفنا شرحاً تمهيدياً بناءً على الملاحظات.",
      marketTestDecision: "iterate"
    }).marketTestDecision).toBe("iterate");
  });

  it("calculates budget totals without inventing revenue", () => {
    expect(totalExperiencePlanBudget(validDraft)).toBe(385);
  });
});
