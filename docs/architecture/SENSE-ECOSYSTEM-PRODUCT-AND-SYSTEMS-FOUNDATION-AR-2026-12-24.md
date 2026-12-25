# SENSE Ecosystem — Product & Systems Foundation

**Status:** Proposed foundation / discovery baseline  
**Date:** 2026-12-24  
**Repository role:** Temporary architecture staging area pending creation/selection of the definitive SENSE repository.  
**Important:** This document defines the target ecosystem and migration controls. It does not claim that the listed capabilities are implemented or production-ready.

## 1. Product intent

SENSE is a coordinated digital ecosystem for discovering, operating, serving, and improving places, experiences, commerce, and local services. It serves multiple independent actors through connected products and shared platform capabilities.

The ecosystem must be designed as real software and operating systems—not as a collection of course notes, methodology folders, or generic "mindset" documents. Research and learning may inform requirements, but product domains, user jobs, data, workflows, and measurable outcomes determine the architecture.

## 2. Actor surfaces

1. **Visitor / traveller:** discover destinations, places, stories, routes, experiences, events, products; build plans; submit enquiries or requests; manage saved items and preferences; receive accessible guidance.
2. **Registered user / customer:** profile, consent, preferences, history, requests, orders, notifications, support, privacy controls.
3. **Provider / merchant / operator:** onboarding, verification, service and product catalogue, availability declarations, enquiries, orders, fulfilment, customer communication, settlements and performance.
4. **Local authority / destination organisation:** destination profile, assets, initiatives, approved public information, service coordination, issue intake where authorized, aggregated indicators and reporting.
5. **SENSE operations:** portfolio administration, tenant and partner management, content governance, support, finance, contracts, campaigns, product configuration, audit and operational intelligence.
6. **Platform administrators and auditors:** identity lifecycle, access policy, security, data governance, observability, incident response and compliance evidence.

Each surface must have explicit role-based and resource-level permissions. Shared identity must not imply shared access to every actor's data.

## 3. Product and capability domains

- **Identity & Access:** authentication, profiles, organisations, memberships, roles, permissions, consent, sessions and audit events.
- **Destinations & Places:** destination records, geospatial entities, opening information, accessibility attributes, media, provenance, verification and local governance.
- **Discovery & Planning:** search, recommendations, maps, routes, saved items, itinerary planning and contextual assistance.
- **Experiences & Tours:** experience catalogue, schedules, capacity declarations, provider participation, requests, operational checklists, guest journey and feedback.
- **Commerce:** products, variants, pricing rules, inventory declarations, carts, orders, fulfilment, returns, invoices and payment-provider boundaries.
- **Events:** event lifecycle, venues, programmes, suppliers, registrations, attendance, sponsorship, budgets, safety and closeout.
- **Provider Operations:** onboarding, verification, service management, leads, enquiries, bookings where integrated, fulfilment and reporting.
- **CRM & Growth:** contacts, organisations, consent-aware communication, campaigns, attribution, pipeline, partnerships and retention.
- **Finance & Administration:** budgets, cost centres, invoices, receivables, payables, subscriptions, settlements and management reporting.
- **AI & Automation:** scoped assistants and agents, retrieval sources, tool permissions, approval gates, traceability, evaluation and human escalation.
- **Content & Media:** editorial workflows, multilingual content, rights and releases, asset metadata, storytelling and publication governance.
- **Analytics & Impact:** event instrumentation, trusted metrics, operational dashboards, data quality, impact measures and export controls.
- **Platform & Integrations:** APIs, webhooks, queues, scheduled jobs, external providers, observability, security, backups and deployment.

## 4. Architecture principles

1. Start with a modular, testable architecture; do not split into microservices without demonstrated scaling, isolation, or deployment needs.
2. Define domain boundaries and ownership before sharing database tables or business logic.
3. Treat the database schema, migrations, API contracts and event definitions as versioned product assets.
4. Separate operational records from analytics projections; define lineage and retention.
5. Make integrations replaceable. Payment, maps, identity, messaging, AI models and analytics providers must sit behind explicit adapters.
6. AI agents receive least-privilege tools, scoped retrieval, auditable actions, rate limits and human approval for consequential operations.
7. Never represent enquiry, quote, request, tentative availability, confirmed booking, payment authorization, captured payment, or recognized revenue as interchangeable states.
8. All actor-facing experiences must support responsive mobile and desktop layouts, Arabic RTL and English LTR, keyboard operation, screen readers, sufficient contrast, clear errors and accessible alternatives.
9. Security, privacy, consent, data minimization, backup and recovery are baseline requirements—not later enhancements.
10. No production claim without deployed evidence, operational ownership, monitoring, support and acceptance tests.

