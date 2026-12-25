# SENSE GitHub Repository Inventory — Initial Snapshot

**Snapshot date:** 2026-12-24  
**Authenticated GitHub account:** `Solvanix`  
**Scope:** Repositories returned by the connected account's repository listing. The account's organization-membership query returned no organizations. This is not proof that no other account, team, or external repositories exist.

## 1. Inventory summary

The connected account returned 15 owned repositories. Visibility and repository size below are GitHub metadata at the time of inspection; size is GitHub's repository-size field, not a reliable measure of usable source-code volume.

| Repository | Visibility | Default branch | GitHub size | Initial observation |
|---|---|---:|---:|---|
| `urban-sense-core` | Public | main | 105201 | Broad multi-app ecosystem candidate; root contains apps, data, schemas, docs, tourism, analytics, assets, media and projects. |
| `sense-hub` | Private | main | 389 | Existing application-shaped codebase; client/server/shared, Drizzle config and migrations, package manifest, Vite/Vitest. Needs code and schema audit. |
| `sense-experience-platform` | Private | main | 3 | Very small repository with README only at root; cannot assume it is a developed platform. |
| `urban_symbolic_city` | Public | main | 1316 | Separate urban/symbolic-city project; inspect source, purpose and dependencies before classifying. |
| `Data_Core` | Public | main | 348592 | Large data-oriented repository with project folders and an executive interface; high-priority provenance and data-governance review. |
| `Product_Store` | Private | clean-start | 30208 | Legacy/working storefront assets and scripts; inspect functionality, integrations, secrets and rights. |
| `sense-ecommerce-migration` | Private | main | 28872 | Layered .NET solution with Application, Domain, Infrastructure and docs; high-priority commerce candidate. |
| `Shared_Resources` | Private | main | 12351 | Shared project resources and scripts; contains Windows Zone.Identifier artifacts at root. |
| `System_Gate` | Private | main | 1044 | Small repository with GitHub configuration and an index page; purpose needs verification. |
| `Switchers_Hub` | Private | main | 9250 | Hub/index pages and repository maintenance scripts; inspect whether it is an operational tool or a historical hub. |
| `Switchers_Lab` | Private | main | 44 | STEAM/switchers lab assets, gitmodules and index pages. |
| `STEAM_Forge` | Private | main | 19190 | STEAM projects and gitmodules; likely distinct project assets, not automatically part of SENSE product runtime. |
| `pizza_hot` | Public | main | 138059 | Large commerce/restaurant prototype with account, rewards, search, store and mobile assets; independent product lineage must be preserved. |
| `switchers-urban-sense` | Private | main | 2229 | Governance, research, access-to-market, project evidence and extensive handoff/archive material; preserve as evidence unless a runtime dependency is proven. |
| `digital-media-capstone-review-2026` | Private | master | 24531 | Digital-media capstone review with docs, logs, media and sources; likely a separate project/evidence domain. |

## 2. Important verified observations

- The current `urban-sense-core` README explicitly describes itself as the central SENSE ecosystem repository and names multiple applications and strict data/identity boundaries. This is evidence of an existing central-repository intention—not proof that the current repository is the best definitive home after a full technical audit.
- `urban-sense-core` has a substantial root structure: `apps`, `analytics`, `assets`, `content`, `data`, `docs`, `media`, `presentations`, `projects`, `public-index`, `research`, `schemas`, `scripts`, `shared`, `tourism`, and `visualize`.
- `sense-hub` is not an empty placeholder: its root exposes a client/server/shared layout, Drizzle configuration and migration folder, package manifest, lockfile and test/build configuration. It must be inspected before any decision to replace or merge it.
- `sense-experience-platform` is currently very small (GitHub size 3) and should not be treated as the existing implementation without further evidence.
- `Data_Core` is exceptionally large relative to the other listed repositories. No bulk move or deletion should occur before understanding large data assets, provenance, licensing, privacy and whether files are generated or source material.
- Repositories such as `pizza_hot`, `STEAM_Forge`, `Switchers_Lab` and `digital-media-capstone-review-2026` may represent separate products or project histories. Their inclusion under a SENSE umbrella must be decided by ownership and product purpose, not naming similarity.

## 3. Preliminary classification (not final migration decisions)

| Repository | Provisional handling |
|---|---|
| `urban-sense-core` | Primary architecture and application candidate; inspect all app boundaries, schemas, CI, migrations and current PRs. |
| `sense-hub` | Competing full-stack candidate; inspect source, database schema, migrations, tests, environment configuration and deployment. |
| `sense-experience-platform` | Verify purpose and full tree; likely a placeholder/seed until proven otherwise. |
| `Data_Core` | Data assets and project lineage audit; do not bulk copy into an application monorepo. |
| `sense-ecommerce-migration` | Commerce domain candidate; compare its domain model and migration status with Product_Store and pizza_hot. |
| `Product_Store`, `pizza_hot` | Commerce/product source candidates; preserve as independent lineages pending code, rights and integration review. |
| `Shared_Resources`, `System_Gate`, `Switchers_Hub`, `Switchers_Lab`, `STEAM_Forge` | Determine whether shared tooling, assets, submodules or separate project code. |
| `switchers-urban-sense` | Preserve governance and project evidence; do not treat documents as product runtime. |
| `urban_symbolic_city` | Separate urban/visualization project pending technical and product classification. |
| `digital-media-capstone-review-2026` | Separate media/capstone evidence and assets pending rights and dependency review. |

## 4. Gaps before a definitive decision

This initial snapshot does **not** yet include:
- full recursive file trees for every repository;
- complete branch, commit, tag and release history;
- all open/closed PRs and issues;
- CI workflow definitions and actual latest run results;
- package/dependency and application build verification;
- database schemas, migrations, seed data and backup/restore tests;
- deployment targets, environment variables and external service dependencies;
- Git LFS/binary assets, licenses, ownership and consent records;
- repositories under other GitHub accounts or organizations not visible through this connection.

## 5. Safety and next step

No repository was created, deleted, emptied, renamed, transferred, archived, or modified by this inventory. No source files were copied.

Next: inspect `urban-sense-core`, `sense-hub`, `sense-ecommerce-migration`, `Data_Core` and the commerce candidates at file and commit level; then produce a source-to-target matrix with confidence, risks, dependencies and recommended disposition. The definitive repository must be selected only after that comparison.
