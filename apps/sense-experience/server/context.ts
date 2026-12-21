import type { ProviderInterestStore } from "./providerInterestService.js";
import { createMemoryClaimRegistryStore, type ClaimRegistryStore } from "./claimRegistryService.js";
import type { ReviewerIdentityStore, ReviewerSubjectResolver } from "./reviewerIdentityService.js";
import { resolveReviewerActor } from "./reviewerIdentityService.js";
import type { SenseContext } from "./trpc.js";
import type { DestinationPlaceStore } from "./destinationPlaceService.js";

export async function createSenseContext<Request>(
  request: Request,
  store: ProviderInterestStore,
  reviewerResolver: ReviewerSubjectResolver<Request>,
  reviewerStore: ReviewerIdentityStore,
  claimStore: ClaimRegistryStore = createMemoryClaimRegistryStore(),
  destinationPlaceStore?: DestinationPlaceStore
): Promise<SenseContext> {
  return {
    store,
    claimStore,
    destinationPlaceStore,
    reviewerStore,
    reviewer: await resolveReviewerActor(request, reviewerResolver, reviewerStore)
  };
}
