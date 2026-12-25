# SENSE GitHub Ecosystem Inventory — 2026-12-23

> Status: read-only discovery snapshot. This is an inventory, not an approved consolidation or deletion plan. Repository names, root trees and selected source files were inspected through the connected GitHub account. Root-tree inspection is not a full code audit; deployment, runtime, data ownership and production use remain unverified unless explicitly stated.

## Executive finding

The Solvanix account exposes 13 repositories in this inventory. They do not represent 13 independent SENSE products. Several are legacy/portfolio/STEAM workspaces, some are preservation snapshots, and the active product engineering work is concentrated in `urban-sense-core`. The repository README describes it as the central product/codebase, but this assertion still needs to be reconciled with the contents and history of every repository.

## Repository register

| Repository | Default branch | Visibility | Root-level evidence | Initial classification | Confidence / next action |
|---|---|---|---|---|---|
| `Product_Store` | `clean-start` | private | Static HTML/CSS/JS; landing page title says Fitra Product Store and links to Switchers, STEAM Forge, Urban Tech, Civibot and Pizza Hot. | Legacy portfolio / product launcher, not yet proven to be a transactional store. | Inspect linked paths, deployment and actual commerce flows. |
| `Switchers_Lab` | `main` | private | Static HTML pages, image, gitmodules; embedded reference to STEAM-Forge. | STEAM/Switchers workspace. | Resolve submodule ownership and determine canonical repository. |
| `STEAM_Forge` | `main` | private | Static index, Projects directory, gitmodules, references to STEAM_Data_Manager. | STEAM technical workspace. | Inspect submodules and project contents; distinguish actual tools from links. |
| `Switchers_Hub` | `main` | private | README identifies STEAM Nexus Hub and links to older `Ali-Khateb-1` repositories; static hub pages and cleanup scripts. | Legacy navigation/portfolio hub. | Verify links and account migration; avoid treating README as current org chart. |
| `Data_Core` | `main` | public | SolvaGrid business-model and projects directories; executive interface HTML. | Data/business-model workspace; scope not yet established as SENSE core. | Inspect nested projects and data governance before reuse. |
| `Shared_Resources` | `main` | private | Shared HTML, project/scripts/style directories; duplicate-looking files and Windows Zone.Identifier artifacts. | Shared asset repository. | Inventory assets, licenses, provenance, duplicates and possible accidental metadata. |
| `System_Gate` | `main` | private | Root contains a very large `index.html` (~1.4 MB), primarily an embedded image. | Visual/brand gate or static artifact; no software system inferred. | Identify purpose, generated asset origin, accessibility and whether Git LFS is appropriate. |
| `urban_symbolic_city` | `main` | public | Smart/green urban landing site, `apps/`, `interfaces/`, `projects/`, `symbolic_impact_analysis/`; SENSE integration note describes a React/Express app under `apps/sense-platform/`. | Earlier integrated urban/SENSE implementation and public landing site. | Compare source code and history with `urban-sense-core`; do not assume identical or safe to archive. |
| `urban-sense-core` | `main` | public | Product monorepo with apps, docs, data, schemas, scripts, tourism, analytics, research and shared areas. README names SENSE Experience, SENSE Go, Pizza Hot, Urban-Sense, campaign lab and readiness profile. | Current candidate canonical SENSE product engineering repository. | Audit each app, packages, APIs, migrations, workflows, deploy targets and active PR graph. |
| `sense-experience-platform` | `main` | private | Root currently contains only README (3,944 bytes). | Small/private handoff or placeholder repository. | Inspect full history and README source relationship; no implementation inferred from name. |
| `sense-hub` | `main` | private | Vite/TypeScript/React-oriented project: client, server, shared, drizzle, docs, scripts, package manifest and large lockfile. | Potential separate application/hub; scope and overlap unknown. | Compare package, routes, schema and commits with core; determine if independent product or duplicate. |
| `switchers-urban-sense` | `main` | private | Extensive archive/versioning policy, Master Reference, phase handoffs, 50+ step records and access-to-market/governance/research folders. | Switchers project evidence/archive and institutional handoff. | Preserve history; map reusable learning/evidence into current product docs without copying personal data. |
| `sense-ecommerce-migration` | `main` | private | .NET solution structure (Application, Domain, Infrastructure, Sense) and migration README explicitly describes a preservation snapshot. | E-commerce continuity/migration snapshot, separate from core. | Audit source, security, database and payment flows; never merge data or credentials by assumption. |

