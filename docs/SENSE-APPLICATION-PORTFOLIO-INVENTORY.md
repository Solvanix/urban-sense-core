# SENSE Application Portfolio — Code and Readiness Inventory

**Captured:** 2026-12-20  
**Repository inspected:** `Solvanix/urban-sense-core` at baseline `fabff29da20493e362e5c11f1ba86ce654090f13`  
**Purpose:** Distinguish working code, local prototypes, architecture-only folders, and externally dependent operations. This is a source inspection, not a live production audit.

## Portfolio inventory

| Application | What source code/documentation confirms | Readiness classification | Next decision |
|---|---|---|---|
| `apps/web` — Urban-Sense | React/Express/tRPC civic reporting application, MySQL/Drizzle, role/scope enforcement, citizen and operations flows, tests and deployment runbook. README identifies a published pilot URL. | Implemented application; published pilot is documented, but deployment health was not independently checked in this audit. | Keep as a separate municipal product and preserve its database/auth boundary. |
| `apps/sense-experience` — SENSE Experience | Separate tourism/provider application, MySQL/Drizzle schema, provider interest/claims/evidence/review workflow, reviewer identity foundation, local-first readiness UI. | Code foundation; real-data acceptance and production reviewer/database setup remain gated. | Canonical tourism-domain foundation; complete review/migration blockers before real provider data. |
| `apps/sense-go` — SENSE Go | Expo/React Native app with hard-coded illustrative experience cards, category filters, saved day plan in AsyncStorage, stories, and a Birzeit housing/mobility concept slice. No API dependency appears in its package manifest or inspected app entry. | Mobile prototype / local-first demonstration. It is not yet a live destination catalogue or booking client. | Keep demo content explicitly labelled; define a versioned read API before connecting it to live SENSE records. |
| `apps/pizza-hot` — Pizza hot | Static HTML/CSS/JS catalogue, local cart, human-review order form and text helper. README explicitly says no server-side order storage, payment, or delivery integration. | Static commerce prototype; published static URL is documented but order fulfilment is not live. | Treat as a reusable vertical commerce pilot only after provider data, backend, owner authentication and order workflow are implemented. |
| `apps/sense-story-01` | React editorial website for “حين يصبح الطريق سؤالًا”; source and media references; README warns it is not an independent evidence source. | Editorial/storytelling application. | Keep under SENSE Media; add source/provenance and rights review to publication workflow. |
| `apps/executive-visualization` | Static React/Vite site with build/check scripts; no backend indicated by package manifest. | Static visualization prototype. | Reuse as an internal presentation/analytics surface only after data contracts are defined. |
| `apps/sense-evidence-api` | README proposes a Ruby on Rails API and explicitly says no Rails application has been implemented in the folder. | Architecture proposal only; not an API service. | Do not deploy or integrate as a live endpoint. Decide whether it adds value beyond the evidence/review capabilities already in SENSE Experience. |
| `apps/pizza-hot` and other independent app folders | Separate app-specific code and package manifests. | Must be assessed individually; directory co-location does not imply shared runtime. | Do not merge runtimes or databases merely to simplify repository layout. |

## Product architecture decisions

1. **Urban-Sense is not the tourism platform.** It owns the municipal reporting lifecycle and remains isolated from visitor/provider records.
2. **SENSE Experience owns tourism-provider evidence and review.** It is the source for provider eligibility and reviewed tourism data once its real-data gates are satisfied.
3. **SENSE Go is a visitor client prototype.** It should consume approved, public projections from SENSE Experience through a read-only API; it should not query private provider records or write reviewer decisions.
4. **SENSE Market / Commerce is not yet a single production transaction service.** Pizza hot demonstrates a static vertical slice; the platform's internal cart/order MVP is separate; payment and fulfilment remain external and unverified.
5. **SENSE Media is an editorial layer.** Generated or illustrative media must not be presented as field evidence; every factual place claim needs provenance and review.
6. **SENSE Evidence API is not a second backend by default.** The existing Experience app already contains evidence and review structures. Avoid creating a second service until a concrete scale, compliance, or team-boundary need justifies it.

## SENSE Go integration contract — next design step

Before connecting the mobile app to real records, define a minimal public projection API:

- `GET /v1/destinations` — approved destination summaries only.
- `GET /v1/experiences` — approved, published experiences only.
- `GET /v1/experiences/:id` — public detail with provenance/last-verified indicators.
- `GET /v1/routes` — reviewed route records with safety/accessibility status and last-verified date.

The API must not expose private contact channels, provider access codes, reviewer identities, internal evidence attachments, unpublished claims, or municipal citizen records. Unknown availability must be represented as unknown, not as available.

A later authenticated write API for saved itineraries or booking requests requires separate privacy, identity, consent, abuse-prevention and operations decisions. Do not add it as part of the public read API.

## Definition of a truthful product status

- **Implemented:** code exists and automated checks pass for the relevant behavior.
- **Prototype:** the interface or local workflow can be demonstrated, but required backend, external service, or operational ownership is absent.
- **Documented deployment:** repository documentation provides a deployment URL; this audit has not independently checked uptime, current version, or backend health.
- **Production-ready:** staging/production checks, authorization, privacy, monitoring, backups, restore, operational ownership, and external integration evidence all pass.

Do not promote a product from prototype to production-ready based on screenshots, a successful static build, or a README statement alone.
