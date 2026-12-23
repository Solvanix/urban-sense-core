# SENSE Operations Home & Product Registry
**Status:** Architecture proposal / initial inventory
**Inventory date:** 2026-12-23
**Source of truth:** This document is a navigational registry, not a claim that every listed repository is production-ready.

## 1. Purpose

Create one operational entry point for the SENSE ecosystem: a human-readable home that connects products, repositories, owners, evidence, deployment state, risks, and next actions. **The user's personal GitHub account `Solvanix` is the preferred canonical home for SENSE-owned intellectual property and products.**

The Operations Home is an orchestration and governance layer. It does **not** merge independent applications, identities, databases, customer records, payment flows, or organization ownership into one codebase.

## 2. Repository of record

- **Governance / integration repository:** `Solvanix/urban-sense-core`
- **Default branch:** `main` (read-only baseline; do not use for direct feature work).
- **Working branch for this proposal:** `feat/sense-operations-home-registry-2026-12-23`
- **Purpose:** hold cross-product architecture, product registry, integration contracts, shared standards, and links to product-specific repositories.

Existing README states that this repository contains independent applications with separate identities, permissions, and data boundaries. Preserve that separation. The personal account is the portfolio's canonical ownership destination; the central monorepo remains the integration/governance codebase, not a reason to absorb every application into one runtime.


## 2A. Personal-account-first consolidation policy

The intended canonical portfolio owner for SENSE-owned work is the personal GitHub account **`Solvanix`**. Organization repositories must be classified before any migration:

1. **User-owned SENSE work in an organization:** prepare a preserved copy or transfer plan into `Solvanix`, retaining Git history, tags, branches, releases, issues/PR references, license notices and attribution where technically and legally possible.
2. **User-authored work under a shared/partner organization:** do not assume personal ownership from authorship or access. Obtain the organization's/rights-holder's approval before transfer. Until then, link it as a related initiative and preserve its existing home.
3. **Third-party/partner product:** do not copy it into the canonical SENSE portfolio as if owned by SENSE. Use a documented integration or partner link; fork only where the license permits and attribution is retained.
4. **Duplicate or obsolete repository:** retire only after the personal canonical version has been compared, built/tested, deployed or otherwise verified, dependencies and external links have been redirected, and the owner has approved archive/delete. Prefer archive before deletion.
5. **Personal-account repositories:** classify as canonical product, shared platform, reusable asset, experiment/archive, or unrelated project. Keep independent products independent; consolidate only duplicate code after comparison.

No repository transfer, fork, rename, archive, deletion, visibility change, or production deployment is authorized by this policy document itself. Every migration needs a per-repository manifest and explicit rights/permission check.

## 2B. Access inventory caveat

The current GitHub API listing confirms **15 repositories owned by `Solvanix`: 4 public and 11 private**. A separate connector view also shows 3 repositories available through collaborator affiliation under `PIZZAHOT-PS`, and a prior TinyFish snapshot showed 9 repositories across organization memberships. These access lists can overlap and are not additive unique counts; reconcile by immutable repository ID before publishing a cross-account total. Exact-name lookups of historical STEAM repositories may return 404 without proving deletion or absence from another account.


## 2C. Idea preservation and traceability

The portfolio includes ideas that may exist only in conversations, field notes, research, creative work or unfinished prototypes. They must not disappear when repositories are reorganised.

- **Idea vault:** [SENSE Idea Vault — Initial Idea & Concept Register](../ideas/SENSE-IDEA-VAULT-REGISTER.md).
- Every idea receives a stable ID independent of repository names and implementation choices.
- Record its origin, problem, intended users, evolution, related ideas, related products, evidence, assumptions, unknowns, decisions and next validation step.
- Link exact ChatGPT conversations, Project documents, repository paths, branches, commits, issues and PRs as they become accessible.
- Keep ideas separate from implementation status. A paused or replaced codebase does not retire the underlying idea.
- Preserve rejected directions and decision history; do not silently merge similar concepts.
- Use explicit relationships such as `implements`, `specifies`, `prototype_of`, `variant_of`, `depends_on`, `integrates_with`, `inspired_by`, `supersedes` and `partnered_with`.
- Keep the vault private by default. Abstract sensitive student, customer, partner and personal information; publish only reviewed and rights-cleared descriptions.
- The initial register is a seed list, not a complete extraction. Full conversation recovery is pending the ChatGPT browser connection and a systematic review.


