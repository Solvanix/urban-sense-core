# SENSE — Digital Product Portfolio & Consolidation Plan
**Status:** Strategic working document — proposal for review  
**Date:** 2026-12-20  
**Canonical governance repository:** `Solvanix/urban-sense-core`

## 1. Executive direction

SENSE is the umbrella brand and product system for a portfolio of independent, interoperable digital products. It is not one monolithic application and it is not a rebrand that automatically absorbs every repository. Product ownership, data ownership, deployment, privacy, commercial responsibility, and operational readiness must be explicit for every product.

**North star:** turn local knowledge, places, services, businesses, stories, and community capabilities into discoverable, accessible, bookable or actionable experiences — with evidence, human accountability, and measurable outcomes.

The first proving ground for SENSE Explore is Al-Eizariya. Do not describe the pilot as a nationwide deployment. Other cities and sectors are expansion candidates only after validated pilots.

## 2. Proposed product portfolio

| Product | User / buyer | Core job | Initial release boundary |
|---|---|---|---|
| **SENSE Explore** | Visitors, residents, guides, municipalities | Discover destinations, stories, routes, and verified visitor information | Al-Eizariya destination experience; route/day planner; source and verification labels |
| **SENSE Go** | Visitors and local users | Carry plans and place information on mobile | Mobile companion, saved plans, accessible navigation cues; offline capability only where tested |
| **SENSE Tourism Operations** | Tourism operators, municipalities, destination managers | Coordinate providers, experiences, enquiries, referrals, readiness, and field operations | Human-coordinated enquiry/referral workflow; no claim of instant booking or payment |
| **SENSE Data Studio** | SENSE editors, reviewers, destination managers | Govern canonical places, stories, routes, providers, experiences, products, media, evidence, and publication | Role-scoped editorial workspace; provenance, review status, change history |
| **SENSE Passport** | Local tourism providers and community enterprises | Assess readiness, identify gaps, and track improvement | Consent-led draft, seven-lens readiness, evidence and human review; not a certification |
| **SENSE Commerce** | Local producers, merchants, customers | Discover and purchase approved products | Separate commerce identity, catalogue, inventory, order and payment system; activate only with operational partner and secure backend |
| **SENSE City** | Municipalities and residents | Report, triage, and resolve civic issues; understand local indicators | Separate application, database, roles, retention and municipal agreements |
| **SENSE Access** | Disabled people, older people, caregivers, all visitors | Understand access conditions and request suitable support | Optional functional preferences; verified, provider-reported, visitor-reported, unknown, and re-check statuses |
| **SENSE AI** | Visitors, providers, editors, operators | Assist discovery, planning, drafting, analysis, and service navigation | Grounded assistant with citations/provenance; human approval for publication, verification, transactions, and consequential actions |
| **SENSE Studio** | Creators, destinations, local businesses | Turn place knowledge into stories, media, campaigns, and interactive experiences | Editorial production workflow and reusable story packages; rights and consent tracked |
| **SENSE Learn** | Schools, youth, educators, community groups | Deliver STEAM, sustainability, and place-based learning | Learning modules and project challenges; keep learner records separate and minimized |
| **SENSE Insights** | SENSE operators and approved partners | Measure product use, destination readiness, referrals, and outcomes | Aggregated analytics with event definitions; no conversion of impressions/clicks into revenue claims |

The products above are portfolio definitions, not a claim that every product is implemented. Prioritize only the first three releases in section 7.

## 3. Shared platform capabilities

Build shared capabilities as governed services or packages only where reuse is real:

- **Identity and access:** separate tenant/organization boundaries, least privilege, role-based access, audit events. Do not create one global user table that exposes one product's records to another.
- **Canonical catalogue:** stable IDs for places, routes, stories, providers, experiences, products, media, evidence, and source records. Each record has an owner, provenance, status, timestamps, and review history.
- **Consent and privacy:** purpose-specific consent, data minimization, retention and deletion rules, export/correction path, and clear controller/operator responsibility.
- **Accessibility and localization:** Arabic-first RTL with complete English LTR support; WCAG 2.2 AA target; keyboard, screen-reader, contrast, reduced motion, captions, plain language, and evidence-based access information.
- **Workflow and audit:** draft → submitted → review → approved/rejected → published/withdrawn; AI may suggest, never self-approve.
- **Notifications:** opt-in, purpose-limited, channel-specific, and auditable.
- **Payments and orders:** isolated commerce domain; never treat a local cart or external checkout link as a completed order/payment.
- **Analytics:** define impressions, views, clicks, enquiries, referrals, confirmed bookings, paid orders, refunds, and outcomes separately. Never infer revenue from engagement.
- **AI gateway:** retrieval from approved sources, visible source freshness, uncertainty, escalation to a person, and no autonomous publication or financial action.
- **Integration contracts:** versioned APIs/events; explicit data-sharing agreements; no direct cross-database reads.

## 4. Repository and asset disposition

