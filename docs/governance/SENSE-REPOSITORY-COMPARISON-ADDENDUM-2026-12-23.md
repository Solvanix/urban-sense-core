# SENSE Repository Comparison Addendum — 2026-12-23

This addendum extends the first-pass inventory in PR #90. It corrects the repository count and records a code-level comparison of the most important overlapping application repositories.

## Count correction

The first-pass document said 13 repositories. The verified Solvanix organization listing in this audit contains **15 repositories**. The initial table omitted `pizza_hot` and `digital-media-capstone-review-2026` from its register; both must be included in the master inventory. This addendum does not claim to inventory all repositories across the user's personal GitHub account or other organizations.

## Recursive tree inspection

Git tree API inspection was completed for five repositories (not truncated):

| Repository | Default-branch tree entries | Finding |
|---|---:|---|
| `urban-sense-core` | 1,042 | Multiple apps including `apps/web`, `apps/sense-experience`, `apps/sense-go`, `apps/sense-story-01`, student media and evidence API. |
| `urban_symbolic_city` | 304 | Contains a full `apps/sense-platform` implementation and its own Drizzle schema/migrations, in addition to the public city site. |
| `sense-hub` | 203 | Another full Vite/Express/Drizzle application with client/server/shared and scripts. |
| `sense-experience-platform` | 1 | README-only product specification; no implementation files in the default-branch tree. |
| `sense-ecommerce-migration` | 3,877 | Large .NET solution with extensive historical EF migrations; treat as a migration archive until verified otherwise. |

## Strong overlap signal: sense-hub and urban_symbolic_city

The three package manifests at:
- `urban-sense-core/apps/web/package.json`
- `urban_symbolic_city/apps/sense-platform/package.json`
- `sense-hub/package.json`

have near-identical dependency sets and the same principal Vite + Express + TypeScript + Drizzle build/check/test/start scripts. They are not byte-identical: the core web package has extra runtime/configuration scripts, while the other two include a Shopify probe script. Their package versions and lockfile contexts also differ. This is strong evidence of a shared application lineage or copied/forked implementation, but not proof that they are interchangeable or that one is the canonical production system.

The `sense-hub/drizzle/schema.ts` and `urban-sense-core/apps/web/drizzle/schema.ts` both define a `users` table using Manus OAuth's `openId`, and both include the same basic auth-table shape. The core web schema has evolved municipal roles and many domain tables; sense-hub's inspected schema is substantially smaller and includes provider draft data. Do not merge schemas mechanically.

## Important domain split inside urban-sense-core

The tree shows distinct applications and migration roots:
- `apps/web`: broader civic/urban system with municipal users, memberships, reports and provider commerce entities.
- `apps/sense-experience`: tourism provider-interest, provider-claim, evidence and reviewer workflows; its own Drizzle migrations.
- `apps/sense-go`: separate mobile app package.
- `apps/sense-story-01`: separate story/experience app.

This is a useful separation signal, but the runtime, APIs, deployment, shared auth and data ownership still need inspection.

## SENSE Experience product specification

The README in `sense-experience-platform` explicitly describes a product foundation/specification and states that booking, payments, live routing and municipal integrations are not claimed to be operational. It also contains useful editorial safeguards:
- keep local naming variants and distinguish physically separate churches/sites;
- record coordinate accuracy and verification date;
- distinguish verified facts, oral accounts, editorial interpretation and hypotheses;
- track media rights and source provenance;
- do not publish unverified opening hours, access or routes;
- connect providers only with consent and accurate listings.

This README should be treated as a valuable product specification, not an implemented platform.

## Migration risk

The .NET repository contains a very large sequence of Entity Framework migrations, including commerce, appointments, invoices, payments, chat, maintenance and support features. It is not safe to migrate this schema into the current Drizzle applications based only on naming similarity. A separate entity mapping, migration-history review, test database restore and data-protection assessment are required.

## Updated classification

- Candidate canonical engineering repository: `urban-sense-core`, pending runtime/deployment and history verification.
- Earlier complete app implementation / public site: `urban_symbolic_city`; likely related lineage to the current web app.
- Parallel app lineage: `sense-hub`; hold consolidation decision.
- Specification only: `sense-experience-platform`.
- Historical .NET commerce migration: `sense-ecommerce-migration`.

## Next verification actions

1. Compare git histories and exact source-file similarity across the three React/Express apps.
2. Inspect server routes, auth/session logic, tenant/municipality boundaries, provider workflows and payment integrations.
3. Compare schema/migration histories; identify divergent migration numbers and data-loss risks.
4. Inspect CI workflows and deployment targets; establish which app is actually reachable and maintained.
5. Correct the master register to 15 Solvanix repositories, then separately enumerate personal-account and other-organization repositories.
6. Review mobile, media, AI, analytics, and STEAM repositories before defining the full SENSE product portfolio.

## Safety and non-actions

No repositories, branches, schemas, deployments or production data were modified by this addendum. No consolidation or archive decision is approved.
