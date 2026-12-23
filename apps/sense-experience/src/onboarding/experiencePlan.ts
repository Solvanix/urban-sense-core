import { z } from "zod";

export const experienceFormats = ["guided_walk", "workshop", "tasting", "farm_visit", "cultural_activity", "mixed"] as const;

export const experiencePlanSchema = z.object({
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
  feedbackMethod: z.string().trim().min(5).max(400),
  sustainabilityActions: z.string().trim().min(10).max(700),
  developmentBudget: z.number().min(0).max(1000000),
  marketingBudget: z.number().min(0).max(1000000),
  operatingBudget: z.number().min(0).max(1000000),
  contingencyBudget: z.number().min(0).max(1000000),
  privateNotes: z.string().trim().max(1200)
});

export type ExperiencePlanDraft = z.infer<typeof experiencePlanSchema>;

export function createExperiencePlanDraft(input: ExperiencePlanDraft): ExperiencePlanDraft {
  return experiencePlanSchema.parse(input);
}

export function totalExperiencePlanBudget(draft: Pick<ExperiencePlanDraft, "developmentBudget" | "marketingBudget" | "operatingBudget" | "contingencyBudget">): number {
  return draft.developmentBudget + draft.marketingBudget + draft.operatingBudget + draft.contingencyBudget;
}