### Canonical product governance
- `Solvanix/urban-sense-core`: canonical governance and active SENSE product workspace. Keep independent apps and data boundaries.
- `Solvanix/sense-hub`: evaluate as corporate/commerce shell and integration reference. Do not make it a second canonical SENSE backend until its role and Shopify source-of-truth contract are confirmed.
- `Solvanix/urban_symbolic_city`: retain the original Urban Symbolic City public site and its SENSE integration branch/app as a distinct deployment context until code lineage, operational ownership, and production configuration are compared.
- `Urbantana/Beacon`: treat as a separate PalTur codebase and technical asset, not as SENSE production. Conduct code, data, auth, licensing, deployment, and feature-lineage review before any selective reuse.
- `Urbantana/-symbolic-city`: keep as the municipal field-experiment product/PoC. Reuse concepts and independently validated components; do not merge civic records into tourism records.
- `Urbantana/blue_print`, `Urban-Rise/Smart-Store`, `Urban-Rise/website`, `Quotacode/website`, `MABAVira/Civibot`: classify as related portfolio/partner assets pending full technical and deployment audit. Do not relabel them SENSE products merely because they share ownership or themes.
- `pizza-hot-ps/store`: Pizza Hot operational candidate; currently documented as static/localStorage. Keep outside SENSE tourism data and do not accept real customer data until secure backend, authentication, privacy and order operations pass review.
- `Solvanix/urban-sense-core/apps/pizza-hot`: demo/reference implementation only, not an order system.
- `Solvanix/pizza_hot`: archive/reference candidate; no new feature work until canonical Pizza Hot source is chosen.
- `Solvanix/sense-ecommerce-migration`: preserve as migration snapshot; inspect lineage and secrets history before any restore or import.
- `Solvanix/Product_Store`: legacy storefront candidate; compare with SENSE Commerce and migration snapshot before deciding archive or reuse.
- `Solvanix/sense-experience-platform`: classify only after full contents/history audit; do not infer completion from repository existence.
- `Solvanix/Data_Core`, `Shared_Resources`, `System_Gate`, `STEAM_Forge`, `Switchers_Lab`, `Switchers_Hub`, `digital-media-capstone-review-2026`: classify as shared tooling, education, archive, or personal/portfolio assets after source review. Promote only reusable, licensed, tested components into SENSE.
- `Solvanix/switchers-urban-sense`: private internal archive/reference for Switchers work; preserve privacy and do not publish it.

### Disposition vocabulary
Every repository must receive exactly one current classification: **canonical**, **active product**, **integration candidate**, **reference/archive**, **separate business**, **education/personal**, or **retire after owner approval**. No repository is deleted, transferred, made public/private, or merged as part of this plan.

## 5. Product boundaries and data ownership

1. SENSE Explore and Tourism Operations may share approved catalogue entities through APIs, but visitor enquiries and provider business records remain access-controlled.
2. SENSE City is a separate civic product. Complaints, attachments, resident identities, municipal case records, and SLA data must never be visible to tourism users or providers.
3. SENSE Commerce owns its catalogue, inventory, cart, orders, payments, refunds, tax and fulfilment records. A tourism experience referral is not a commerce order.
4. Pizza Hot remains a separate merchant and data domain. No shared customer database or automatic cross-selling without explicit consent and a documented purpose.
5. SENSE Passport stores provider-submitted readiness information and evidence with purpose-specific consent. Scores guide improvement; they are not certification, ranking, or publication permission.
6. Accessibility data describes physical/service conditions, not medical diagnoses. Store only optional functional needs and access facts necessary to support the visit.
7. SENSE Learn keeps minors' and learners' records separate, minimized, access-restricted, and subject to appropriate safeguarding.
8. Every AI output that could affect a person's access, eligibility, reputation, money, or publication must be reviewable and appealable by a human.

## 6. Corrections and controls

- Replace claims such as "live", "verified", "available", "booked", "paid", "municipal result", or "AI-powered" with precise status labels supported by actual integrations and evidence.
- Use the status vocabulary: `draft`, `submitted`, `under_review`, `provider_reported`, `visitor_reported`, `verified`, `unknown`, `needs_recheck`, `published`, `withdrawn`.
- A public listing requires owner/partner consent, editorial review, source attribution, and a last-checked date.
- A booking is confirmed only by a real provider/system confirmation. A request or referral is not a booking.
- Revenue is recognized only from reconciled paid orders or contracted income, not forecasts, impressions, or enquiries.
- No AI-generated access claim, provider badge, certification, review, or public listing without human review and supporting evidence.
- Keep secrets out of repositories; rotate any exposed credentials, remove public history exposure where possible, and use managed secret storage.
- Run isolated checks per app; a successful monorepo documentation check is not a runtime release.
- Require backup/restore verification, monitoring, incident response, and named operational owner before production launch.

## 7. Delivery sequence

