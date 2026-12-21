# SENSE Commerce Operations — Implementation Roadmap

**Status:** Proposed implementation plan; no production implementation is claimed.  
**Parent specification:** [Product & Publishing Operations Spec](./PRODUCT-AND-PUBLISHING-OPERATIONS-SPEC.md)  
**Market discovery input:** Shatha Market operations-supervisor vacancy shared by the project owner. This is a market signal only, not evidence of the retailer's internal systems.

## Product charter

Build a reusable commerce operations layer serving:
1. SENSE-owned products and services (initial case: Biogas).
2. External providers and suppliers, with tenant-scoped ownership.
3. SENSE-operated storefronts and, later, multi-branch or multi-location operators.

The storefront is a public channel; the operational system is the source of truth for catalog governance, publication, availability, fulfilment, service and audit history.

## Non-negotiable publication protocol

- Saving, importing, AI drafting, provider submission, approval, and scheduling must never make a listing public.
- The lifecycle is `draft → in_review → ready_to_publish → pending_explicit_publish → published`.
- The final transition requires a deliberate human action labelled **Publish now**, server-side authorization, a confirmation step, and an audit event.
- Providers may prepare and submit their own listings but cannot publish them unless a separately granted SENSE permission explicitly allows it.
- SENSE-owned products cannot be reassigned to provider ownership through provider workflows.
- Private preview/edit URLs require authentication and authorization; public endpoints, search, sitemap, feeds and caches must exclude unpublished records.
- Unpublish/pause must take effect across all public discovery surfaces and be auditable.
- AI may draft, check and recommend; it cannot approve readiness or publish.

## Work packages and exit criteria

### WP0 — Platform and repository discovery
- Identify the actual commerce/store platform, connected site, repository, authentication model, current product schema and deployment path.
- Inventory existing product, order, payment, media and user-role capabilities.
- Document confirmed facts separately from assumptions.
- Exit: target platform and integration boundary approved; no live write until target account/site is unambiguous.

### WP1 — Domain model and ownership
- Define Product, ProductProfile, Provider/Tenant, SENSE-owned catalog, MediaAsset, Package/Variant, PriceOffer, Availability, Location/Branch, Review, PublicationEvent and AuditEvent.
- Enforce ownership scope and immutable owner type where required.
- Keep tenant data and financial records isolated.
- Exit: schema and permission matrix reviewed; cross-tenant negative tests pass.

### WP2 — Draft profile and editorial workflow
- Build create/edit/save-draft, completeness checklist, evidence/source fields, image rights and accessible alt text.
- Build private authenticated preview distinct from public product URL.
- Support review comments, request-changes, approve-readiness and reject.
- Exit: save never changes public visibility; preview is inaccessible to unauthorized users.

### WP3 — Explicit publication gate
- Implement server-side publish authorization and confirmation.
- Add idempotency, concurrency/version checks, audit trail, and safe rollback/unpublish.
- Test direct API calls, public slug, search, sitemap, feeds, cache and social preview while unpublished.
- Exit: only authorized human publish action exposes the product; all bypass attempts fail.

### WP4 — SENSE-owned Biogas pilot profile
- Create the Biogas record under SENSE ownership as a private draft.
- Populate only source-verified facts; mark unknowns as unknown and proposed claims as unverified.
- Add gallery only when image provenance/usage rights are known.
- Default to request-a-quote / request-information until checkout, installation, fulfilment and support commitments are confirmed.
- Exit: owner-approved private profile and internal preview; no public release until explicit approval.

### WP5 — Provider onboarding and scoped catalog
- Provider registration/invitation, organization profile, own-listing management and submission.
- SENSE review queue and explicit publisher role.
- Exit: provider A cannot read or alter provider B or SENSE-owned records; provider save/submit never publishes.

### WP6 — Commerce operations
Deliver incrementally:
1. Catalog quality and bulk update controls.
2. Price/offer versioning and approval.
3. Branch/location availability and stock/capacity.
4. Order intake, preparation, substitutions, packing and dispatch.
5. Delivery status, exception handling and proof of completion where appropriate.
6. Customer cases, complaints, escalation and refunds under separate permissions.
7. Operational dashboard and service-level analytics.

Do not infer that all workflows apply to every product category; quote-led Biogas sales may not need retail checkout.

### WP7 — AI operational assistants
- Catalog enrichment assistant; price/offer anomaly assistant; order exception assistant; delivery exception assistant; customer-support drafting assistant.
- Each action has a proposed/approved/executed distinction and actor attribution.
- No autonomous publication, refunds, sensitive price changes or financial commitments.
- Exit: tool permissions and approval boundaries tested.

### WP8 — Quality, accessibility and release
- Arabic RTL and English LTR; mixed-direction identifiers and prices.
- Responsive checks at 320, 360, 390, 768, 1024 and 1440 CSS px.
- WCAG 2.2 AA baseline: keyboard, focus, screen-reader names, alt text, captions/transcripts, reduced motion and non-drag alternatives.
- Security: authentication, authorization, tenant isolation, rate limits, input validation, audit retention, secret management and privacy review.
- Exit: automated and manual tests pass; release approved by product owner.

## Market learning: Shatha Market
The vacancy describes work around product/price/offer updates, electronic orders, order preparation, delivery coordination and customer complaints. Use these as interview/discovery prompts and workflow hypotheses. Do not claim knowledge of Shatha Market's software, integrations, data model, or actual operating procedures without direct evidence.

## Initial delivery sequence
1. Complete WP0 read-only platform discovery.
2. Implement WP1–WP3 in a feature branch with tests.
3. Create Biogas as a private SENSE-owned draft in the confirmed store/platform.
4. Validate preview and publication gate with negative tests.
5. Add provider workflow only after ownership and permissions are proven.
6. Expand to operations modules based on validated user needs.

## Release safeguards
- No production deployment, live product creation, public listing, payment activation, or customer notification without explicit user approval.
- Never commit passwords, tokens, customer personal data or confidential supplier contracts.
- Keep requirements, implementation status, test evidence, unresolved questions and decisions updated in GitHub.
