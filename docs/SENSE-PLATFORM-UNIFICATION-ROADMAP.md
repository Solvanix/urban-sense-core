# SENSE Platform Unification Roadmap

**Status:** Working architecture proposal  
**Target repository:** `Solvanix/urban-sense-core`  
**Scope:** Consolidation planning for the SENSE applications currently found in `urban-sense-core`, `sense-hub`, and `urban_symbolic_city/apps/sense-platform`.

> This document records a staged engineering plan. It does not claim that the source applications are production-ready, that external integrations are live, or that any source repository has been migrated.

## 1. Goals

- Establish `urban-sense-core` as the proposed canonical repository for shared SENSE platform capabilities.
- Preserve distinct product boundaries: tourism experiences, municipal operations, provider services, commerce, and shared platform services.
- Reuse proven code and contracts without copying whole applications or creating parallel sources of truth.
- Keep source repositories intact until migration and acceptance checks are complete.
- Require evidence from tests and integration environments before describing a capability as operational.

## 2. Repository findings (reviewed source files)

| Source | Observed strengths | Current role in this plan |
|---|---|---|
| `urban-sense-core/apps/sense-experience` | Tourism/provider evidence workflow, review states, reviewer roles, real-data readiness boundaries | Canonical tourism-domain foundation |
| `urban_symbolic_city/apps/sense-platform` | Municipal reports and operations, provider workflows, internal catalog/cart/order MVP, accessibility foundations, AI-assisted municipal workflow | Reference implementation for selected municipal and commerce capabilities |
| `sense-hub` | Provider draft/publication concepts, shared types and contracts, commerce integration work | Reference source for reusable provider and publication contracts |

The two standalone platform applications share some files and technical foundations, but have diverged in routers and product scope. Treat them as related implementations, not as two independent products to maintain indefinitely.

## 3. Product boundaries

### SENSE Core
Shared identity, authorization primitives, audit conventions, integration contracts, configuration, and common design/system packages. Domain-specific business rules should remain in their owning modules.

### SENSE Experience
Destination and experience records, provider claims, supporting evidence, human review, publication eligibility, visitor-facing discovery, and tourism-specific planning. Real-world bookings, availability, live pricing, payments, and partner fulfilment must remain explicitly unavailable until connected and verified.

### SENSE Municipal Operations
Citizen reports, assignment, field operations, status transitions, notifications, operational dashboards, and municipal audit history. This domain must not be coupled to tourism-provider verification or commerce order state.

### SENSE Commerce
A single internal source of truth for catalog, product/service publication, price, stock policy, cart, order lifecycle, and audit history. Payment credentials and card data remain with a payment provider. Shipping/fulfilment remains with a logistics partner. External store synchronization is opt-in and must have an explicit field-ownership and conflict policy.

### SENSE AI
Separate agents by task and permissions: visitor/tourism planning, provider assistance, and municipal staff assistance. Every agent must use scoped server-side tools, enforce the caller's permissions, and record consequential actions. AI output is advisory unless a human-authorized workflow explicitly commits a change.

## 4. Non-negotiable engineering rules

1. Do not merge database schemas or migration histories by copying files.
2. Do not treat a UI, TODO, documentation claim, or passing unit test as proof of a live third-party integration.
3. Do not store payment card data, CVV, partner passwords, or API secrets in application tables or Git.
4. Verify webhook signatures, enforce idempotency, and record minimal event metadata before changing payment/order state.
5. Enforce authorization in server procedures and data access; a role manifest is documentation, not an access-control mechanism.
6. Keep consent purpose, notice/version, timestamp, actor, and revocation/withdrawal semantics explicit before collecting real field data.
7. Preserve existing IDs and audit history during any data migration.
8. Do not delete or archive source repositories until the migrated capability passes acceptance and a rollback window has elapsed.

## 5. Migration sequence

### Phase 0 — Baseline and inventory
- Freeze the current default-branch SHAs for all three source repositories.
- Inventory routers, schemas, migrations, tests, workflows, deployment settings, and external integrations.
- Identify sensitive or accidentally public repository content and remediate through a separate security task.
- Record which capabilities are code-backed, documentation-only, prototype, or externally blocked.

**Exit criteria:** reviewed inventory, dependency map, and no unresolved ambiguity about the source branch/revision for each candidate component.

### Phase 1 — Shared contracts and security baseline
- Compare shared types and provider/publication contracts.
- Define canonical IDs, timestamps, ownership rules, status enums, and audit event shape.
- Define authorization tests for tenant/provider ownership and municipal role boundaries.
- Establish CI checks for typecheck, tests, lint, and build using the repository's actual package scripts.