### Phase 0 — Inventory and truth baseline
- Complete repository, branch, deployment, domain, app, database, integration, ownership, license, and secrets-history inventory.
- Map all duplicate product code and determine lineage.
- Record current tests, CI status, runtime status, and real users/data for each product.
- Produce an approved canonical-source register; no destructive cleanup during discovery.

### Phase 1 — SENSE Explore MVP (Al-Eizariya)
- Complete destination catalogue, stories, routes, practical visitor information, and evidence/provenance.
- Complete accessible route/venue facts with explicit confidence and verification status.
- Connect Tourism Operations enquiry/referral workflow with human coordination.
- Complete bilingual content and mobile experience.
- Publish only approved content; no instant-booking or payment claim.
- Measure discovery-to-enquiry funnel and field outcomes with baseline and methodology.

### Phase 2 — Provider growth and operations
- Wire SENSE Passport UI to its durable backend after PR review and migration safety checks.
- Add gap actions, evidence upload/review, reassessment, provider profile improvement requests, and audit trail.
- Launch Tourism Operations and Data Studio with least-privilege roles.
- Pilot with a small, consented provider cohort.

### Phase 3 — Commerce and creator products
- Select one canonical SENSE Commerce codebase and one commerce source of truth.
- Add secure backend, merchant roles, inventory, orders, refunds, fulfilment and payments only after partner/legal/operational readiness.
- Add SENSE Studio story/campaign workflow and approved creator/rights management.

### Phase 4 — Replication and intelligent services
- Replicate the destination model to other places only after the Al-Eizariya pilot meets agreed criteria.
- Add SENSE City only under separate municipal agreements and isolated infrastructure.
- Add AI agents for grounded itinerary planning, provider support, editorial assistance and analytics with human approval gates.
- Consider SaaS licensing only after repeatable onboarding, support, security and unit economics are demonstrated.

## 8. First commercial model

Start with transparent, low-risk revenue paths:
- Destination setup and digitization service.
- Monthly operations and content-maintenance subscription for destinations/municipalities.
- Provider onboarding and improvement services, with transparent fees and no pay-to-verify.
- Qualified referral fees only under written partner terms and clear user disclosure.
- Content production, interactive experiences, and campaign packages.
- Later: commerce commission or SaaS subscription after secure transaction operations exist.

Do not charge for a verified accessibility status, sell ranking position as verification, or promise bookings before provider confirmation. Publish pricing and refund/cancellation terms before accepting money.

## 9. Product scorecard

Each product must have:
- Named product owner and operational owner.
- Defined primary user and buyer.
- Problem statement and measurable outcome.
- Canonical repository, deployment, domain, database, and data controller.
- Feature status: implemented, tested, deployed, operational, or planned.
- Security/privacy/accessibility review.
- Revenue model and cost-to-serve assumptions.
- Support and incident process.
- Launch/stop criteria.

Core metrics:
- Discovery: qualified destination views, route saves, plan completion.
- Operations: provider response time, enquiry resolution, referral completion.
- Provider growth: profile completeness, evidence accepted, gap actions completed.
- Accessibility: percentage of listings with dated access facts; re-check completion; reported access issues resolved.
- Commerce: paid orders, refunds, fulfilment time, contribution margin — only when live.
- Quality: error rate, uptime, accessibility defects, unresolved security findings.
- Impact: field-measured outcomes with baseline, sample, period, and method disclosed.

## 10. Decisions still required before irreversible action

- Confirm legal entity/contracting party and data-controller roles for each service.
- Confirm canonical SENSE Commerce source and merchant/payment operator.
- Confirm whether PalTur/Beacon is a separate product, a licensed asset, or a source for selective components.
- Confirm which legacy repositories may be archived after preserving tags/backups.
- Approve production hosting, domains, retention periods, privacy notices, provider terms, and support commitments.
- Approve any transfer, deletion, merge, public/private change, migration, or deployment separately.

## 11. Immediate implementation backlog

1. Build a repository-to-product register with canonical/duplicate/archive decisions.
2. Compare SENSE code lineage across `urban-sense-core`, `urban_symbolic_city/apps/sense-platform`, `sense-hub`, and `sense-experience-platform`.
3. Compare PalTur/Beacon modules and data model against SENSE without importing user or provider data.
4. Reconcile PRs #23, #24, #26, and #27; run checks against current heads and document blockers.
5. Review security history and exposed credential references; never print secret values.
6. Complete Data Studio and Tourism Operations contracts before changing production schemas.
7. Wire Passport only after reviewing migration order, consent, backup, and rollback.
8. Complete end-to-end Arabic/English and WCAG 2.2 AA testing for Explore.
9. Create a real operational pilot with named destination/provider contacts and measured baselines.
10. Defer new product repositories until architecture and canonical ownership are approved.

---
**Decision rule:** SENSE is the umbrella. Products remain independent where their users, legal duties, data, security, or commercial operations differ. Consolidate duplicated code only after lineage and tests prove it is safe. Preserve history; never confuse a proposal, a prototype, a deployed app, and an operating service.
