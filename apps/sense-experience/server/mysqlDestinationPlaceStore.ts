import { and, desc, eq, inArray } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { destinationPlaceSchema, type DestinationPlace } from "../src/destinations/destinationPlaceContract.js";
import { sxDestinationPlace, sxDestinationPlaceReviewEvent } from "../drizzle/schema.js";
import type { DestinationPlaceReviewEvent, DestinationPlaceStore } from "./destinationPlaceService.js";
import { getSenseExperienceDb } from "./db.js";

function toPlace(row: typeof sxDestinationPlace.$inferSelect): DestinationPlace {
  let accessibility: unknown;
  try {
    accessibility = JSON.parse(row.accessibilityJson);
  } catch {
    throw new Error("Stored destination accessibility data is invalid JSON.");
  }
  return destinationPlaceSchema.parse({
    id: row.id,
    destinationId: row.destinationId,
    category: row.category,
    name: { ar: row.nameAr, ...(row.nameEn ? { en: row.nameEn } : {}) },
    ...(row.summary ? { summary: row.summary } : {}),
    ...(row.latitude !== null && row.longitude !== null ? { coordinates: { latitude: row.latitude, longitude: row.longitude } } : {}),
    status: row.status,
    visibility: row.visibility,
    accessibility,
    updatedAt: row.updatedAt.toISOString()
  });
}

function toEvent(row: typeof sxDestinationPlaceReviewEvent.$inferSelect): DestinationPlaceReviewEvent {
  return {
    id: row.id,
    placeId: row.placeId,
    action: row.action,
    fromStatus: row.fromStatus,
    toStatus: row.toStatus,
    actorId: row.actorId,
    occurredAt: row.occurredAt.toISOString(),
    ...(row.reason ? { reason: row.reason } : {}),
    ...(row.evidenceRef ? { evidenceRef: row.evidenceRef } : {})
  };
}

function placeValues(place: DestinationPlace) {
  return {
    id: place.id,
    destinationId: place.destinationId,
    category: place.category,
    nameAr: place.name.ar,
    nameEn: place.name.en ?? null,
    summary: place.summary ?? null,
    latitude: place.coordinates?.latitude ?? null,
    longitude: place.coordinates?.longitude ?? null,
    status: place.status,
    visibility: place.visibility,
    accessibilityJson: JSON.stringify(place.accessibility),
    updatedAt: new Date(place.updatedAt)
  };
}

function eventValues(event: DestinationPlaceReviewEvent) {
  return {
    id: event.id || randomUUID(),
    placeId: event.placeId,
    action: event.action,
    fromStatus: event.fromStatus,
    toStatus: event.toStatus,
    actorId: event.actorId,
    occurredAt: new Date(event.occurredAt),
    reason: event.reason ?? null,
    evidenceRef: event.evidenceRef ?? null
  };
}

export function createMysqlDestinationPlaceStore(): DestinationPlaceStore {
  return {
    async listForReview() {
      const db = getSenseExperienceDb();
      const rows = await db.select().from(sxDestinationPlace)
        .where(inArray(sxDestinationPlace.status, ["needs_review", "verified", "published"]))
        .orderBy(desc(sxDestinationPlace.updatedAt));
      return rows.map(toPlace);
    },
    async findById(id) {
      const db = getSenseExperienceDb();
      const [row] = await db.select().from(sxDestinationPlace).where(eq(sxDestinationPlace.id, id)).limit(1);
      return row ? toPlace(row) : undefined;
    },
    async createForReview(place, event) {
      const db = getSenseExperienceDb();
      await db.transaction(async (transaction) => {
        await transaction.insert(sxDestinationPlace).values(placeValues(place));
        await transaction.insert(sxDestinationPlaceReviewEvent).values(eventValues(event));
      });
    },
    async transition(place, expectedStatus, event) {
      const db = getSenseExperienceDb();
      await db.transaction(async (transaction) => {
        const [current] = await transaction.select().from(sxDestinationPlace)
          .where(and(eq(sxDestinationPlace.id, place.id), eq(sxDestinationPlace.status, expectedStatus)))
          .limit(1);
        if (!current) throw new Error("Destination place changed during review; reload before retrying.");
        const [updateResult] = await transaction.update(sxDestinationPlace).set(placeValues(place))
          .where(and(eq(sxDestinationPlace.id, place.id), eq(sxDestinationPlace.status, expectedStatus)));
        // The conditional UPDATE is the concurrency gate: only the reviewer that
        // changes exactly one row may append the corresponding audit event.
        if (updateResult.affectedRows !== 1) {
          throw new Error("Destination place changed during review; reload before retrying.");
        }
        await transaction.insert(sxDestinationPlaceReviewEvent).values(eventValues(event));
      });
    },
    async listEvents(placeId) {
      const db = getSenseExperienceDb();
      const rows = await db.select().from(sxDestinationPlaceReviewEvent)
        .where(eq(sxDestinationPlaceReviewEvent.placeId, placeId))
        .orderBy(desc(sxDestinationPlaceReviewEvent.occurredAt));
      return rows.map(toEvent);
    }
  };
}