## 3. Product and repository register

The following classification combines the signed-in GitHub inventory with the current repository README and known project discussions. “Evidence level” describes what has been inspected, not product maturity.

### A. SENSE core and visitor experience

| Product / capability | Repository / location | Relationship | Evidence / current boundary |
|---|---|---|---|
| SENSE Operations Home | Proposed in this repository | Internal cross-product operations control plane | Architecture proposal; UI not implemented yet. Keep distinct from the public-facing SENSE Hub website. |
| SENSE Experience tourism web | `Solvanix/urban-sense-core/apps/sense-experience`; specification repo `Solvanix/sense-experience-platform` | Core visitor experience | The monorepo app has a package manifest and detailed README; the separate 3 KB repository is a product foundation/specification with no package manifest found, not a competing runtime. Production URL and live provider operations not established. |
| SENSE Go mobile | `Solvanix/urban-sense-core/apps/sense-go` | Mobile companion | Expo app; local saved plans; no live booking/payment claim |
| AI Tourism Agent / Agentic Planner | `urban-sense-core` product backlog / related issues | Assistant capability within visitor journey | Proposed / partially specified; do not claim operational AI booking |
| Destination Operations Dashboard | PR #33 and related branch in `urban-sense-core` | Back-office product capability | Draft PR; not merged to main |
| Accessible place review workflow | PR #49 and related branch | Trust and local review capability | Draft PR; not merged to main |
| Tourism Operations & Data Studio | PR #24 / tourism operations contract | Operations capability | Draft proposal / contract; validate branch and implementation before status upgrade |
| Rural Passport / project readiness passport | PR #26 and existing `/جواز-المشروع` feature | Partner/project readiness | Existing UI capability plus separate persistence proposal; distinguish local draft from durable service |
| Claims, evidence and reviewer workflow | `apps/sense-experience` | Trust / verification layer | Code and tests documented; real-data activation gated by independent DB, reviewer identity, retention and approval |
| SENSE Pass / Trust / provenance | PR #57 / architecture document | Cross-product trust capability | Architecture proposal; no production blockchain or credential issuance claim |
| Campaign Lab | `urban-sense-core` | Destination marketing workflow | Present in README as a tool; verify runtime and data connections before launch claims |
| Destination content, stories and live delta | `urban-sense-core/docs/strategy` and product backlog | Shared editorial/data capability | Architecture and schemas described; real-time data requires sources, freshness and review |

### B. Civic, municipal and smart-city products

| Product | Repository | Relationship | Evidence / current boundary |
|---|---|---|---|
| Urban-Sense / Tibyan civic reporting | `Solvanix/urban-sense-core/apps/web` | Separate civic product in the SENSE portfolio | Separate data, identity and permissions; never share tourism provider or visitor records |
| Smart & symbolic city models | `Solvanix/urban_symbolic_city`, `Urbantana/-symbolic-city` | Related portfolio / experiments | Separate repositories; inspect implementation and ownership before consolidation |
| Accessible wayfinding / Beacon | `Urbantana/Beacon` | Related accessibility product | Public repository description highlights accessible paths and screen reading; deeper audit required |
| Urban-Rise Alliance website | `Urban-Rise/website` | Related organization presence | Public repository; independent ownership boundary |
| Urban-Rise Smart Store | `Urban-Rise/Smart-Store` | Related commerce project | Public repository; do not assume it is the SENSE store |

### C. Commerce and independent business products

