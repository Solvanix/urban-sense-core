import { z } from "zod";

export const experienceFormats = ["guided_walk", "workshop", "tasting", "farm_visit", "cultural_activity", "mixed"] as const;
export const marketTestStatuses = ["not_started", "planned", "executed", "evaluated"] as const;
export const marketTestDecisions = ["pending", "launch", "iterate", "pivot"] as const;
export const budgetCurrencies = ["ILS", "USD", "EUR", "JOD"] as const;

const experiencePlanBaseSchema = z.object({
  title: z.string().trim().min(4).max(120),
  theme: z.string().trim().min(3).max(160),
  objective: z.string().trim().min(12).max(400),
  targetAudience: z.string().trim().min(3).max(180),
  locationArea: z.string().trim().min(2).max(120),
  durationMinutes: z.number().int().min(15).max(1440),
  groupSize: z.number().int().min(1).max(100),
  format: z.enum(experienceFormats),
  activities: z.array(z.string().trim().min(4).max(220)).min(1).max(8),
  equipment: z.string().trim().max(500),
  accessibilityPlan: z.string().trim().min(10).max(700),
  safetyRisks: z.string().trim().min(10).max(700),
  marketEvidence: z.string().trim().min(10).max(700),
  marketTestStatus: z.enum(marketTestStatuses),
  marketTestTargetSegment: z.string().trim().max(180),
  marketTestObjective: z.string().trim().max(400),
  marketTestSuccessMetrics: z.string().trim().max(400),
  marketTestDesign: z.string().trim().max(500),
  marketTestPrototype: z.string().trim().max(500),
  marketTestArea: z.string().trim().max(180),
  marketTestExecutionSummary: z.string().trim().max(700),
  marketTestEvidenceSummary: z.string().trim().max(700),
  marketTestImprovements: z.string().trim().max(700),
  marketTestDecision: z.enum(marketTestDecisions),
  feedbackMethod: z.string().trim().min(5).max(400),
  sustainabilityActions: z.string().trim().min(10).max(700),
  budgetCurrency: z.enum(budgetCurrencies).nullable(),
  developmentBudget: z.number().min(0).max(1000000),
  marketingBudget: z.number().min(0).max(1000000),
  operatingBudget: z.number().min(0).max(1000000),
  contingencyBudget: z.number().min(0).max(1000000),
  privateNotes: z.string().trim().max(1200)
});

// Editable local drafts may be incomplete. Bounds and field types still apply;
// the complete schema below is the only gate for a validated plan/export.
const editableExperiencePlanSchema = experiencePlanBaseSchema.extend({
  title: z.string().max(120),
  theme: z.string().max(160),
  objective: z.string().max(400),
  targetAudience: z.string().max(180),
  locationArea: z.string().max(120),
  durationMinutes: z.number().int().min(15).max(1440).nullable(),
  groupSize: z.number().int().min(1).max(100).nullable(),
  budgetCurrency: z.enum(budgetCurrencies).nullable().default(null),
  activities: z.array(z.string().max(220)).max(8),
  accessibilityPlan: z.string().max(700),
  safetyRisks: z.string().max(700),
  marketEvidence: z.string().max(700),
  feedbackMethod: z.string().max(400),
  sustainabilityActions: z.string().max(700)
});

export const experiencePlanSchema = experiencePlanBaseSchema.superRefine((value, context) => {
  if (totalExperiencePlanBudget(value) > 0 && value.budgetCurrency === null) {
    context.addIssue({ code: "custom", path: ["budgetCurrency"], message: "حدد عملة الميزانية قبل تصدير خطة تتضمن تكاليف." });
  }
  if (value.marketTestStatus !== "evaluated" && value.marketTestDecision !== "pending") {
    context.addIssue({ code: "custom", path: ["marketTestDecision"], message: "قرار الإطلاق أو التعديل أو تغيير الاتجاه يتطلب اختباراً مقيّماً." });
  }
  if (value.marketTestStatus === "not_started") return;
  const plannedFields: Array<[keyof typeof value, string]> = [
    ["marketTestTargetSegment", "الشريحة المستهدفة"],
    ["marketTestObjective", "هدف الاختبار"],
    ["marketTestSuccessMetrics", "مقاييس النجاح"],
    ["marketTestDesign", "تصميم الاختبار ومدته وطريقة التغذية الراجعة"],
    ["marketTestPrototype", "النموذج أو العينة"],
    ["marketTestArea", "سوق الاختبار"]
  ];
  for (const [field, label] of plannedFields) {
    if (String(value[field]).trim().length < 3) {
      context.addIssue({ code: "custom", path: [field], message: `أكمل ${label} قبل إعلان الاختبار مخططاً.` });
    }
  }
  if (value.marketTestStatus === "executed" || value.marketTestStatus === "evaluated") {
    if (value.marketTestExecutionSummary.trim().length < 10) {
      context.addIssue({ code: "custom", path: ["marketTestExecutionSummary"], message: "سجل ما نُفذ فعلياً قبل تغيير الحالة إلى منفذ." });
    }
  }
  if (value.marketTestStatus === "evaluated") {
    if (value.marketTestEvidenceSummary.trim().length < 10) {
      context.addIssue({ code: "custom", path: ["marketTestEvidenceSummary"], message: "أضف ملخص الأدلة والقيود قبل التقييم." });
    }
    if (value.marketTestImprovements.trim().length < 5) {
      context.addIssue({ code: "custom", path: ["marketTestImprovements"], message: "سجل التحسينات التي أجريتها أو سبب عدم التغيير." });
    }
    if (value.marketTestDecision === "pending") {
      context.addIssue({ code: "custom", path: ["marketTestDecision"], message: "اختر قراراً موثقاً: إطلاق أو تكرار الاختبار أو تغيير الاتجاه." });
    }
  }
});

export type ExperiencePlanDraft = z.infer<typeof experiencePlanSchema>;
export type EditableExperiencePlanDraft = z.infer<typeof editableExperiencePlanSchema>;

export function createExperiencePlanDraft(input: unknown): ExperiencePlanDraft {
  return experiencePlanSchema.parse(input);
}
export function createEditableExperiencePlanDraft(input: unknown): EditableExperiencePlanDraft {
  const draft = editableExperiencePlanSchema.parse(input);
  return { ...draft, marketTestDecision: draft.marketTestStatus === "evaluated" ? draft.marketTestDecision : "pending" };
}

/** Explicit local download only. Private notes never enter the shareable export;
 * all other fields should be reviewed by the author before sharing the file. */
export function createExperiencePlanExport(input: unknown) {
  const { privateNotes: _privateNotes, ...plan } = createExperiencePlanDraft(input);
  return {
    schemaVersion: 2,
    kind: "sense-experience-design-plan",
    status: "validated-local-planning-draft",
    notice: "Planning only. Not a booking, verified access or safety claim, approval or publication. Review before sharing.",
    plan,
    plannedBudgetCurrency: plan.budgetCurrency,
    plannedBudgetTotal: totalExperiencePlanBudget(plan)
  } as const;
}

export function totalExperiencePlanBudget(draft: Pick<ExperiencePlanDraft, "developmentBudget" | "marketingBudget" | "operatingBudget" | "contingencyBudget">): number {
  return draft.developmentBudget + draft.marketingBudget + draft.operatingBudget + draft.contingencyBudget;
}
