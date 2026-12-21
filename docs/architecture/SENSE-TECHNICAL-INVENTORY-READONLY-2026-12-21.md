# SENSE Technical Inventory — Read-only Baseline 2026-12-21

**Scope:** Initial GitHub-side inventory for TOUR-001.  
**Repository reviewed:** `Solvanix/urban-sense-core` (default branch `main`) plus repository metadata for the installed Solvanix repositories.  
**Method:** Read-only inspection of repository metadata, README files, package manifests and engineering handoff documents. No code, deployment, database, account, or production settings were changed.  
**Important:** README and engineering documents are repository-authored declarations. They are not independent proof that a deployed service is reachable or that every described feature passes current tests.

## 1. Repository portfolio snapshot

The connected GitHub installation returned 15 Solvanix repositories. The inventory below reflects the metadata returned at review time; it is not a full code audit of all 15.

| Repository | Default branch | Visibility | Initial classification / note |
|---|---|---|---|
| `urban-sense-core` | `main` | Public | Central multi-application repository; includes SENSE Experience, SENSE Go, Urban-Sense civic app, Pizza Hot sample and documentation. |
| `sense-experience-platform` | `main` | Public | Product foundation and destination data-model specification; README explicitly says bookings, payments, live routing and municipal integrations are not claimed operational. |
| `sense-hub` | `main` | Public | Present in repository portfolio; purpose not verified in this pass. |
| `STEAM_Forge` | `main` | Private | Present; purpose and active status not verified in this pass. |
| `urban_symbolic_city` | `main` | Public | Present; purpose and active status not verified in this pass. |
| `sense-ecommerce-migration` | `main` | Private | Present; commerce migration repository; current implementation state not verified. |
| `pizza_hot` | `main` | Public | Separate Pizza Hot repository; current relationship to the Pizza Hot app inside core not verified. |
| `switchers-urban-sense` | `main` | Private | Present; purpose and active status not verified. |
| `Shared_Resources` | `main` | Private | Shared resources repository; contents not audited in this pass. |
| `Switchers_Hub` | `main` | Private | Present; purpose and active status not verified. |
| `digital-media-capstone-review-2026` | `master` | Private | Present; project/review repository; current operational relevance not verified. |
| `System_Gate` | `main` | Private | Present; purpose and active status not verified. |
| `Data_Core` | `main` | Public | Large data repository; contents, data sensitivity and access model not audited in this pass. |
| `Product_Store` | `clean-start` | Private | Store repository; README was not found at the tested root path; stack and current store target remain unverified. |
| `Switchers_Lab` | `main` | Private | Present; purpose and active status not verified. |

**Visibility note:** 6 repositories were returned as public and 9 as private. This report does not change visibility. Public/private status should be reviewed against secrets, personal data, commercial IP, GitHub Pages, integrations, forks and dependencies before any change.

## 2. Confirmed repository structure from `urban-sense-core/main`

The root README declares the repository a central governance/code repository hosting independent applications, not one application with shared identity or data.

- `apps/sense-experience/` — Arabic tourism discovery, itinerary and provider/review workflow.
- `apps/sense-go/` — Expo mobile companion.
- `apps/web/` — Urban-Sense civic reporting application.
- `apps/pizza-hot/` — Pizza Hot commerce demonstration/sample.
- `tourism/` — legacy/experimental GitHub Pages tourism version, retained as a visual reference.
- `docs/` — product boundaries, engineering handoff, strategy, data readiness and other governance documents.

The README explicitly states that the civic reporting app and tourism app do not share reports, attachments, users, roles or databases. This separation is a required architecture invariant.

## 3. SENSE Experience application — inspected declarations

Source files reviewed:
- `apps/sense-experience/README.md`
- `apps/sense-experience/package.json`
- `docs/sense-experience/PRODUCT-BOUNDARIES.md`
- `docs/sense-experience/REAL-DATA-READINESS.md`
- `docs/sense-experience/ENGINEERING-HANDOFF.md`

### Stack declared by package manifest
- React 19, Vite 7, TypeScript 5.9.
- Express 5 and tRPC 11.
- Drizzle ORM / Drizzle Kit and MySQL2.
- Zod, JOSE and Vitest.
- pnpm 10.4.1.

### Feature-state declarations in the engineering handoff
- Experience card/studio and visitor preview: described as built and locally tested.
- Personal access plan and accessibility preferences: described as built and locally tested; this is not a field accessibility certification.
- Provider interest/review flow: built, awaiting operational activation.
- Reviewer identity and roles: built, awaiting independent OIDC/identity activation.
- Claims/evidence registry and reviewer UI: built, awaiting activation.
- Claims registry migration: generated, not applied.
- Limited PWA shell: built; must not cache API, provider data or evidence.
- Visit-status contract: locally tested; does not imply live availability, traffic or verified access.
- Separate production URL: README says not yet available.
- Real provider data intake: explicitly blocked pending independent runtime, active reviewer identity, retention/privacy controls and written readiness approval.
- Live public directory, real bookings, live prices, ratings and availability: not established.

