# SENSE Tourism Implementation Readiness — Repository Evidence

**Reviewed:** 2026-12-22
**Repository:** `Solvanix/urban-sense-core`
**Scope:** read-only inspection of the default-branch application and the proposed Tourism Operations documentation branch.
**Purpose:** distinguish implemented behavior from proposals before adding business, partner or booking code.

## 1. Verified current product structure

The default-branch README and `apps/sense-experience/README.md` establish:
- `apps/sense-experience` is the Arabic tourism web application for destination discovery, itinerary planning, provider interest/onboarding and human review.
- `apps/sense-go` is a separate Expo mobile application.
- `apps/web` is Urban-Sense civic reporting and must remain isolated from tourism identity, data and permissions.
- The older `tourism/` directory is described as a legacy/experimental GitHub Pages reference, not the source of the current product.
- Commerce and travel operations are distinct domains; shop orders must not be treated as travel reservations.

## 2. Verified current application/API capabilities

Inspection of `apps/sense-experience/package.json`, `server/index.ts`, `server/router.ts`, `server/runtimeReadiness.ts`, `drizzle/schema.ts`, `apps/sense-experience/README.md`, `REAL-DATA-READINESS.md` and `SERVICE-DATA-CONTRACT.md` supports the following status:

| Capability | Evidence-based status |
|---|---|
| Destination discovery and itinerary UI | Present in the application; content remains subject to evidence/review rules. |
| Provider interest submission | API/router and MySQL store/schema exist. This is an interest/onboarding request, not a fully verified supplier account or public listing. |
| Provider claims/evidence/review | Schema, services and protected procedures exist; real-data operation remains gated. |
| Reviewer identity and roles | Dedicated identity/role contracts and OIDC path exist; must be configured and tested in the target environment. |
| Runtime real-data gate | Present; requires dedicated DB URL, explicit real-data approval, OIDC configuration and active reviewer. |
| Tourism service catalogue and customer booking requests | Specified in the proposed Tourism Operations documents; not verified as implemented in the default-branch API. |
| Travel-office CRM, quote workflow and customer operations | Not verified as implemented. |
| Tourism-company departures, tour fulfilment and costing | Not verified as implemented. |
| Partner-to-partner handoff, referral attribution and commission ledger | Not verified as implemented. |
| Multi-tenant organization isolation | Proposed in the business/partner operating model; not verified as implemented in the current schema/API. |
| GDS/Amadeus/Sabre/Travelport connection | Not implemented/authorized in the reviewed current MVP. |
| Payment collection, airline ticketing and live inventory | Not part of the verified current operating capability. |

## 3. Existing safeguards to preserve

- The tourism API is separate from Urban-Sense.
- Provider data acceptance is fail-closed until the dedicated runtime prerequisites are met.
- Reviewer roles are server-side and must not be inferred from client-supplied headers.
- A submitted provider-interest request is not approval, verification or publication.
- Public availability, pricing and accessibility claims must have dated, attributable evidence.
- No live provider data, credentials, passport data or payment data belong in test fixtures or Git.
- Do not run migrations or enable real data as part of documentation-only work.

## 4. Immediate engineering decisions

1. Keep `apps/sense-experience` as the tourism web/API boundary; do not create a duplicate tourism backend in `apps/web` or `apps/sense-go`.
2. Keep `apps/sense-go` as a separate client that consumes documented APIs; do not give it direct database access.
3. Keep `SENSE Commerce` separate from travel service requests, quotes and reservations.
4. Before multi-organization access, design and test organization scoping server-side. UI filtering is not tenant isolation.
5. Do not introduce an organization/tenant schema migration until the existing identity model, migration history, deployment environment, backup/rollback and cross-tenant threat model are reviewed.
6. Implement the smallest internal-only workflow first: enquiry → supplier contact → quote → customer acceptance → supplier confirmation → fulfilment/cancellation, with actor/time/reason audit events.
7. Keep partner onboarding and partner commercial agreements separate: an approved provider profile does not automatically establish a referral, reseller, subcontracting or co-delivery agreement.

## 5. Ordered implementation backlog

### P0 — Current-state inventory and domain contracts
- Inventory all current Drizzle tables, migrations, procedures, tests and identity assumptions.
- Define organization, membership, business unit, role and licence records as a domain contract only.
- Map existing provider-interest records to a future organization/provider model without destructive migration.
- Define explicit separation between SENSE internal operations and independent partner tenants.

**Acceptance:** architecture decision record, entity relationship diagram, permission matrix, migration impact report and threat model reviewed.

### P1 — Internal SENSE office workflow
- Internal customer/enquiry record with minimal personal data.
- Quote versions, supplier responses, expiry and acceptance.
- Reservation/request state transitions with explicit confirmation evidence.
- Staff assignment, task queue and append-only operational audit.
- No public customer account or external tenant access in this slice.

**Acceptance:** unit/integration tests for allowed and forbidden transitions, duplicate submissions, stale updates, role checks and data minimization.

### P2 — SENSE tourism-company operations
- Tour product/departure, capacity, itinerary version and supplier assignments.
- Cost estimate and quote snapshot with source and validity.
- Traveller/manifest access restricted to assigned operational roles.
- Fulfilment, incident, cancellation and reconciliation records.

**Acceptance:** synthetic pilot scenario passes end-to-end without claiming live availability, payment or licence.

### P3 — Partner network
- Partner application and verification status.
- Agreement records with relationship type, scope, parties and effective dates.
- Limited request handoff and partner response.
- Referral attribution and commission calculations only when contract terms exist.
- Tenant isolation tests before any external partner account is enabled.

**Acceptance:** two test organizations cannot read or mutate each other's private records; handoff shares only explicitly approved fields.

### P4 — External SaaS and provider adapters
- Product onboarding, plans, support and version policy.
- Provider-neutral adapter contract and mocks.
- Live integration only after signed provider terms, authorized credentials, reconciliation and operational support are ready.

**Acceptance:** no secrets in repository/client, contract tests pass, failure/retry/idempotency and audit are demonstrated.

## 6. Release and compliance gates

The written Palestinian authority guidance distinguishing travel-office requirements from tourism-company requirements is still pending. Until it is reviewed:
- keep legal entity and licence category configurable;
- do not assert that one entity can perform all activities;
- do not enable regulated sales or services;
- do not present SENSE Skills assessment or IATA/GDS training as a licence;
- route activities requiring another licensed operator through a verified partner and written agreement.

## 7. Review note

This document is a repository evidence snapshot, not a statement that all described products are deployed or commercially available. Re-run the inspection before implementation because the default branch and open PRs may change.