## Cross-repository findings

1. **There are naming and ownership seams.** Some repositories contain git submodules pointing to repositories owned under the older `Ali-Khateb-1` account. A formal ownership/redirect map is needed.
2. **The legacy Product Store is a launcher, not evidence of a live store.** Its HTML links to several separate products and includes a Pizza Hot entry; no successful order/payment was established by this inspection.
3. **The urban_symbolic_city integration note is important historical evidence.** It reports a prior local check/build of its embedded SENSE app, but explicitly says the merge snapshot was not pushed externally at the time of that note. Re-run current checks before relying on that statement.
4. **urban-sense-core contains a broad product portfolio.** The README distinguishes the tourism platform and mobile app from Urban-Sense civic operations and the Pizza Hot demo. Maintain these data/security boundaries.
5. **sense-hub and sense-experience-platform need code-level comparison.** Repository names are not enough to decide whether either should be merged, retained or archived.
6. **switchers-urban-sense is an archive/evidence source.** Its versioning policy explicitly says not to delete historical drafts or silently replace them. Preserve this provenance.
7. **System_Gate is not evidence of a deployed gate application.** Its inspected root file is a very large embedded visual asset.
8. **Data_Core and Shared_Resources require separate data/license review.** Do not assume that all contents are SENSE tourism data or safe to expose publicly.

## Proposed target architecture (decision proposal, not yet adopted)

- `urban-sense-core`: canonical application engineering and shared product contracts, subject to confirmation after the repository comparison.
- `urban_symbolic_city`: legacy public landing / historical implementation; retain until dependencies, domains and redirect plan are checked.
- `switchers-urban-sense`: protected project archive and evidence trail.
- `sense-ecommerce-migration`: isolated migration snapshot until a documented source-of-truth and migration plan are approved.
- `sense-hub`, `sense-experience-platform`: hold consolidation decision until code, schemas, deployments and git histories are compared.
- `Product_Store`, `Switchers_Hub`, `Switchers_Lab`, `STEAM_Forge`, `Data_Core`, `Shared_Resources`, `System_Gate`: classify as portfolio/STEAM/data/assets workspaces until their nested contents and ownership are verified.

## Required next audit slices

### P0 — repository truth and security
- Enumerate all branches, tags, recent commits, open/closed PRs, Actions workflows and deployment environments for all 13 repositories.
- Inspect nested directory trees, git submodules, package manifests, licenses, secret scanning alerts and oversized/binary artifacts.
- Verify whether the public repositories expose personal data, credentials, private partner records or unpublished project evidence.
- Record the actual GitHub Pages / hosting target and live URL for each deployed candidate; do not infer deployment from repository visibility.

### P1 — product and code overlap
- Compare `urban-sense-core/apps/sense-experience`, `urban_symbolic_city/apps/sense-platform`, `sense-hub`, and `sense-experience-platform`.
- Compare commerce repositories and the Pizza Hot demo separately from the SENSE marketplace.
- Map shared entities, APIs, database schemas, identity/roles, permissions, localization, accessibility and analytics.
- Identify duplicated code, stale copies, divergent migrations and dependency conflicts.

### P2 — portfolio governance
- Create one canonical product register with owner, user, problem, value, repository, runtime, data controller, status, evidence, release gate and next decision.
- Mark every capability as one of: idea, specification, prototype, implemented, tested, deployed, operating, or retired.
- Establish archive/redirect/retention decisions only after evidence and explicit approval.

## Non-actions and guardrails

- No repository was deleted, renamed, made private/public, transferred or archived.
- No branch protection, secrets, deployment, billing, DNS or external service setting was changed.
- No PR was merged.
- No production database, real booking, order or payment was accessed.
- No claim of production readiness or commercial validation is made.

## Sources and inspection limits

- GitHub repository metadata and root directory listings fetched on 2026-12-23.
- Selected files read: README / integration note / migration note / TODO / package manifest where available.
- The first attempt to read some files via the contents wrapper returned 404; subsequent direct repository API/raw file reads succeeded for the selected files.
- This is a first-pass inventory, not a full recursive audit. The next iteration must capture exact commit SHAs, submodule targets and nested source evidence for every repository.