### Runtime safeguards
The readiness document says:
- A dedicated `SENSE_EXPERIENCE_DATABASE_URL` is required.
- `SENSE_EXPERIENCE_ACCEPT_REAL_DATA=true` is a deliberate gate, not sufficient to activate reviewer permissions.
- The database must be separate from Urban-Sense.
- A real independent OAuth/OIDC identity provider and active reviewer/administrator role are required.
- The current reviewer context fails closed by default and ignores client-supplied role headers.

These are documented safeguards; this review did not inspect or change live environment variables, secrets, databases or identity-provider configuration.

## 4. SENSE Go mobile companion

Reviewed `apps/sense-go/README.md` and `apps/sense-go/package.json`.

Declared stack:
- Expo SDK 54, React Native 0.81.5, React 19.1.
- AsyncStorage for local saved day plans.
- RTL discovery, category filters, place stories and provider handoff.

README declares a GitHub Actions workflow that builds an Android debug APK on changes to this app, pull requests targeting main, or manual workflow dispatch. This pass did not inspect or run the workflow, download an artifact, install the APK, or test a physical device. A debug APK is not a signed store release.

The app README explicitly says live booking and payment are not included.

## 5. Separate SENSE Experience Platform repository

The `sense-experience-platform` README describes destination knowledge, discovery/planning, storytelling, local economy and operations/insight. It labels Al-Eizariya as the initial pilot and prescribes provenance, media-rights and field-verification controls.

It explicitly states that the repository is a product foundation/data-model specification and does not claim operational booking, payments, live routing or municipal integrations.

**Architecture question:** determine whether this repository is a historical concept/specification, a source of content/schema, or an active codebase. Do not duplicate or merge it with `urban-sense-core/apps/sense-experience` until a file-level comparison and owner decision are complete.

## 6. Commerce repositories — unresolved

Repositories identified:
- `Product_Store` (private, default branch `clean-start`)
- `sense-ecommerce-migration` (private)
- `pizza_hot` (public)
- `urban-sense-core/apps/pizza-hot` (inside central repository)

This pass did not establish the actual WordPress/storefront site, active commerce stack, live catalog, database, checkout, payment provider, production URL or deployment path. Root README lookup did not return a README for Product_Store or sense-ecommerce-migration. Do not create or publish a product until the target store/account and ownership are confirmed.

## 7. Not yet verified — explicit gaps for TOUR-001

| Area | Current evidence | Remaining verification |
|---|---|---|
| Production hosting | Repository docs mention no independent production URL for SENSE Experience. | Confirm DigitalOcean/other host, project, app, region, domain, DNS, TLS, process manager and deployment target via read-only account inspection. |
| CI/CD | SENSE Go workflow is described in README. | Inspect workflow YAMLs, triggers, secrets references, artifact retention and latest run status. |
| Database | MySQL2/Drizzle and independent DB variable are declared. | Confirm whether a dedicated database exists, migration state, backup/restore, access policy and retention. Never expose credentials. |
| Identity | OIDC/reviewer contracts described. | Confirm provider, callback configuration, session validation and active roles without changing settings. |
| Domain/DNS | No independent SENSE Experience production URL declared. | Verify domain ownership, DNS records and certificate state. |
| Analytics | Tourism requirements define future event measurement. | Identify existing analytics, consent, event taxonomy, data retention and baseline; do not infer visits/conversions. |
| Commerce | Multiple candidate repositories. | Determine authoritative store repository, platform/site/account, schema, catalog and live integration state. |
| Urban-Sense separation | Product-boundary docs prohibit shared identities/data. | Verify actual configuration and tests enforce separation; documentation alone is insufficient. |
| Security and privacy | Readiness gates and repo exposure review exist. | Inspect secret scanning, dependency alerts, permissions, public assets, data classification and backup security. |
| Accessibility and responsive QA | Product docs specify requirements and some local preference components. | Execute viewport, keyboard, screen-reader, captions, contrast and assistive-technology checks on actual build. |

## 8. Recommended next actions

1. Inspect repository trees and workflow files for the central repo and commerce candidates.
2. Read the full SENSE Experience engineering handoff and linked test/verification reports.
3. Inspect the app test suite and run CI checks in a safe local/CI environment before modifying code.
4. Verify the deployment and identity/database setup read-only through connected hosting/account tools.
5. Compare `sense-experience-platform` against `apps/sense-experience` and record canonical ownership of product code, data model and content.
6. Identify the authoritative commerce repo/site and distinguish a demo from a production system.
7. Update TOUR-001 with evidence and remaining blockers. Do not claim completion until the infrastructure and runtime checks are independently verified.

