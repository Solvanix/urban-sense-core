import {
  destinationPlaceSchema,
  type DestinationPlace
} from "./destinationPlaceContract.js";

/**
 * Fail-closed public catalogue boundary.
 *
 * Only schema-valid records explicitly marked both published and public are
 * eligible for the visitor-facing catalogue. Invalid, draft, private, archived,
 * and not-yet-reviewed records are omitted.
 */
export function getPublicDestinationPlaces(input: unknown): DestinationPlace[] {
  if (!Array.isArray(input)) return [];

  return input.flatMap((candidate) => {
    const parsed = destinationPlaceSchema.safeParse(candidate);
    if (!parsed.success) return [];

    const place = parsed.data;
    return place.status === "published" && place.visibility === "public"
      ? [place]
      : [];
  });
}
