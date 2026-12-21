import { randomUUID } from "node:crypto";
import type { ReviewerActor } from "../src/onboarding/contracts.js";
import { destinationPlaceSchema, type DestinationPlace } from "../src/destinations/destinationPlaceContract.js";
import { decideDestinationReview, type DestinationReviewAction } from "../src/destinations/destinationReviewPolicy.js";

export type DestinationPlaceTransitionAction = Exclude<DestinationReviewAction, "submit_for_review">;

export type DestinationPlaceReviewEvent = {
  id: string;
  placeId: string;
  action: "created_for_review" | DestinationPlaceTransitionAction;
  fromStatus: DestinationPlace["status"] | null;
  toStatus: DestinationPlace["status"];
  actorId: string;
  occurredAt: string;
  reason?: string;
  evidenceRef?: string;
};

export type DestinationPlaceCreateInput = Omit<DestinationPlace, "status" | "visibility" | "updatedAt"> & {
  visibility: "private" | "public";
};

export interface DestinationPlaceStore {
  listForReview(): Promise<DestinationPlace[]>;
  findById(id: string): Promise<DestinationPlace | undefined>;
  createForReview(place: DestinationPlace, event: DestinationPlaceReviewEvent): Promise<void>;
  transition(place: DestinationPlace, expectedStatus: DestinationPlace["status"], event: DestinationPlaceReviewEvent): Promise<void>;
  listEvents(placeId: string): Promise<DestinationPlaceReviewEvent[]>;
}

export async function createDestinationPlaceForReview(
  store: DestinationPlaceStore,
  input: DestinationPlaceCreateInput,
  actor: ReviewerActor,
  now = new Date()
): Promise<DestinationPlace> {
  if (actor.role !== "administrator") throw new Error("Only an administrator can create a destination review record.");
  const place = destinationPlaceSchema.parse({
    ...input,
    status: "needs_review",
    visibility: input.visibility,
    updatedAt: now.toISOString()
  });
  const event: DestinationPlaceReviewEvent = {
    id: randomUUID(),
    placeId: place.id,
    action: "created_for_review",
    fromStatus: null,
    toStatus: "needs_review",
    actorId: actor.id,
    occurredAt: now.toISOString()
  };
  await store.createForReview(place, event);
  return place;
}

export async function transitionDestinationPlace(
  store: DestinationPlaceStore,
  placeId: string,
  actor: ReviewerActor,
  input: { action: DestinationPlaceTransitionAction; reason?: string; evidenceRef?: string },
  now = new Date()
): Promise<DestinationPlace> {
  if (actor.role !== "reviewer" && actor.role !== "administrator") throw new Error("Only a reviewer can change a destination review record.");
  const current = await store.findById(placeId);
  if (!current) throw new Error("Destination place not found.");
  const decision = decideDestinationReview({
    status: current.status,
    visibility: current.visibility,
    role: actor.role,
    actorId: actor.id,
    action: input.action,
    occurredAt: now.toISOString(),
    ...(input.reason ? { reason: input.reason } : {}),
    ...(input.evidenceRef ? { evidenceRef: input.evidenceRef } : {})
  });
  if (!decision.allowed) throw new Error(decision.message);

  const updated = destinationPlaceSchema.parse({
    ...current,
    status: decision.status,
    updatedAt: now.toISOString()
  });
  const event: DestinationPlaceReviewEvent = {
    id: randomUUID(),
    placeId: current.id,
    action: input.action,
    fromStatus: current.status,
    toStatus: decision.status,
    actorId: actor.id,
    occurredAt: now.toISOString(),
    ...(input.reason?.trim() ? { reason: input.reason.trim() } : {}),
    ...(input.evidenceRef?.trim() ? { evidenceRef: input.evidenceRef.trim() } : {})
  };
  await store.transition(updated, current.status, event);
  return updated;
}

function copyPlace(place: DestinationPlace): DestinationPlace {
  return {
    ...place,
    name: { ...place.name },
    coordinates: place.coordinates ? { ...place.coordinates } : undefined,
    accessibility: JSON.parse(JSON.stringify(place.accessibility)) as DestinationPlace["accessibility"]
  };
}

export function createMemoryDestinationPlaceStore(initial: DestinationPlace[] = []): DestinationPlaceStore & {
  listAllEvents(): DestinationPlaceReviewEvent[];
} {
  let places = initial.map(copyPlace);
  let events: DestinationPlaceReviewEvent[] = [];
  return {
    async listForReview() {
      return places.filter((place) => place.status === "needs_review" || place.status === "verified" || place.status === "published").map(copyPlace);
    },
    async findById(id) {
      const place = places.find((item) => item.id === id);
      return place ? copyPlace(place) : undefined;
    },
    async createForReview(place, event) {
      if (places.some((item) => item.id === place.id)) throw new Error("Destination place already exists.");
      places = [...places, copyPlace(place)];
      events = [...events, { ...event }];
    },
    async transition(place, expectedStatus, event) {
      const existing = places.find((item) => item.id === place.id);
      if (!existing) throw new Error("Destination place not found.");
      if (existing.status !== expectedStatus) throw new Error("Destination place changed during review; reload before retrying.");
      places = places.map((item) => item.id === place.id ? copyPlace(place) : item);
      events = [...events, { ...event }];
    },
    async listEvents(placeId) {
      return events.filter((event) => event.placeId === placeId).map((event) => ({ ...event }));
    },
    listAllEvents() {
      return events.map((event) => ({ ...event }));
    }
  };
}