## 9. Change log

- 2026-12-21 — Initial GitHub-side read-only baseline recorded. No repository settings, source files, deployment, database, secrets or user data were changed.


## 10. CI and runtime configuration follow-up — 2026-12-21

A second read-only pass inspected the workflow definitions and the latest Actions runs visible for the repository.

### Workflows found on `main`

| Workflow | Trigger / scope | What it actually checks or does |
|---|---|---|
| `.github/workflows/baseline.yml` | Push and PR to `main` | `git diff --check`, blocks committed `.env`, `.env.local`, `.env.production`, and checks baseline documentation files. |
| `.github/workflows/web-quality.yml` | Changes under `apps/web/**` | Installs locked dependencies, TypeScript check, tests and build for the Urban-Sense web app. |
| `.github/workflows/vertical-slice.yml` | Analytics/visualization paths | Runs deterministic Python analytics, unit tests, JSON validation and JavaScript syntax check. |
| `.github/workflows/national-contract.yml` | National destination contract paths or manual dispatch | Validates JSON, destination contract and browser script syntax. |
| `.github/workflows/sense-go-android.yml` | SENSE Go changes, PR to main or manual dispatch | Builds an installable Android **debug** APK and uploads an artifact with 14-day retention. This is not a signed production release. |
| `.github/workflows/publish-index-pages.yml` | Selected public-index/visualization/tourism/Pizza Hot paths or manual dispatch | Builds and deploys the public GitHub Pages artifact. This is a live publishing workflow and must be treated as a release surface. |

### SENSE Experience CI on the feature branch

The feature branch contains `.github/workflows/sense-experience-ci.yml`. Its job installs dependencies with `pnpm install --frozen-lockfile`, then runs `pnpm check`, `pnpm test` and `pnpm build` in `apps/sense-experience`. The latest run returned for inventory commit `df4ccba7ececccd75bf68a07ac801ae66e92a5f1` was completed with conclusion **success**.

This is CI evidence for that commit/PR run only. It does not prove production deployment, real database readiness, identity configuration, or device-level accessibility.

### Baseline CI failure — root cause verified from job logs

The latest `Repository Baseline` run for the same PR/commit completed with conclusion **failure**. The job stopped at `git diff --check` before the committed-environment-file and baseline-artifact checks ran. The logs identify trailing whitespace in Markdown files changed by the PR, including the technical inventory and several commerce/tourism audit documents. This is a documentation formatting failure, not evidence of an application runtime failure. The workflow's later checks were skipped, so they remain unverified by that run.

No workflow was re-run and no files were changed during this follow-up. The appropriate remediation is to normalize trailing whitespace in the affected changed Markdown files (preserving intended paragraph/list structure), then rerun the baseline gate and confirm all steps execute. Do not weaken or bypass the check merely to obtain a green result.

### App packaging and database configuration inspected

- `apps/sense-experience/package.json` declares scripts: `check` = TypeScript no-emit; `test` = Vitest run; `build` = TypeScript check followed by Vite build; `db:generate` and `db:migrate` = Drizzle Kit operations.
- `apps/sense-experience/Dockerfile` builds the frontend bundle in a Node 22 image and starts the API process with `pnpm start`.
- `apps/sense-experience/compose.yaml` defines a MySQL 8.4 service with a persistent Docker volume, a one-shot schema migration service, and the application service. It passes the dedicated SENSE Experience database URL and real-data/OIDC environment variables.
- `server/db.ts` reads only `SENSE_EXPERIENCE_DATABASE_URL` and throws if it is absent; it does not fall back to Urban-Sense database configuration.
- `server/runtimeReadiness.ts` keeps provider-data acceptance closed unless an independent database URL, explicit approval, configured reviewer OIDC and an active reviewer are all present.

These are code/configuration findings. They do not prove that Docker Compose has been deployed, that a MySQL volume/database exists on a host, that migrations have run, or that OIDC secrets and reviewers are configured.

### Hosting connector / account verification status

No dedicated DigitalOcean connector action was available in the connected tool inventory during this pass. TinyFish browser automation is available, but the inspected browser profile has only a Google sign-in recorded; no DigitalOcean sign-in is confirmed. Therefore no DigitalOcean account was opened or queried, and no hosting resources, domains, databases or settings were inspected or changed. Hosting verification remains open and requires an authorized DigitalOcean browser session or another supported read-only integration.

### Updated status

- Workflow definitions: inspected for the six workflows listed above, plus the feature-branch SENSE Experience CI.
- Latest SENSE Experience CI: success for the referenced PR run.
- Latest Repository Baseline: failure due to Markdown trailing whitespace; later steps skipped.
- Docker/MySQL/OIDC design: inspected in repository source; live runtime remains unverified.
- DigitalOcean/production hosting: not verified.
- TOUR-001: still **in progress**, not complete.