| Product | Repository | Relationship | Evidence / current boundary |
|---|---|---|---|
| Pizza Hot showcase / menu | `Solvanix/urban-sense-core/apps/pizza-hot` and `Solvanix/pizza_hot` | Demo and historical reference | Local cart / catalog; not proof of production orders or payments |
| Pizza Hot operations store | `pizza-hot-ps/store` | Separate business operations repository | Catalog / discount / operational scripts; backend, auth and data controls must be validated before real customer data |
| Pizza Hot website | `pizza-hot-ps/Website` | Business front end | Public repository; inspect before deciding whether it is current |
| E-commerce migration | `Solvanix/sense-ecommerce-migration` | Legacy ASP.NET Core MVC commerce implementation / migration candidate | Private repository; source audit found order, pricing, transaction, identity and guest-checkout blockers; PR #1 is a Draft patch, not tested or deployed |
| Product Store / portfolio | `Solvanix/Product_Store` | Legacy static Fitra/Product Store portal | 12-file HTML/CSS/JS portal on `clean-start` (also `mine`); links to other projects, but no backend, product catalogue service or application manifest found |

### D. Education, STEAM, robotics and reusable assets

| Product / asset | Repository | Relationship | Evidence / current boundary |
|---|---|---|---|
| STEAM Forge / plant recognition | `Solvanix/STEAM_Forge` | STEAM learning/experiment hub; ColorBloom concept and historical data-manager submodule | 17-file tree includes a static Arabic prototype page, ColorBloom README and `.gitmodules` pointer to legacy `Ali-Khateb-1/STEAM_Data_Manager`; no model inference runtime verified |
| Switchers Lab | `Solvanix/Switchers_Lab` | Historical STEAM Nexus tool hub | 10-file static HTML collection; links reference legacy paths not present in the current tree; no package manifest or deployed model verified |
| Switchers Hub | `Solvanix/Switchers_Hub` | STEAM Nexus learning / portfolio hub | README describes an earlier STEAM Nexus ecosystem and links to legacy repository names; current repository is private. Preserve references and reconcile missing historical names before retiring or recreating anything. |
| Switchers Urban-Sense materials | `Solvanix/switchers-urban-sense` | Learning-to-product bridge | Documentation repository; not a standalone deployed product |
| Digital Media Capstone Review | `Solvanix/digital-media-capstone-review-2026` | Internal education/editorial archive | Private archive; preserve access restrictions |
| Civibot | `MABAVira/Civibot` | Related robotics initiative | Public repository description identifies AI/IoT/embedded mobility and sustainability |
| Shared Resources | `Solvanix/Shared_Resources` | Shared internal assets / flower-classifier experiment | 33 files; includes a 127-cell image-classification notebook, label map for 102 flower classes, helper scripts and visual assets; no packaged inference service verified |
| Data Core | `Solvanix/Data_Core` | Public archive of SolvaGrid business-model materials and NirdCore digitization assets | 953 tracked paths; public executive HTML has an open personal-contact exposure review (Issue #1); NirdCore pages include a book reproduction notice, so rights must be cleared before reuse |
| System Gate | `Solvanix/System_Gate` | Static visual identity / GitHub Pages artifact (provisional) | Current tree contains one HTML page with an embedded image and a Jekyll Pages workflow; no access-gateway software or authentication system verified |
| SENSE Hub | `Solvanix/sense-hub` | Public-facing SENSE portfolio website and commerce entry point | Code inspection confirms React/Vite + Express/tRPC, Arabic public pages, governance/privacy pages, provider-draft flow and Shopify-backed catalogue/cart/checkout integration. Runtime, credentials, live Shopify configuration and end-to-end purchase remain unverified. Keep as public hub; do not repurpose as the internal Operations Home. |

## 4. Organization map and ownership boundaries

| Organization | Repositories found | Operating rule |
|---|---|---|
| `Urbantana` | `Beacon`, `-symbolic-city`, `blue_print` | Treat as a related organization portfolio; no ownership transfer implied |
| `pizza-hot-ps` | `store`, `Website` | Keep business operations and SENSE visitor data separate |
| `MABAVira` | `Civibot` | Partner/related project; link, do not absorb |
| `Quotacode` | `website` | Related organization presence; inspect role and ownership |
| `Urban-Rise` | `website`, `Smart-Store` | Related organization portfolio; separate brand, customer data and deployments |
| `SENSE-Brengi` | No repositories visible | Empty organization at audit time; do not create or move repositories without an explicit ownership decision |

Inventory counts at audit time: 15 repositories owned by `Solvanix`; 9 organization-member repositories across six organizations were visible in the TinyFish snapshot; three additional collaborator-affiliation repositories under `PIZZAHOT-PS` appeared in the connector and may overlap the organization list. Reconcile by immutable repository ID before final unique counts. This is an account-access snapshot, not proof that no other repositories exist under other GitHub accounts or organizations.


## 4A. Ownership and migration findings from README inspection

The following findings are based on the repository descriptions/README content actually retrieved on 2026-12-23. They are not legal determinations of ownership:

| Repository | Evidence found | Personal-account action |
|---|---|---|
| `Urbantana/blue_print` | README identifies Urbantana as organization, MABA as institutional owner, and Ali Khateb as lead architect; branding use requires written permission. | Do not transfer or rebrand as solely personal SENSE. Keep as linked institutional initiative unless MABA authorizes a copy/transfer. |
| `Urbantana/-symbolic-city` | Community/municipal pilot platform with PWA, dashboard, data samples and governance artifacts. | Treat as shared/organization project; document integration boundary and seek rights-holder approval before copying. |
| `Urban-Rise/website` | README identifies Urban-Rise Alliance, Powered by MABA, and lists Ali Khateeb as co-founder alongside other core members. | Shared organizational asset; preserve organization home. A personal SENSE portfolio may link it or hold separately authorized reusable components. |
| `Urban-Rise/Smart-Store` | README describes the Urban-Rise store, bilingual catalog, checkout, orders/payments and 3D-printing hub. | Partner/organization product, not automatically the SENSE store. Do not migrate customer/order code or data without owner approval. |
| `MABAVira/Civibot` | README calls Civibot MABA's urban robotics initiative. | MABA initiative; link as a related project, not a personal SENSE-owned product. |
| `Quotacode/website` | README identifies PAL-G-Code as the website's organization and states Apache 2.0. | A licensed fork may be possible with license/attribution preserved, but organizational identity and deployment must remain distinct unless authorized. |
| `pizza-hot-ps/store`, `pizza-hot-ps/Website` | Content fetch returned 404 through this connector despite earlier repository listing; access/content unresolved. | No migration decision until exact owner/repository and contents are verified. |
| `PIZZAHOT-PS/app`, `PIZZAHOT-PS/store`, `PIZZAHOT-PS/website` | Connector lists three collaborator-affiliation repositories; content API reports them empty. | No source to migrate at present; retain as empty placeholders until owner confirms intent. |
| `Solvanix/switchers-urban-sense` | Private README explicitly says internal archive, not public content, and prohibits making it public; contains project evidence and historical work. | Keep private. Extract only reusable, non-sensitive SENSE product requirements after review; do not publish archive contents. |
| `Solvanix/digital-media-capstone-review-2026` | Private editorial archive includes student/project comparison notes and WordPress snapshots; README explicitly restricts publication and edits. | Keep private and separate from public SENSE products; only abstract reusable workflow patterns without personal/student material. |

A README may identify institutional affiliation, maintainers or contributors but does not by itself grant transfer rights. Organization-owned repositories remain in place until explicit authorization is documented.

## 4B. Personal repository classification — first pass

- **SENSE core / canonical:** `urban-sense-core` (governance and multi-app integration); `sense-experience-platform` is a tourism product foundation/specification linked to the implementation in `apps/sense-experience`; `sense-hub` is a separate public-facing portfolio and commerce site, not the internal Operations Home.
- **SENSE commerce / migration candidates:** `sense-ecommerce-migration`, `Product_Store`, `pizza_hot`. Their names do not establish whether they are production stores; compare code and workflows before choosing one canonical store platform.
- **Urban / civic / city:** `urban_symbolic_city` and the civic app inside `urban-sense-core`; assess overlap and preserve independent municipal data boundaries.
- **Education / reusable technical assets:** `STEAM_Forge`, `Switchers_Lab`, `Switchers_Hub`, `Data_Core`, `Shared_Resources`, `System_Gate`. Audit datasets, licenses, secrets, provenance and current value before consolidation.
- **Private archive:** `switchers-urban-sense`, `digital-media-capstone-review-2026`; keep private and do not treat as public product repositories.

This is a first-pass portfolio classification. No repository has yet passed a full source-code, dependency, license, secret, CI, deployment and runtime audit.


### 4C. Code-level comparison — SENSE Hub and tourism repositories

A first code inspection changes the earlier provisional classification:

- `Solvanix/sense-hub` is not an empty or generic hub concept. Its `client/src/App.tsx` routes to a public home, shop, governance, privacy, provider guide and private provider-draft pages. `client/src/pages/Home.tsx` presents Urban-Sense, SENSE Experience and SENSE Commerce as separate products.
- `client/src/pages/Shop.tsx`, `server/routers/commerce.ts`, `shared/commerce/types.ts` and `client/src/contexts/CartContext.tsx` implement a backend-agnostic storefront contract with Shopify adapter calls, cart persistence and checkout URL handoff. This is stronger than a static catalogue, but does not prove live credentials, deployed configuration, successful checkout or completed orders.
- `server/routers/providerDrafts.ts` uses protected procedures and requires processing consent; `drizzle/schema.ts` stores private provider drafts. `server/routers/publications.ts` exposes a narrow publication manifest with explicit excluded fields. These are useful product-boundary patterns to review and test.
- `Solvanix/sense-experience-platform` is a small specification/foundation repository: its README defines the destination model, provenance, rights and verification requirements; no application package manifest was found. The implementation candidate is `urban-sense-core/apps/sense-experience`, whose package manifest and README describe the application, API, schema and tests.
- **Architecture decision (provisional, evidence-based):** keep `sense-hub` as the public-facing SENSE portfolio and commerce entry point; keep Operations Home as a separate internal read-only control plane. Keep the tourism specification linked to, not confused with, the implementation app. No code or repositories are merged by this decision.

- The README in `Solvanix/Switchers_Hub` names four legacy repository references (`STEAM_Nexus_Hub`, `STEAM_Nexus_Switchers_Lab`, `STEAM_Data_Manager`, `my-online-store`) plus `STEAM-Forge`. The current exact-name lookups returned 404 for four names, while `Solvanix/STEAM_Forge` exists. Treat this as an unresolved historical trail, not deletion evidence; retain it in the Idea Vault until other accounts and conversation provenance are checked.


Still required: inspect and run the test suites; verify responsive behaviour and WCAG 2.2 AA manually; inspect Shopify adapter configuration without exposing secrets; verify deployment environment and a safe end-to-end test purchase using test mode only.


## 5. Proposed Operations Home information architecture

The home page should be a responsive, Arabic-first control centre with English technical labels where useful. It should work on mobile and desktop and meet WCAG 2.2 AA as a release requirement.

### Main navigation

1. **Overview** — portfolio health, recent verified changes, blocked decisions and priority actions.
2. **Products** — product cards with status, audience, owner, canonical repository and evidence.
3. **Repositories** — all linked repositories, organization, visibility, branch, last activity and CI/deployment signals.
4. **Operations** — workflows, service dependencies, environments, incidents, manual procedures and runbooks.
5. **Data & Trust** — sources, consent, rights, claims, reviewer decisions, retention and audit history.
6. **Accessibility** — WCAG status, keyboard/screen-reader checks, language/RTL, alternatives and user testing.
7. **Integrations** — GitHub, WordPress, hosting, domains, analytics, AI providers and payment providers; connection status only when verified.
8. **Roadmap** — backlog, milestones, dependencies, decisions and acceptance evidence.

### Product card minimum fields

- Product ID and canonical name (Arabic and English)
- Product family and target users
- One-sentence value proposition
- Lifecycle state: idea / specified / prototype / implemented / locally tested / externally verified / deployed / operating
- Canonical repository and relevant app/package path
- Related repositories (explicit relationship type: source, companion, archive, integration, partner)
- Product owner and operational owner (may be unassigned)
- Data classification and system boundary
- Accessibility status and known gaps
- Current deployment and last verified timestamp
- Evidence links: tests, PRs, issues, demo, user feedback, approvals
- Risks, dependencies and next measurable action

## 6. Lifecycle and evidence rules

Never infer product maturity from a repository name, README claim, open PR, mock UI or successful local build.

Use these states:
- **Idea:** discussed, no accepted specification.
- **Specified:** scope, users, constraints and acceptance criteria documented.
- **Prototype:** demonstrable path with synthetic/local data.
- **Implemented:** relevant code exists.
- **Locally tested:** test/build evidence recorded with date and command.
- **Externally verified:** tested in a target environment or with intended users; evidence linked.
- **Deployed:** verified deployment URL/environment and commit identified.
- **Operating:** real operational owner, support path, monitoring and service/data responsibilities confirmed.
- **Paused / retired:** explicit decision and reason recorded.

A status change must include evidence, date, reviewer and limitations. A PR being open or mergeable is not a release.

## 7. Integration and security principles

- Keep each product's identity, authorization, database and customer data separate unless an explicit reviewed contract says otherwise.
- Use repository links and stable product IDs as the first integration layer; avoid copying code or data just to create a unified dashboard.
- Never expose tokens, passwords, environment files, private evidence or reviewer identities in public pages.
- Use least-privilege GitHub and deployment access.
- Do not enable deployment automation or run production migrations from the Operations Home in the initial release.
- Every integration must show source, scope, last successful check and failure state; never display “connected” without a verified check.
- External AI can draft, classify and summarize, but publishing, provider approval, payments, access decisions and sensitive data changes require authorized human approval.
- All status and KPI values must distinguish measured facts, estimates, targets and missing data.

## 8. Accessibility and inclusive design requirements

- Arabic-first RTL with correct bidirectional handling for code, URLs and identifiers.
- Fully responsive mobile and desktop layouts; no desktop-only operations.
- WCAG 2.2 AA target: keyboard operation, visible focus, semantic headings, labels, contrast, zoom/reflow, screen-reader names, error identification and accessible dialogs.
- Do not rely on colour alone for status.
- Provide text alternatives and captions for media; support reduced motion.
- Test with disabled users and assistive technologies before declaring accessibility verified.
- For location and tourism products, represent step-free access, gradients, surfaces, seating, toilets, sensory conditions and uncertainty as separate verified fields; never infer accessibility from a route line or generic badge.

## 9. Initial implementation sequence

### Phase 1 — Registry and governance (this proposal)
- Establish product IDs and canonical repository relationships.
- Link existing READMEs, architecture docs, PRs, issues and evidence.
- Record unknowns explicitly; do not silently resolve duplicates.

### Phase 2 — Static Operations Home
- Build a read-only responsive portal from a versioned registry file.
- Show product cards, repository links, ownership boundaries and evidence state.
- No credentials, writes, production controls or deployment actions.

### Phase 3 — Verified status integrations
- Add GitHub read-only metadata for branches, PRs, issues and CI.
- Add deployment and uptime signals only after the exact provider and scope are confirmed.
- Display timestamps and stale-data warnings.

### Phase 4 — Governed workflows
- Add approval queues, operational runbooks and controlled actions.
- Require explicit permissions, confirmation, audit logs and rollback plans for every write action.

## 10. First audit backlog

| Priority | Task | Acceptance evidence |
|---|---|---|
| P0 | Audit all 24 repositories' README, manifests, licenses, default branches and recent activity | Repository-by-repository evidence register |
| P0 | Complete a content-level trace from `sense-experience-platform` specification to `apps/sense-experience` implementation | Requirements-to-code traceability matrix; preserve specification history |
| P1 | Complete runtime, tests, deployment and Shopify integration verification for `sense-hub` | Verified environment and end-to-end evidence; keep public hub separate from internal Operations Home |
| P0 | Map every open PR/issue in `urban-sense-core` to a product and milestone | Traceability matrix; preserve existing drafts |
| P0 | Verify accessibility baseline for web and mobile | Automated checks plus manual keyboard/screen-reader review |
| P0 | Verify security and data boundaries for each product | Data-flow map, secrets scan and access review |
| P1 | Inspect all organization repositories and establish owners/maintainers | Ownership and responsibility matrix |
| P1 | Review hosting, domains and deployment configurations | Verified environment-to-repository map |
| P1 | Design the static Operations Home UI | Mobile/desktop prototype and accessibility review |
| P2 | Add read-only GitHub and infrastructure integrations | Freshness, error and permissions tests |

## 11. Decisions intentionally left open

- Whether the front door should be a new app in this monorepo or a repurposed `sense-hub`.
- Whether partner/organization repositories should be displayed in the SENSE portfolio or in a separate “related initiatives” area.
- Which hosting provider and domain should serve the Operations Home.
- Which person/team owns operations, security, content review and accessibility sign-off.
- Which products should remain standalone, become archived references or be consolidated after a code-level comparison.

No repository has been deleted, moved, renamed, merged or deployed as part of this proposal.


## 12. Idea recovery

See [SENSE Idea Vault](../ideas/SENSE-IDEA-VAULT-REGISTER.md). Conversation-level provenance and full idea extraction remain in progress.


## 13. Source-level inspection addendum — 2026-12-23

This is a **partial, evidence-based inspection** of the current default branches and selected files. It supplements, rather than replaces, the remaining repository-by-repository audit. Repository names and legacy READMEs are not treated as proof of runtime capability.

| Repository | What the inspected source actually contains | Classification / guardrail |
|---|---|---|
| `Solvanix/urban_symbolic_city` | 304 tracked paths, including 244 under `apps/sense-platform/`; a separate React/Express/tRPC SENSE application, package manifest, schema, tests and product documentation. Its integration note records a prior local check/build/test result (4 test files, 10 passed, 1 skipped), but also says that historical merged copy was preparatory and not pushed at that time. | Preserve as an earlier/parallel SENSE implementation and evidence source. The current `urban-sense-core/apps/sense-experience` has a separate 109-file subtree and a leaner package manifest. Do not assume they are identical or select one by README alone; build a requirements-to-code and history comparison before any consolidation. The root repository declares MIT, but check all nested assets and third-party notices before reuse. |
| `Solvanix/pizza_hot` | 285 tracked paths, including a mobile Expo/React Native app. Its mobile README describes a local AsyncStorage cart/loyalty prototype and WhatsApp order handoff; it explicitly says server-side order/loyalty persistence is still needed. | Keep Pizza Hot as its own business product. Do not treat local points or WhatsApp handoff as verified order fulfilment, secure loyalty accounting, or online payment. |
| `Solvanix/Product_Store` | Two branches (`clean-start` default and `mine`) with 12–13 static HTML/CSS/JS files; the portal is branded Fitra/Product Store and links to STEAM Nexus, Pizza Hot and other external projects. | Preserve as a legacy portal/prototype and historical product-navigation idea. It is not currently evidenced as a commerce backend or SENSE's canonical store. |
| `Solvanix/STEAM_Forge` / `Solvanix/Switchers_Hub` / `Solvanix/Switchers_Lab` | Static HTML entry points, old STEAM Nexus naming, ColorBloom and Flower_Classifier notebook paths (the two STEAM_Forge notebook paths have the same Git blob SHA), and a Git submodule reference to `Ali-Khateb-1/STEAM_Data_Manager`. Switchers_Lab separately points to historical `Ali-Khateb-1/STEAM-Forge`. Switchers Hub README lists further historical repository names; their present locations remain unresolved. | Retain the complete historical trail. Do not recreate, delete or overwrite legacy repositories solely because an old URL returns 404. Inspect the referenced submodule and historical branches before deciding whether to revive or replace any module. |
| `Solvanix/Shared_Resources` | 33 tracked paths, including a 127-cell flower image-classification notebook, 102-class label map, helper scripts and image assets. The helper scripts import a broad set of ML/data libraries; no reproducible packaged inference endpoint was found in the inspected tree. | Classify as a reusable experiment/data asset, not a deployed classifier. Before reuse, record dataset provenance/licensing, environment versions, model artefacts, notebook execution results and data rights. |
| `Solvanix/Data_Core` | 953 tracked paths (including HTML, TXT, PNG, notebook, PDF, JSON and DB assets); includes SolvaGrid business-model/operations material and NirdCore digitized pages. | Preserve as a separate archive/knowledge asset until its contents, source rights and data model are mapped. **Security action pending:** public `SolvaGrid_Executive_Interface.html` contains contact-like fields; Issue #1 is open and no values are reproduced here. Confirm authorization before removal or retention; rotate anything that proves to be a credential. **Rights action pending:** NirdCore page material includes a publication notice prohibiting reproduction without written permission; obtain rights clearance before copying, publishing or training on it. |
| `Solvanix/System_Gate` | The current tree contains a single HTML page with an embedded image and a Jekyll GitHub Pages workflow. | Treat as a visual/branding artifact unless further branches or history establish a real access-control product. No authentication, authorization or gateway service was verified. |
| `Solvanix/switchers-urban-sense` | A private, 170-path research/evidence archive with phase/task histories, municipal evidence, research and Maharat-to-SENSE notes. Its archive policy explicitly protects prior versions and prohibits public release of the internal archive. | Keep private and preserve history. Convert only reviewed, non-sensitive learning into product requirements; do not publish raw evidence or partner/student material. |
| `Solvanix/digital-media-capstone-review-2026` | A private 29-path editorial archive with a supplied rubric, WordPress snapshots, capstone comparisons and editorial decisions. | Keep private. Reuse only abstract workflow patterns; do not move student/project records or editorial snapshots into public SENSE repositories. |

### Immediate audit actions surfaced

1. Resolve the open `Data_Core` Issue #1 through an authorization decision and a tracked security review; do not expose the contact values in issues, logs or reports.
2. Complete a rights/provenance review of NirdCore source material before any SENSE reuse.
3. Compare the earlier `urban_symbolic_city/apps/sense-platform` implementation with `urban-sense-core/apps/sense-experience` at requirements, routes, API contracts, schemas, tests and commit-history level.
4. Reconcile the legacy STEAM Nexus submodule and repository references by immutable repository identity and historical refs; do not treat 404 as proof of deletion.
5. Verify mobile/server architecture for Pizza Hot and the commerce candidates before choosing a canonical commerce product.
6. Continue inspecting the remaining owned repositories and all organization/collaborator repositories; this addendum is not a completed ecosystem audit.

### CI note for this registry PR

The initial GitHub Actions baseline check failed only because of trailing whitespace in the two new Markdown documents. The whitespace was removed on this PR branch. The subsequent `Repository Baseline` run completed successfully on 2026-12-23. The PR remains Draft/open and has not been merged; `main` is unchanged.
