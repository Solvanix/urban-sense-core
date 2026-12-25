# SENSE Data Studio — Canonical Data & Product Integration Contract

**Status:** implementation contract for the SENSE Experience MVP; not a production migration.
**Repository:** `Solvanix/urban-sense-core`
**Owner product direction:** SENSE, with Al-Eizariya as the first operating pilot.
**Database boundary:** the dedicated MySQL database configured by `SENSE_EXPERIENCE_DATABASE_URL`. Never reuse Urban-Sense civic tables or credentials.

## 1. Product decision

SENSE will operate as one connected product ecosystem over governed data, not a collection of disconnected websites:

- **SENSE Discover:** public destination, place, route and story discovery.
- **SENSE Market:** product catalogue and purchase enquiries; the commerce transaction lifecycle remains separate until legally and technically ready.
- **SENSE Go:** visitor-facing mobile discovery and saved itineraries.
- **SENSE Partner / Rural Passport:** provider onboarding, project profile, readiness, evidence and improvement actions.
- **SENSE Admin / Data Studio:** internal curation, verification, permissions, publishing and operational queues.
- **SENSE AI Agent:** read-only retrieval and itinerary suggestions from approved, current records; never invent availability or silently publish generated content.

These are product surfaces. They must share canonical identifiers and approved records through explicit APIs; they must not share unrestricted database access.

## 2. Existing capabilities to reuse

The repository already contains:
- `apps/sense-experience` with its own MySQL/Drizzle schema, reviewer identity and role assignments.
- Provider interest, provider claims, claim evidence, review decisions and audit events in `sx_*` tables.
- A local-first Tourism Project Passport at `/جواز-المشروع` / `/tourism-readiness`, with outputs for a visitor card, interview summary, WordPress story outline and gap map.
- Launchpad / campaign-lab workflows and a public experience surface.
- A separate SENSE Go Expo application.

The project-profile reference specifies seven readiness lenses scored 0–4 with equal weighting in the initial guidance model. Preserve that existing model; do not introduce new weighted scores without field validation. The readiness score is advisory, not a licence, quality certificate or publication approval.

## 3. Canonical record model

