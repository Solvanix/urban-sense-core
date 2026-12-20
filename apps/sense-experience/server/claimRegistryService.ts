import { randomUUID } from "node:crypto";
import type { ProviderInterestStatusLookup, ReviewerActor } from "../src/onboarding/contracts.js";
import {
  claimDecisionOutcomes,
  claimStates,
  claimTypes,
  evidenceKinds,
  type ClaimEvidence,
  type ClaimReviewDecision,
  type ProviderClaimRecord
} from "../src/onboarding/claimRegistry.js";
import { assertReviewer } from "../src/onboarding/review.js";
import { findProviderInterestWithAccess, type ProviderInterestStore } from "./providerInterestService.js";

export type ClaimSubmissionInput = ProviderInterestStatusLookup & {
  type: (typeof claimTypes)[number];
  statement: string;
};

export type ClaimEvidenceInput = ProviderInterestStatusLookup & {
  claimId: string;
  kind: (typeof evidenceKinds)[number];
  evidenceReference: string;
  summary: string;
};

export type ClaimDecisionInput = {
  claimId: string;
  outcome: (typeof claimDecisionOutcomes)[number];
  reason: string;
};

export interface ClaimRegistryStore {
  insertClaim(claim: ProviderClaimRecord): Promise<void>;
  findClaimById(id: string): Promise<ProviderClaimRecord | undefined>;
  listClaimsForInterest(interestId: string): Promise<ProviderClaimRecord[]>;
  listClaimsForReview(): Promise<ProviderClaimRecord[]>;
  addEvidenceAtomically(evidence: ClaimEvidence, updatedAt: string): Promise<void>;
  listEvidence(claimId: string): Promise<ClaimEvidence[]>;
  decideClaimAtomically(decision: ClaimReviewDecision, nextState: ProviderClaimRecord["state"]): Promise<void>;
  listDecisions(claimId: string): Promise<ClaimReviewDecision[]>;
}

function assertInvited(status: string) {
  if (status !== "invited_to_onboard") throw new Error("Only invited providers can submit claims.");
}

export async function submitProviderClaim(interestStore: ProviderInterestStore, claimStore: ClaimRegistryStore, input: ClaimSubmissionInput, now = new Date()) {
  const interest = await findProviderInterestWithAccess(interestStore, input);
  if (!interest) throw new Error("Provider access could not be verified.");
  assertInvited(interest.status);

  const claim: ProviderClaimRecord = {
    id: randomUUID(),
    interestId: interest.id,
    type: input.type,
    statement: input.statement.trim(),
    state: "provider_stated",
    createdAt: now.toISOString(),
    updatedAt: now.toISOString()
  };
  await claimStore.insertClaim(claim);
  return claim;
}

export async function addClaimEvidence(interestStore: ProviderInterestStore, claimStore: ClaimRegistryStore, input: ClaimEvidenceInput, now = new Date()) {
  const interest = await findProviderInterestWithAccess(interestStore, input);
  if (!interest) throw new Error("Provider access could not be verified.");
  const claim = await claimStore.findClaimById(input.claimId);
  if (!claim || claim.interestId !== interest.id) throw new Error("Claim was not found for this provider.");
  if (claim.state === "verified" || claim.state === "rejected") throw new Error("Evidence cannot be added after a final decision.");

  const evidence: ClaimEvidence = {
    id: randomUUID(),
    claimId: claim.id,
    kind: input.kind,
    reference: input.evidenceReference.trim(),
    summary: input.summary.trim(),
    createdAt: now.toISOString()
  };
  await claimStore.addEvidenceAtomically(evidence, now.toISOString());
  return evidence;
}

export async function decideProviderClaim(claimStore: ClaimRegistryStore, actor: ReviewerActor, input: ClaimDecisionInput, now = new Date()) {
  assertReviewer(actor);
  const claim = await claimStore.findClaimById(input.claimId);
  if (!claim) throw new Error("Claim not found.");
  if (claim.state === "verified" || claim.state === "rejected") throw new Error("Claim already has a final decision.");
  if (input.reason.trim().length < 8) throw new Error("A clear review reason is required.");

  const decision: ClaimReviewDecision = {
    id: randomUUID(),
    claimId: claim.id,
    reviewerId: actor.id,
    outcome: input.outcome,
    reason: input.reason.trim(),
    decidedAt: now.toISOString()
  };
  await claimStore.decideClaimAtomically(decision, input.outcome === "verified" ? "verified" : input.outcome);
  return decision;
}

export function createMemoryClaimRegistryStore(initial?: { claims?: ProviderClaimRecord[]; evidence?: ClaimEvidence[]; decisions?: ClaimReviewDecision[] }): ClaimRegistryStore {
  let claims = [...(initial?.claims ?? [])];
  let evidence = [...(initial?.evidence ?? [])];
  let decisions = [...(initial?.decisions ?? [])];
  return {
    async insertClaim(claim) { claims = [...claims, { ...claim }]; },
    async findClaimById(id) { const claim = claims.find((item) => item.id === id); return claim ? { ...claim } : undefined; },
    async listClaimsForInterest(interestId) { return claims.filter((item) => item.interestId === interestId).map((item) => ({ ...item })); },
    async listClaimsForReview() { return claims.map((item) => ({ ...item })); },
    async addEvidenceAtomically(item, updatedAt) {
      const claim = claims.find((entry) => entry.id === item.claimId);
      if (!claim) throw new Error("Claim not found.");
      if (claim.state === "verified" || claim.state === "rejected") throw new Error("Claim already has a final decision.");
      evidence = [...evidence, { ...item }];
      claims = claims.map((entry) => entry.id === item.claimId ? { ...entry, state: "needs_evidence", updatedAt } : entry);
    },
    async listEvidence(claimId) { return evidence.filter((item) => item.claimId === claimId).map((item) => ({ ...item })); },
    async decideClaimAtomically(decision, nextState) {
      const claim = claims.find((entry) => entry.id === decision.claimId);
      if (!claim) throw new Error("Claim not found.");
      if (claim.state === "verified" || claim.state === "rejected") throw new Error("Claim already has a final decision.");
      if (decisions.some((entry) => entry.claimId === decision.claimId && (entry.outcome === "verified" || entry.outcome === "rejected"))) throw new Error("Claim already has a final decision.");
      decisions = [...decisions, { ...decision }];
      claims = claims.map((entry) => entry.id === decision.claimId ? { ...entry, state: nextState, updatedAt: decision.decidedAt } : entry);
    },
    async listDecisions(claimId) { return decisions.filter((item) => item.claimId === claimId).map((item) => ({ ...item })); }
  };
}
