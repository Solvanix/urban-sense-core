import { asc, eq } from "drizzle-orm";
import { sxPassportAssessment, sxProjectPassport } from "../drizzle/schema.js";
import type { PassportAssessment, ProjectPassport, ProjectPassportStore } from "./projectPassportService.js";
import { getSenseExperienceDb } from "./db.js";

function toProfile(row: typeof sxProjectPassport.$inferSelect): ProjectPassport {
  return {
    id: row.id,
    interestId: row.interestId,
    questionnaireVersion: row.questionnaireVersion,
    answers: JSON.parse(row.answersJson) as Record<string, unknown>,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString()
  };
}

function toAssessment(row: typeof sxPassportAssessment.$inferSelect): PassportAssessment {
  return {
    id: row.id,
    profileId: row.profileId,
    questionnaireVersion: row.questionnaireVersion,
    scores: JSON.parse(row.scoresJson) as PassportAssessment["scores"],
    score: row.score,
    recordedAt: row.recordedAt.toISOString()
  };
}

export function createMysqlProjectPassportStore(): ProjectPassportStore {
  return {
    async findByInterestId(interestId) {
      const db = getSenseExperienceDb();
      const [row] = await db.select().from(sxProjectPassport).where(eq(sxProjectPassport.interestId, interestId)).limit(1);
      return row ? toProfile(row) : undefined;
    },
    async saveDraft(profile) {
      const db = getSenseExperienceDb();
      await db.insert(sxProjectPassport).values({
        id: profile.id,
        interestId: profile.interestId,
        questionnaireVersion: profile.questionnaireVersion,
        answersJson: JSON.stringify(profile.answers),
        consentDataProcessing: "granted",
        createdAt: new Date(profile.createdAt),
        updatedAt: new Date(profile.updatedAt)
      }).onDuplicateKeyUpdate({
        set: {
          questionnaireVersion: profile.questionnaireVersion,
          answersJson: JSON.stringify(profile.answers),
          consentDataProcessing: "granted",
          updatedAt: new Date(profile.updatedAt)
        }
      });
    },
    async insertAssessment(assessment) {
      const db = getSenseExperienceDb();
      await db.insert(sxPassportAssessment).values({
        id: assessment.id,
        profileId: assessment.profileId,
        questionnaireVersion: assessment.questionnaireVersion,
        scoresJson: JSON.stringify(assessment.scores),
        score: assessment.score,
        recordedAt: new Date(assessment.recordedAt)
      });
    },
    async listAssessments(profileId) {
      const db = getSenseExperienceDb();
      return (await db.select().from(sxPassportAssessment).where(eq(sxPassportAssessment.profileId, profileId)).orderBy(asc(sxPassportAssessment.recordedAt))).map(toAssessment);
    }
  };
}