Every record receives a stable opaque ID (UUID/ULID or the repository's established ID helper). Human-readable slugs are presentation aliases, never primary keys.

### 3.1 Core entities

| Entity | Minimum fields | Main relations |
|---|---|---|
| Place | id, name, placeType, parentPlaceId, publicArea, coordinatesVisibility, lat/lng when approved, summary, status | stories, routes, providers, experiences, media |
| Story | id, placeId, title, language, storyType, body, author/source attribution, editorialStatus | place, claims, media |
| Route | id, title, origin/destination, stops/order, distance/duration when verified, difficulty, accessStatus, season, status | places, experiences, media |
| Provider | id, displayName, providerType, area, privateContactRef, consentState, onboardingStatus | projects, experiences, products, evidence |
| ProjectProfile | id, providerId, publicName, description, sectors, services, stage, seasonality, audience, operatingNeeds | readiness assessments, gap actions, stories |
| ExperienceListing | id, providerId, placeId, title, category, duration, capacity, language, access facts, safety notes, price provenance, availability mode, publication state | route, media, requests |
| Product | id, providerId, placeId, title, description, category, SKU/reference, price/currency/unit, stock mode, status | media, story, order/enquiry |
| MediaAsset | id, storage reference, mediaType, caption, altText, creator, rights basis, consent reference, visibility, moderation state | any supported entity via relation table |
| Evidence | id, subjectType, subjectId, claimType, evidenceType, sourceReference, summary, submittedBy, reviewedBy, state, checkedAt, expiresAt | claims, places, stories, listings, providers |
| ReadinessAssessment | id, projectId, questionnaireVersion, answers, seven lens scores, overall score, assessor, assessedAt, state | gap actions |
| GapAction | id, assessmentId, lens, gap, recommendedAction, priority, owner, dueDate, status, completionEvidenceId | project |
| PublishRecord | id, entityType, entityId, channel, state, approvedBy, approvedAt, publishedAt, externalUrl | public channels |

The first implementation may normalize these into fewer tables where the current schema and query patterns justify it. Do not create one giant JSON-only table: stable relations, permission boundaries and searchable fields must remain explicit.

### 3.2 Shared relation and provenance rules

- Use explicit relation rows for many-to-many links (place-story, place-media, provider-product, route-stop, experience-media).
- Every factual claim that affects visitor decisions must have provenance: source, submitter, verification state, reviewer and review time.
- Distinguish `provider_stated`, `community_reported`, `editorially_reviewed` and `verified`; never collapse these into one generic “true” state.
- Keep private contact details separate from public profile data.
- Exact coordinates for sensitive or private sites remain restricted; public area/general location can be shown independently.
- Media cannot be published without a recorded rights basis and any required subject/owner consent.
- Price and availability always carry source and validity timestamp. Unknown means unknown, not available.

## 4. Rural Passport: questionnaire-to-development workflow

The questionnaire is an intake and learning instrument, not a one-off survey export.

1. **Consent and profile:** capture the purpose, privacy notice version, visibility choices and contact channel separately from public content.
2. **Short first pass:** collect the minimum profile and service facts; progressively request deeper operational, sustainability, marketing and business information only when useful.
3. **Assessment:** retain the source answers and questionnaire version. Score seven lenses on the established 0–4 scale with equal weighting in the first version.
4. **Critical gates:** safety, permissions, accessibility facts, privacy consent and media rights are separate gates. A high score cannot override a failed critical gate.
5. **Gap plan:** turn low-confidence or missing information into prioritized actions, not punitive labels.
6. **Support matching:** recommend training, field verification, photography, pricing support, packaging, digital presence or partner introductions based on the gap.
7. **Evidence update:** the owner or reviewer attaches evidence; assessment history remains immutable and a new assessment records progress.
8. **Publication review:** create a public preview from approved fields only. Provider consent and editorial approval are both required.
9. **Reassessment:** show progress over time and explain what changed, who reviewed it and what remains unknown.

Suggested project pathways are developmental, not rankings:
- Idea / early initiative — foundational guidance and business-model support.
- Operating but under-documented — evidence and service-design support.
- Ready for a limited trial — supervised pilot with explicit scope and visitor feedback.
- Publicly presentable — approved public profile and media package.
- Partner-ready — additional due diligence before referrals or commercial arrangements.

No pathway guarantees grants, customers, bookings or certification.

## 5. Data Studio screens

The first admin release should contain:
1. **Overview:** counts by entity and workflow state; overdue reviews; records needing re-verification.
2. **Places:** create/edit place, parent area, public-location policy and related content.
3. **Stories:** language variants, attribution, fact-check notes and editorial state.
4. **Media library:** asset metadata, rights, consent, captions, alt text and reuse relations.
5. **Providers & passports:** private onboarding profile, public preview, consent and readiness history.
6. **Products & experiences:** provider-linked catalogue, price/availability provenance and publication checks.
7. **Evidence review:** claim queue, evidence inspection, reviewer decision and audit history.
8. **Improvement plans:** actions, responsible person, due date and completion evidence.
9. **Publishing:** channel preview, approvals, external URL and last-sync status.

Do not expose an admin screen publicly or treat a hidden route as authorization. Every server procedure must enforce reviewer identity and role checks.

## 6. Public and partner outputs

From the same canonical record, generate reviewable drafts for:
- place and destination page;
- story page and WordPress editorial draft;
- route card and itinerary reference;
- product page and share card;
- experience listing and request-information link;
- partner profile and readiness summary.

Generated copy is a draft. Publication is a separate, logged action. WordPress is an editorial destination, not the canonical database. Social designs in Canva/Adobe Express consume approved exports; they do not become the source of truth.

## 7. API and security boundaries

- Keep the dedicated SENSE Experience database and `sx_*` namespace isolated from Urban-Sense civic data.
- Keep commerce/order tables and payment credentials separate from experience requests.
- Expose typed tRPC procedures or explicit API contracts; no client-side direct database access.
- Enforce role checks server-side for reviewer, editor, operator and administrator actions.
- Use audit events for consent changes, evidence decisions, publication, role changes and sensitive edits.
- Collect the minimum personal data. Define retention and deletion before real-provider intake.
- Use synthetic fixtures in development and test environments.
- Never log private contact values, credentials or sensitive coordinates.
- Do not run migrations against production as part of this documentation/specification change.

## 8. Delivery sequence and acceptance gates

### Phase A — Canonical inventory (first)
- Map current Drizzle tables, local-first passport state, route/story datasets and existing media references.
- Produce a field-by-field mapping and identify duplicate/contradictory sources.
- Decide which existing data becomes canonical and which remains a read-only legacy source.

**Accept when:** every existing data source has an owner, identifier strategy, sensitivity class and migration decision.

### Phase B — Durable core records
- Add only the missing normalized tables and relations after the inventory.
- Add schema validation, authorization tests, audit events and reversible migrations.
- Build admin CRUD for places, stories, media metadata and provider profiles.

**Accept when:** records survive sessions, relations resolve correctly, private fields cannot leak, and tests cover role boundaries.

### Phase C — Passport workflow
- Persist questionnaire versions, answers, assessment history and gap actions.
- Add owner-facing progress and reviewer evidence queue.
- Keep score advisory and critical gates explicit.

**Accept when:** one test provider can complete intake, receive a gap plan, attach evidence, be reviewed, and produce a public preview without exposing private fields.

### Phase D — Connected catalogues
- Link approved places, stories, experiences and products.
- Add publishing previews and shareable public URLs.
- Connect visitor app and store via stable APIs/IDs, not duplicated data entry.

**Accept when:** an approved record is entered once and appears consistently in the authorized product surfaces.

### Phase E — AI and distribution
- Add retrieval over approved records with source/date citations.
- Export approved content to WordPress and design workflows.
- Measure discovery-to-enquiry and provider improvement, not vanity metrics alone.

**Accept when:** AI cannot surface drafts/private data or claim live availability, and external publishing has approval and rollback records.

## 9. Explicit non-goals for this first implementation

- No production database migration or data import before inventory, backup and rollback review.
- No automatic public listing of survey submissions.
- No automatic grant eligibility, certification or provider ranking.
- No live booking, payment, ticketing, GDS or OTA claims.
- No forced merge of `sense-hub`, `urban_symbolic_city` or WordPress into the tourism database.
- No bulk social publishing without human review.

## 10. First engineering task

Inspect the current source files and map:
- `apps/sense-experience/drizzle/schema.ts` and generated migrations;
- local passport storage and export logic;
- route/place/story datasets and their identifiers;
- current claims/evidence review routers and reviewer authorization;
- `sense-hub` product identifiers and current store API boundaries.

Then produce a reviewed migration plan. Only after that should the first durable Data Studio feature be coded. This order prevents duplicate entities, broken local data and unsafe production changes.
