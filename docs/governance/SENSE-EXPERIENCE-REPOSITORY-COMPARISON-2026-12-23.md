# SENSE Experience Repository Comparison — 2026-12-23

> Evidence-based comparison of the current Git trees and selected source files. This is not a merge approval, a deployment verification, or a complete security review.

## Repositories compared

- `Solvanix/urban-sense-core` — branch `main`
- `Solvanix/urban_symbolic_city` — branch `main`
- `Solvanix/sense-hub` — branch `main`
- `Solvanix/sense-experience-platform` — branch `main`
- `Solvanix/sense-ecommerce-migration` — branch `main`

## High-confidence findings

### 1. The canonical SENSE Experience implementation currently lives inside urban-sense-core

The tree contains `apps/sense-experience/` with:
- React/Vite application and Express/tRPC server.
- MySQL/Drizzle schema and four numbered migration files.
- Provider-interest and claim/evidence/reviewer workflows.
- Accessibility styles/preferences and inclusive-tourism styles.
- Tests covering accessibility preferences, provider onboarding, claim registry, reviewer identity/authentication, routing, readiness, seminar booking and visit status.
- Deployment documentation and a live-verification evidence folder.

Its application README explicitly states that:
- API, schema and migrations exist in code.
- Claim/evidence review exists in code and tests, but migrations are generated and not applied; real data is not accepted yet.
- There is no independent production URL.
- Real provider data is not permitted until independent service operation, active reviewer identity, retention controls and written consent/readiness are in place.
- There is no live booking, price or availability.
This is the clearest and most specific status statement found in the comparison.

### 2. urban_symbolic_city is a substantial earlier/parallel application, not merely a landing page

Its `apps/sense-platform/` contains a large React/Vite + Express/tRPC + Drizzle application with:
- authentication and role model;
- citizen reports and report events;
- provider, store and commerce routes;
- checkout handoff records;
- accessibility toolbar and inclusive-tourism documentation;
- eight numbered Drizzle SQL migration files in the current tree.

Its schema and application domain are broader and materially different from the current `apps/sense-experience/` service. It should be treated as a separate historical/parallel implementation until a migration map is proven.

### 3. sense-hub is strongly related to the urban_symbolic_city application scaffold, but its schema has diverged

The inspected `package.json` files in `urban_symbolic_city/apps/sense-platform` and `sense-hub` have the same project-script pattern and a closely matching dependency set, including React 19, Vite 7, Express 4, tRPC 11, Drizzle 0.44, MySQL2, Vitest and the same package-manager declaration. Both use the same `client/server/shared` layout and contain `server/routers/commerce.ts`, `shared/commerce/types.ts`, and similar auth hooks/tests.

However, the inspected schema files have different domain models:
- urban_symbolic_city has users, citizen roles, reports, notifications, providers and checkout handoffs.
- sense-hub has users and provider drafts with explicit processing/public-listing consent fields, plus tourism research and provider-data contract documents.

This is strong evidence of a shared starter/scaffold or copied lineage, not proof that the repositories are identical or that one is the canonical successor. Their commit histories, routes, migration semantics and deployed environments must be compared before any consolidation.

### 4. sense-experience-platform is currently documentation-only in the inspected tree

Its recursive tree contains one file: `README.md`. That README is unusually useful as a product contract: Al-Eizariya is the initial destination model, the nationwide rollout is not claimed, destination facts require provenance and verification status, media rights must be tracked, and bookings/payments/live routing/municipal integrations are not claimed to be operational.

It is not a separate code implementation in its current tree.

### 5. sense-ecommerce-migration is a separate .NET preservation snapshot

Its tree contains a large .NET solution with authentication, OTP, order creation and many EF migrations. Its own migration README says it is a continuity snapshot, excludes deployment credentials/configuration, and must remain separate from `urban-sense-core` unless an explicit integration decision is made. SENSE product data and Pizza Hot data must not be mixed by assumption.

## Recommended repository/product boundaries

| Capability | Recommended source of truth for next review | Boundary |
|---|---|---|
| SENSE Experience provider onboarding, claims, evidence, human review | `urban-sense-core/apps/sense-experience` | Separate identity, database, audit trail and provider data from civic Urban-Sense. Not production-ready per its own README. |
| Civic reporting, municipal operations, legacy commerce/provider model | `urban_symbolic_city/apps/sense-platform` pending code/history review | Do not import its citizen roles, reports or municipal records into SENSE Experience. |
| Tourism research, provider draft consent, early hub flows | `sense-hub` pending lineage and overlap review | Reuse research and requirements only after source/provenance and consent review; do not fork a third competing platform. |
| Destination product contract and editorial rules | `sense-experience-platform` README, with status reconciled against core docs | Documentation source only at present; synchronize only after ownership decision. |
| Legacy .NET commerce continuity | `sense-ecommerce-migration` | Keep isolated; review auth, uploads, orders, payment integration and migration safety before any reuse. |

## Important release gates

Before live provider onboarding:
1. Deploy a separately controlled environment and verify the actual URL.
2. Apply and test migrations against a disposable database; never infer that generated SQL is applied.
3. Establish reviewer identity, role assignment, revocation and audit controls.
4. Complete consent text/version/purpose, retention, export and deletion rules.
5. Validate server authorization for every read/write route.
6. Test Arabic RTL and English LTR, keyboard-only operation, screen readers, touch targets, contrast, zoom/reflow and mobile layouts.
7. Verify end-to-end data handling with synthetic accounts only.
8. Obtain explicit partner consent before collecting real provider records.

Before repository consolidation:
1. Compare full commit ancestry, branch divergence, tags and PR history.
2. Diff route registries, schema tables, migrations, tests and deployment manifests.
3. Identify production domains, databases and external integrations.
4. Create a reversible migration plan with data ownership, backup/restore and rollback.
5. Preserve provenance and license notices for all reused code/assets.

## What was not verified

- No production deployment or live URL was tested.
- No database migration was applied.
- No real provider/citizen/order data was read.
- No payment provider was contacted.
- No cross-repository merge or code copy was performed.
- No claim is made that tests pass on the current branches; source test files and package scripts were inspected, not executed in this environment.
- The tree comparison does not prove common Git ancestry; commit history comparison is still required.