## 5. Shared data foundations

Initial entity families to model and validate:
- Person, Account, Profile, Organisation, Membership, Role, Permission, Consent, Session.
- Destination, Place, GeoFeature, Route, AccessibilityFeature, MediaAsset, Story, Source, VerificationRecord.
- Provider, ProviderService, Experience, Schedule, CapacityDeclaration, Enquiry, Booking, Attendance, Feedback.
- Product, Variant, Price, InventorySnapshot, Cart, Order, Fulfilment, Invoice, PaymentIntent, PaymentTransaction, Refund.
- Event, Venue, ProgrammeItem, Supplier, Registration, Ticket, Sponsor, Budget, Incident, Closeout.
- Contact, Lead, Opportunity, Campaign, Communication, Partnership.
- LedgerAccount, CostCentre, Budget, FinancialDocument, Subscription, Settlement.
- AI Assistant, AgentRun, KnowledgeSource, ToolGrant, Approval, Evaluation, AuditEvent.
- MetricDefinition, EventRecord, Aggregate, DataQualityIssue, Report.

This is a candidate vocabulary, not an approved final schema. Each entity requires ownership, lifecycle, identifiers, privacy classification, retention, relationships and migration strategy before implementation.

## 6. Experience and interface requirements

- Separate dashboards for visitor, provider, local authority, and SENSE operations; do not create one universal dashboard with hidden tabs as a substitute for permissions.
- Build a shared design system with accessible components, RTL/LTR behavior, responsive breakpoints, localization and consistent interaction patterns.
- Provide low-bandwidth and resilient states where practical: loading, empty, offline, retry, partial failure and save-draft.
- Clearly label verified, provider-declared, estimated, pending-review and unavailable information.
- Accessibility is part of acceptance criteria for every surface and workflow.

## 7. Delivery and evidence states

Every capability must carry one explicit state:
- Idea
- Discovery
- Specified
- Designed
- Implemented
- Tested
- Accepted
- Deployed
- Operational

A document or mockup does not count as implementation. A passing unit test does not prove production readiness. Each feature must link to its requirements, code, tests, data migrations, security review and deployment evidence as applicable.

## 8. Repository consolidation strategy

The current GitHub inventory shows multiple candidate repositories and existing product assets. No repository should be emptied or deleted as part of this foundation step.

Migration sequence:
1. Inventory every accessible repository, default branch, visibility, size, codebase, assets, databases, migrations, workflows, issues, PRs, licences and deployment references.
2. Classify each path as reusable source, historical evidence, duplicate, generated artifact, secret-bearing/high-risk, or unresolved.
3. Map each source to a target domain and record provenance, licence, owner, dependencies and migration tests.
4. Select the definitive repository only after comparing existing candidates and confirming ownership, visibility and access requirements.
5. Create a migration branch and move a bounded vertical slice with history where feasible.
6. Run build, test, migration, accessibility, security and deployment checks.
7. Switch development only after explicit acceptance; retain old repositories intact and read-only/archive only after a separately approved cutover.

## 9. Initial vertical slice proposal

The first end-to-end slice should prove shared foundations without pretending to launch the whole ecosystem:

**Destination & Place → Discovery → Visitor plan → Provider enquiry → Operations review → auditable status and analytics event.**

Acceptance must include:
- distinct visitor/provider/operator permissions;
- RTL Arabic and LTR English;
- responsive mobile and desktop;
- keyboard and screen-reader checks;
- provenance and verification labels;
- no false live-availability, booking or payment claims;
- automated tests and a reproducible local setup.

## 10. Open decisions — do not silently assume

- Definitive repository name and whether an existing repository should be promoted or a new one created.
- Monorepo versus a small number of bounded repositories after codebase inspection.
- Public/private visibility and organisation ownership.
- Canonical identity provider and tenant model.
- Primary database and migration ownership.
- Payment, maps, messaging, hosting and AI providers.
- Initial product slice and pilot geography.
- Data residency, retention and backup requirements.

## 11. Immediate next actions

1. Complete repository-by-repository inventory across all accessible personal and organisation repositories.
2. Inspect the existing `sense-hub` codebase and `urban-sense-core` apps, schemas, migrations and workflows; compare them with the small `sense-experience-platform` repository and all other product repositories.
3. Produce a source-to-target migration matrix with confidence and risk levels.
4. Only then propose the definitive repository and implementation plan for approval.

---
This foundation is intentionally conservative: comprehensive in scope, explicit about unknowns, and evidence-led about what exists.
