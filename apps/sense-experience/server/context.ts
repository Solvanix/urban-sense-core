import type { ProviderInterestStore } from "./providerInterestService.js";
import { createMemoryClaimRegistryStore, type ClaimRegistryStore } from "./claimRegistryService.js";
import type { ReviewerIdentityStore, ReviewerSubjectResolver } from "./reviewerIdentityService.js";
import { resolveReviewerActor } from "./reviewerIdentityService.js";
import type { SenseContext } from "./trpc.js";
import { createMemoryProjectPassportStore, type ProjectPassportStore } from "./projectPassportService.js";

export async function createSenseContext<Request>(
  request: Request,
  store: ProviderInterestStore,
  reviewerResolver: ReviewerSubjectResolver<Request>,
  reviewerStore: ReviewerIdentityStore,
  claimStore: ClaimRegistryStore = createMemoryClaimRegistryStore(),
  passportStore: ProjectPassportStore = createMemoryProjectPassportStore()
): Promise<SenseContext> {
  return {
    store,
    claimStore,
    passportStore,
    reviewerStore,
    reviewer: await resolveReviewerActor(request, reviewerResolver, reviewerStore)
  };
}
