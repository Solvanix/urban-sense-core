import { z } from "zod";

export const accessVerificationStates = [
  "verified",
  "not_present",
  "not_applicable",
  "not_verified"
] as const;

export type AccessVerificationState = (typeof accessVerificationStates)[number];

const isoDateTime = z.string().min(10).max(40).refine(
  (value) => Number.isFinite(Date.parse(value)),
  "Expected a valid ISO date or date-time"
);

export const accessEvidenceSchema = z.object({
  kind: z.enum([
    "official_page",
    "document",
    "interview",
    "field_review",
    "repository",
    "community_note",
    "other"
  ]),
  label: z.string().trim().min(2).max(300),
  url: z.string().url().optional(),
  verifiedAt: isoDateTime
}).strict();

export const accessFeatureSchema = z.object({
  status: z.enum(accessVerificationStates),
  note: z.string().trim().max(500).optional(),
  evidence: accessEvidenceSchema.optional()
}).strict().superRefine((feature, context) => {
  if ((feature.status === "verified" || feature.status === "not_present") && !feature.evidence) {
    context.addIssue({
      code: "custom",
      path: ["evidence"],
      message: "Evidence is required for verified and not-present claims."
    });
  }

  if (feature.status === "not_applicable" && !feature.note?.trim()) {
    context.addIssue({
      code: "custom",
      path: ["note"],
      message: "Explain why this feature is not applicable."
    });
  }
});

export const destinationAccessibilitySchema = z.object({
  stepFree: accessFeatureSchema,
  steps: accessFeatureSchema,
  ramp: accessFeatureSchema,
  lift: accessFeatureSchema,
  accessibleToilet: accessFeatureSchema,
  seating: accessFeatureSchema,
  surface: accessFeatureSchema,
  gradient: accessFeatureSchema,
  hearingSupport: accessFeatureSchema,
  visualSupport: accessFeatureSchema,
  sensoryNotes: accessFeatureSchema,
  restPoints: accessFeatureSchema
}).strict();

export const destinationPlaceSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{2,80}$/),
  destinationId: z.string().regex(/^[a-z0-9][a-z0-9-]{2,80}$/),
  category: z.enum([
    "religious_site",
    "heritage_site",
    "museum",
    "craft_site",
    "nature_site",
    "service",
    "other"
  ]),
  name: z.object({
    ar: z.string().trim().min(2).max(160),
    en: z.string().trim().min(2).max(160).optional()
  }).strict(),
  summary: z.string().trim().max(1000).optional(),
  coordinates: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180)
  }).strict().optional(),
  status: z.enum(["draft", "needs_review", "verified", "published", "archived"]),
  visibility: z.enum(["private", "public"]),
  accessibility: destinationAccessibilitySchema,
  updatedAt: isoDateTime
}).strict();

export type DestinationPlace = z.infer<typeof destinationPlaceSchema>;
export type AccessFeature = z.infer<typeof accessFeatureSchema>;

/**
 * A positive accessibility claim may be shown only when it has an explicit
 * verified state and supporting evidence. Missing information is never treated
 * as proof that a place is accessible.
 */
export function canClaimFeatureAvailable(feature: AccessFeature): boolean {
  return feature.status === "verified" && Boolean(feature.evidence);
}
