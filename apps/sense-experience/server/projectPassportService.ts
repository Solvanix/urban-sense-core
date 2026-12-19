import { randomUUID } from "node:crypto";
import { z } from "zod";
import { findProviderInterestWithAccess, type ProviderInterestStore } from "./providerInterestService.js";

export const passportScoresSchema = z.object({
  visitorQuality: z.number().int().min(0).max(4),
  sustainability: z.number().int().min(0).max(4),
  innovation: z.number().int().min(0).max(4),
  digitalMarketing: z.number().int().min(0).max(4),
  financialModel: z.number().int().min(0).max(4),
  reviewableEvidence: z.number().int().min(0).max(4),
  experienceAudienceClarity: z.number().int().min(0).max(4)
}).strict();

export const passportDraftSchema = z.object({
  questionnaireVersion: z.literal("sense-rural-tourism-seven-lens-v1"),
  answers: z.record(z.string(), z.unknown()).refine((value) => JSON.stringify(value).length <= 24000, "Passport draft is too large."),
  consentDataProcessing: z.literal(true)
}).strict();

export const passportOwnerInputSchema = z.object({
  reference: z.string().trim().regex(/^SX-[A-Z0-9]{10}$/),
  accessCode: z.string().trim().regex(/^[A-Za-z0-9_-]{20,128}$/)
});

export type PassportDraft = z.infer<typeof passportDraftSchema>;
export type PassportAssessment = {
  id: string;
  profileId: string;
  questionnaireVersion: string;
  scores: z.infer<typeof passportScoresSchema>;
  score: number;
  recordedAt: string;
};
export type ProjectPassport = {
  id: string;
  interestId: string;
  questionnaireVersion: string;
  answers: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export interface ProjectPassportStore {
  findByInterestId(interestId: string): Promise<ProjectPassport | undefined>;
  saveDraft(profile: ProjectPassport): Promise<void>;
  insertAssessment(assessment: PassportAssessment): Promise<void>;
  listAssessments(profileId: string): Promise<PassportAssessment[]>;
}

export async function getMyPassport(interestStore: ProviderInterestStore, passportStore: ProjectPassportStore, owner: z.infer<typeof passportOwnerInputSchema>) {
  const interest = await findProviderInterestWithAccess(interestStore, owner);
  if (!interest) return undefined;
  const profile = await passportStore.findByInterestId(interest.id);
  if (!profile) return undefined;
  return { profile, assessments: await passportStore.listAssessments(profile.id) };
}

export async function saveMyPassportDraft(
  interestStore: ProviderInterestStore,
  passportStore: ProjectPassportStore,
  owner: z.infer<typeof passportOwnerInputSchema>,
  draft: PassportDraft,
  now = new Date()
) {
  const interest = await findProviderInterestWithAccess(interestStore, owner);
  if (!interest) throw new Error("Provider access could not be verified.");
  const current = await passportStore.findByInterestId(interest.id);
  const timestamp = now.toISOString();
  const profile: ProjectPassport = {
    id: current?.id ?? randomUUID(),
    interestId: interest.id,
    questionnaireVersion: draft.questionnaireVersion,
    answers: draft.answers,
    createdAt: current?.createdAt ?? timestamp,
    updatedAt: timestamp
  };
  await passportStore.saveDraft(profile);
  return { id: profile.id, questionnaireVersion: profile.questionnaireVersion, updatedAt: profile.updatedAt };
}

export async function recordMyPassportAssessment(
  interestStore: ProviderInterestStore,
  passportStore: ProjectPassportStore,
  owner: z.infer<typeof passportOwnerInputSchema>,
  scores: z.infer<typeof passportScoresSchema>,
  now = new Date()
): Promise<PassportAssessment> {
  const interest = await findProviderInterestWithAccess(interestStore, owner);
  if (!interest) throw new Error("Provider access could not be verified.");
  const profile = await passportStore.findByInterestId(interest.id);
  if (!profile) throw new Error("Save the Passport draft before recording an assessment.");
  const validatedScores = passportScoresSchema.parse(scores);
  const score = Math.round(Object.values(validatedScores).reduce((sum, value) => sum + value, 0) / 28 * 100);
  const assessment: PassportAssessment = {
    id: randomUUID(),
    profileId: profile.id,
    questionnaireVersion: profile.questionnaireVersion,
    scores: validatedScores,
    score,
    recordedAt: now.toISOString()
  };
  await passportStore.insertAssessment(assessment);
  return assessment;
}

export function createMemoryProjectPassportStore(): ProjectPassportStore {
  const profiles = new Map<string, ProjectPassport>();
  const assessments = new Map<string, PassportAssessment[]>();
  return {
    async findByInterestId(interestId) {
      const profile = profiles.get(interestId);
      return profile ? structuredClone(profile) : undefined;
    },
    async saveDraft(profile) {
      profiles.set(profile.interestId, structuredClone(profile));
    },
    async insertAssessment(assessment) {
      assessments.set(assessment.profileId, [...(assessments.get(assessment.profileId) ?? []), structuredClone(assessment)]);
    },
    async listAssessments(profileId) {
      return structuredClone(assessments.get(profileId) ?? []);
    }
  };
}
