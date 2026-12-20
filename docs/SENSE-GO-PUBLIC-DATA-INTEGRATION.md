# SENSE Go ↔ SENSE Experience — Public Data Integration Contract

**Status:** Proposed contract; implementation not yet present  
**Reviewed source:** `apps/sense-go` and `apps/sense-experience` on the SENSE core baseline  
**Rule:** No real destination/provider data is exposed until publication, authorization, and readiness checks are accepted.

## 1. Verified current state

### SENSE Go
- Expo / React Native client.
- Destination/experience cards are hard-coded in `App.tsx`.
- The current experience cards are explicitly labelled with states such as “قيد التحقق المحلي”, “نبحث عن مضيفين”, “نسخة تجريبية”, and “بانتظار الاعتماد”.
- It saves a visitor's plan and a separate Birzeit housing/mobility sample locally with AsyncStorage.
- Its package scripts currently provide start/android/ios/web only; there are no declared `check`, `test`, or `build` scripts in its package manifest.
- The Android workflow builds a debug APK artifact. That is not a signed store release.

### SENSE Experience
- Has a server-side tRPC router for provider interest, provider claims/evidence, reviewer decisions, and reviewer role administration.
- Its current public procedures are not a public destination catalogue.
- Runtime readiness blocks provider data until a database, explicit real-data approval, reviewer OIDC configuration, and at least one active reviewer exist.
- The existing `/healthz` response reports whether provider data is enabled; it does not publish destination records.

**Conclusion:** SENSE Go must not be wired to an imagined REST endpoint or scrape reviewer/provider workflows. A small, read-only public projection is required first.

## 2. Proposed public projection procedures

Add a separate, explicitly public read-only router namespace (suggested tRPC namespace: `publicCatalog`). Names below are proposed and do not exist yet.

| Procedure | Input | Output |
|---|---|---|
| `publicCatalog.listDestinations` | bounded pagination, optional region/category filters | approved destination cards |
| `publicCatalog.getDestination` | stable public destination ID | approved public destination detail |
| `publicCatalog.listExperiences` | destination ID, category, bounded pagination | published experience cards |
| `publicCatalog.getExperience` | stable public experience ID | public detail and provenance |
| `publicCatalog.listRoutes` | destination ID | reviewed route summaries and accessibility/safety status |

Every result should include:
- stable public ID;
- Arabic title and description, plus locale metadata where available;
- destination relationship;
- publication state (published only in this API);
- provenance/source label;
- `lastVerifiedAt` and verification status;
- media rights/attribution fields where applicable;
- explicit unknown/null values for unverified access, opening hours, availability, price, and booking.

Do not return a record simply because a provider submitted it. Only human-reviewed and published projections are eligible.

## 3. Data separation and privacy

The public projection must never expose:
- provider access codes or hashed access material;
- private provider contact details unless explicitly approved for public display;
- reviewer identity, role assignment, or reviewer session data;
- internal evidence attachments or private review notes;
- unpublished claims, pending provider interest, or rejection reasons;
- municipal citizen reports, attachments, identities, or operational notes;
- student housing contact information or unverified transport phone numbers.

SENSE Go's local saved plan remains a client-side preference. Do not send it to the server until account identity, consent, retention, and deletion behavior have been designed.

## 4. Data ownership

- SENSE Experience owns the reviewed tourism destination/experience publication state.
- SENSE Go owns presentation, filtering, local itinerary editing, and offline/local preferences.
- The mobile app is a consumer of public projections, not a source of truth for destination claims or provider verification.
- Municipal Urban-Sense records remain outside this integration.
- Birzeit housing/mobility is a separate pilot domain and must not be mixed into the Al-Eizariya tourism catalogue without an explicit product decision and domain contract.

## 5. Client implementation requirements

When the server contract is implemented:
1. Add a typed API client with an environment-configured base URL; never hard-code a production host.
2. Keep a clearly labelled demo mode when the API is not configured.
3. Distinguish loading, empty, offline, server-error, and unavailable states.
4. Do not silently fall back from a failed live request to demo content while labelling it as live.
5. Cache only public projections and define cache expiry/invalidation.
6. Validate response shape and handle API version mismatch.
7. Never put reviewer credentials or provider access codes in the mobile bundle.
8. Preserve accessible RTL behavior and add tests for Arabic content and long text.

## 6. Required quality gates for SENSE Go

Before connecting to real data:
- add `check`, `test`, and deterministic build scripts;
- add unit tests for filtering, itinerary persistence, malformed local storage, and API response parsing;
- add component tests for loading/empty/offline/error/demo states;
- add API contract tests for published-only filtering and privacy exclusions;
- verify the Android workflow on a pull request and retain the debug artifact;
- document the minimum supported Android version and test on a real device;
- review privacy/consent before adding accounts, remote itinerary sync, location tracking, or analytics.

## 7. Release stages

- **Stage A — Demo:** current hard-coded, labelled sample content and local plan. No live-data claims.
- **Stage B — Read-only integration:** public projection API in SENSE Experience plus typed mobile client and contract tests.
- **Stage C — Pilot:** limited destination records approved by a named reviewer, with source and last-verified metadata.
- **Stage D — Transactions:** booking requests or payments only after separate provider capacity, identity, consent, cancellation, payment, fulfilment, and support workflows are accepted.

No stage should be described as complete until its evidence is linked in the release record.