**Exit criteria:** versioned contracts and passing automated checks; no database migration merged in this phase unless independently required.

### Phase 2 — Domain model and migration design
- Produce an entity mapping for tourism, provider, municipal, commerce, user/role, and audit data.
- Compare Drizzle schemas and generated migration snapshots.
- Design a forward-only migration plan with explicit source-to-target mapping, backfill, validation, and rollback/restore strategy.
- Resolve migration naming and ordering conflicts in the open PR stack before any merge.

**Exit criteria:** reviewed schema diff, migration plan, and test fixtures proving preservation of representative records and relationships.

### Phase 3 — Incremental capability migration
Recommended order:
1. Shared types and non-sensitive utilities.
2. Provider draft/publication contracts and review workflow.
3. Tourism experience records and evidence workflow.
4. Municipal reports and operations as a separate bounded domain.
5. Commerce catalog/cart/order lifecycle.
6. AI agents and external connectors after permission and audit tests.

Each capability moves through a feature branch and pull request. Do not replace a working source until the target implementation passes parity tests.

### Phase 4 — Integration and release readiness
- Validate payment and logistics in partner sandbox environments.
- Verify webhook signatures, idempotency, retries, replay handling, and reconciliation.
- Test accessibility with keyboard and assistive technology, not only visual settings.
- Verify backup/restore, environment configuration, observability, and operational runbooks.
- Run end-to-end tests against a staging deployment.

**Exit criteria:** signed-off acceptance checklist, operational owner, rollback procedure, and evidence links.

### Phase 5 — Source retirement
Only after successful migration, production observation, and backup verification:
- Mark superseded modules as archived/deprecated with a clear successor link.
- Preserve source history and release tags.
- Archive a repository only with an explicit owner decision and after all consumers are moved.

## 6. Known blockers and review items

- The standalone platform and Hub have separate MySQL/Drizzle migration journals. Their migration histories must not be concatenated.
- The core Experience app has its own migration history. It is a separate bounded context, not a drop-in replacement for the platform schema.
- The platform MVP documentation describes an internal catalog/cart and `pending_payment` order creation, while actual payment and shipping are partner-dependent and not to be represented as live.
- Hub documentation and the platform integration plan express different commerce integration directions. The internal SENSE Commerce source-of-truth decision should govern the target architecture; any external store is a connector, subject to a written ownership contract.
- The platform RBAC manifest is a reference document. Runtime authorization must be verified procedure by procedure.
- Consent and real-data readiness must be verified before any field pilot data is collected.
- Open pull requests in `urban-sense-core` contain migration/workflow dependencies. In particular, the duplicate migration sequence previously identified between the Experience CI and Rural Passport work must be reconciled before merging.

## 7. First implementation backlog

| Priority | Work item | Deliverable | Acceptance evidence |
|---|---|---|---|
| P0 | Freeze source revisions and inventory | Baseline manifest | Repository/branch/SHA list |
| P0 | Reconcile open PR and migration stack | PR dependency plan | Unique ordered migration tags and clean CI |
| P0 | Verify runtime authorization | Access-control matrix and tests | Negative tests for cross-user/provider/role access |
| P1 | Canonical provider and publication contracts | Versioned shared contracts | Contract tests across source and target |
| P1 | Tourism schema mapping | Entity map and migration design | Fixture migration and integrity checks |
| P1 | Municipal domain boundary | Separate module contract | No cross-domain data leakage |
| P1 | Commerce connector contract | Field ownership and event contract | Sandbox/idempotency tests |
| P2 | AI agent permission boundaries | Tool permission matrix | Adversarial and audit tests |
| P2 | Release readiness | Staging acceptance report | E2E, accessibility, backup/restore evidence |

## 8. Definition of done

A capability is complete only when all applicable items are true:

- [ ] Its owner, users, and domain boundary are defined.
- [ ] Its source of truth and data ownership are documented.
- [ ] Server-side authorization is enforced and negative-tested.
- [ ] Typecheck, tests, lint, and production build pass.
- [ ] Database changes are forward-only, ordered, and tested against representative data.
- [ ] Loading, empty, error, and permission-denied states are handled.
- [ ] External integrations are verified in sandbox or production with evidence; otherwise they are explicitly marked blocked/not connected.
- [ ] Audit, privacy, consent, and retention requirements are addressed.
- [ ] Deployment, monitoring, backup, restore, and rollback procedures exist.
- [ ] Product claims and UI labels match the actual verified capability.

## 9. Operating rule for this roadmap

Work in small, reviewable pull requests. After each change: inspect the diff, run the available checks, record results, and update this roadmap. Do not merge to the default branch or deploy merely because a PR was created. Keep this document as a living engineering record, not as a substitute for implementation evidence.
