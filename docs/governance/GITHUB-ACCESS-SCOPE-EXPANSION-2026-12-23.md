# GitHub Access Scope Expansion — 2026-12-23

> This is an access inventory, not a statement of legal ownership, employment, or permission to transfer repositories. It records repositories visible to the connected GitHub identity through owner, organization-member and collaborator affiliations. Visibility and access can change.

## Verified access counts

The GitHub connector returned:
- 15 repositories under the Solvanix owner affiliation.
- 9 repositories through organization-member affiliation.
- 3 repositories through collaborator affiliation.
- 27 repository access entries in total across these affiliation results. The lists are distinct by repository full name in the returned data, but organization/repository casing and lineage require normalization.

The installed-repository search returned the 15 Solvanix repositories, not the entire accessible set. Therefore it must not be used alone as the account-wide inventory.

## Solvanix owner-affiliation repositories (15)

| Repository | Default branch | Visibility |
|---|---|---|
| `Solvanix/Product_Store` | `clean-start` | private |
| `Solvanix/Switchers_Lab` | `main` | private |
| `Solvanix/STEAM_Forge` | `main` | private |
| `Solvanix/Switchers_Hub` | `main` | private |
| `Solvanix/Data_Core` | `main` | public |
| `Solvanix/Shared_Resources` | `main` | private |
| `Solvanix/System_Gate` | `main` | private |
| `Solvanix/pizza_hot` | `main` | public |
| `Solvanix/urban_symbolic_city` | `main` | public |
| `Solvanix/urban-sense-core` | `main` | public |
| `Solvanix/sense-experience-platform` | `main` | private |
| `Solvanix/sense-hub` | `main` | private |
| `Solvanix/switchers-urban-sense` | `main` | private |
| `Solvanix/digital-media-capstone-review-2026` | `master` | private |
| `Solvanix/sense-ecommerce-migration` | `main` | private |

## Organization-member affiliation repositories (9)

| Repository | Initial evidence from root tree / selected files | Next action |
|---|---|---|
| `MABAVira/Civibot` | README describes an urban robotics initiative; root tree has only three files. | Determine if active code exists beyond the small public tree and map robotics scope. |
| `pizza-hot-ps/store` | 39-file storefront with catalog/rules documentation and `index.html`. | Compare with `Solvanix/pizza_hot` and the similarly named collaborator organization. |
| `pizza-hot-ps/Website` | One-file static website. | Verify whether this is an older/parallel public landing page. |
| `Quotacode/website` | README describes PAL-G-Code and Vercel deployment; two files. | Verify live URL and whether this is a separate entity or an earlier project identity. |
| `Urban-Rise/Smart-Store` | README describes bilingual commerce, Angular client, .NET API/core/infrastructure and 3D-printing/AI features. | Compare code and ownership boundaries with SENSE Store and MABA products; do not assume it is a SENSE asset. |
| `Urban-Rise/website` | README identifies Urban-Rise Alliance / MABA and claims GitHub Pages/Vercel deployment. | Verify actual deployment and current brand/partner authorization before reuse. |
| `Urbantana/-symbolic-city` | README describes a community-led municipal pilot, citizen PWA, dashboard, privacy and KPI workflows. | Compare with `Solvanix/urban_symbolic_city`; likely related lineage but not yet proven. |
| `Urbantana/Beacon` | 351-file TypeScript monorepo; includes API server, mockup sandbox, Paltur mobile artifact, Urban-Up artifact, shared libraries and DB packages. | High-priority deep audit: map products, build scripts, data schema, secrets, licenses, branch history and deployment. |
| `Urbantana/blue_print` | README and static index only (three files). | Identify whether this is a brand/architecture artifact or active product. |

## Collaborator-affiliation repositories (3)

| Repository | Access | Initial finding |
|---|---|---|
| `PIZZAHOT-PS/app` | pull/push/triage | Git repository is empty (GitHub tree API returned 409); do not infer missing app source. |
| `PIZZAHOT-PS/store` | pull/push/triage | Git repository is empty (409). |
| `PIZZAHOT-PS/website` | pull/push/triage | Git repository is empty (409). |

## Important cross-account / cross-organization signals

1. `PIZZAHOT-PS` and `pizza-hot-ps` are returned with different casing in the affiliation results and contain similarly named `store` and `Website/website` repositories. GitHub owner-name casing is not reliable evidence of separate organizations. Resolve canonical owner IDs, repository IDs, redirects and commit ancestry before treating them as separate projects.
2. `Solvanix/urban_symbolic_city` and `Urbantana/-symbolic-city` have closely related names and overlapping municipal-platform language. They must be compared by commit ancestry, file hashes, domain references and deployment records before choosing a canonical repository.
3. `Urban-Rise/Smart-Store` and `Urban-Rise/website` explicitly describe MABA/Urban-Rise. The website README names Ali Khateeb as a co-founder; this is repository-provided text, not independent verification of current role or legal ownership.
4. `Urbantana/Beacon` is a substantial codebase and must not be overlooked in the SENSE/MABA product inventory. The inspected root package defines a private pnpm workspace and recursive build/typecheck scripts; this is not proof that all artifacts build or are deployed.
5. Access permissions are not equivalent to ownership. Collaborator access is pull/push/triage, not admin. Do not transfer, rename, archive, publish or delete any repository based only on access.

## Prioritized follow-up

### P0 — preserve and understand
- Inspect `Urbantana/Beacon` workspace packages, artifact boundaries, database schema, auth integrations, deployment configuration and tests.
- Compare both symbolic-city repositories and map any duplicated product, code, data or domains.
- Resolve Pizza Hot organization/repository identities and compare store/app/website implementations.

### P1 — MABA / Urban-Rise / PAL-G-Code portfolio map
- Determine which projects are independent products, partner projects, shared workspaces, prototypes or historical artifacts.
- Identify license and contributor provenance before reusing code/assets.
- Verify deployments independently; README claims are not deployment evidence.

### P2 — account-wide GitHub register
- Enumerate branches, tags, commits, PRs, issues and Actions for all 27 accessible entries.
- Add canonical repository ID, owner ID, access affiliation, permission level, default branch, visibility, archive state, last commit, active deployment, product owner and data classification.
- Reconcile this inventory with the existing Solvanix inventory document and correct its scope labels.

## Non-actions

No repository settings, permissions, visibility, ownership, branch protections, secrets, deployments, billing or DNS were changed. No PR was merged. No code was copied between organizations. Empty collaborator repositories were left untouched.
