# SENSE Source of Truth & Product Boundaries

**Status:** Architecture proposal / implementation planning artifact  
**Baseline reviewed:** `hardening/sense-experience-release-candidate-2026-12` and previously inspected `main` files in `Solvanix/sense-hub`.  
**Important:** This document does not assert that the reviewed branch is deployed, that its migrations are applied, or that any external commerce provider is connected.

## 1. Decisions

1. SENSE owns its product identity, canonical identifiers, business rules, approval workflow, and customer experience.
2. Shopify is **not** a required platform or the canonical data store. The existing Shopify adapter in SENSE Hub is an optional integration boundary only. Keep it isolated until actual usage and value are demonstrated; do not add a dependency, subscription, migration, or data transfer because the adapter exists.
3. WordPress is an editorial/publishing surface, not the canonical operational database.
4. SENSE Experience is the strongest currently inspected foundation for tourism-provider review and evidence workflows. SENSE Hub contains a separate account/provider-draft and commerce API foundation. Do not merge their databases or duplicate provider identities until an explicit contract is designed.
5. Pizza Hot remains a focused storefront prototype. Its browser-local cart and WhatsApp handoff are not a central order-management system.
6. AI may draft, classify, summarize, and recommend. It must not verify claims, approve providers, publish listings, promise live availability, or confirm orders without an authorized human/system event.
7. No production schema changes, data migration, deployment, or merge are authorized by this document.

## 2. Canonical ownership proposal

| Domain entity | Canonical owner to build | Existing evidence reviewed | Current status / boundary |
|---|---|---|---|
| Destination/place | SENSE Experience domain | Destination-place contract work exists on a feature branch; not proven on main or production | Proposed owner; reconcile branch and migration history first |
| Tourism experience | SENSE Experience domain | Public-site sample experiences and local Experience Studio draft | Prototype content; local drafts are not published records |
| Provider identity | Shared SENSE identity contract, implemented first in Experience | Experience interest/claim/reviewer tables; Hub provider drafts are separate | No unified identity or cross-app lifecycle proven |
| Provider claims/evidence | SENSE Experience | Claim, evidence, review-decision and audit schema families inspected | Strongest existing verification foundation; production migration state unknown |
| Product/catalog item | SENSE Commerce Core | Hub reads catalog through a Shopify adapter; no unified SENSE-owned catalog proven in inspected schema | Canonical SENSE catalog still to be designed |
| Cart | SENSE Commerce Core | Hub cart API delegates to Shopify Storefront; Pizza Hot stores cart in localStorage | Keep storefront state separate from order records |
| Order | SENSE Commerce Core | No complete central order lifecycle established in inspected files | Not yet proven implemented |
| Inventory/availability | SENSE Commerce Core | No complete central inventory source established in inspected files | Must not be inferred from storefront/cart data |
| Editorial article/media | WordPress editorial layer, with SENSE IDs and source metadata | Multiple WordPress sites and editorial pages were inspected | WordPress remains a publishing destination, not operational truth |
| Consent/audit | Domain service with versioned consent and append-only audit events | Existing consent fields and audit structures are partial | Extend only after contract and migration reconciliation |

## 3. Data flow and trust boundaries

```text
SENSE Experience / SENSE Commerce domain services
        | canonical IDs, permissions, evidence, status
        v
SENSE API layer
        | approved public projections only
        +------> SENSE Discover / SENSE Go
        +------> SENSE Partner / SENSE Admin
        +------> WordPress publishing adapter
        +------> Optional external commerce/payment/shipping adapters

AI assistants: read approved projections; produce drafts and suggestions.
Human reviewers / authorized operations: approve, reject, publish, reconcile.
```

External systems (including Shopify, WordPress, payment gateways, delivery providers, and accounting systems) are replaceable adapters. They must not silently become the owner of SENSE identifiers, provider verification, tourism claims, or consent records.

## 4. Provider lifecycle contract

Recommended lifecycle (to be implemented and tested, not assumed live):

`private_draft -> submitted -> in_review -> needs_information | approved | rejected -> published`

Rules:
- A provider's private draft is never public by default.
- Processing consent, human-review consent, and public-listing consent are distinct, purpose-specific choices.
- Store the consent notice version, purpose, timestamp, actor/session reference, and withdrawal event.
- Public listing consent is not provider verification.
- Every material claim (accessibility, safety, certification, sustainability, availability) has a source, evidence state, reviewer decision, and review date.
- Unknown means unknown. Missing evidence must never be rendered as verified or accessible.
- Publishing is a separate, explicit authorized action; AI cannot publish.
- Public API projections exclude private contact details, reviewer notes, internal risk flags, and unnecessary personal data.

## 5. Commerce lifecycle contract

Recommended SENSE-owned entities:
- `catalog_item`: stable SENSE ID, owner type (SENSE or provider), title, description, category, media references, publication state.
- `offer`: catalog item, seller, price/currency, validity window, terms.
- `inventory_record`: item/variant, location, quantity or availability state, source and last-updated time.
- `cart`: customer/session, lines, currency, expiry.
- `order`: immutable order ID, customer reference, seller, totals, status, timestamps.
- `order_line`: item snapshot, quantity, price and tax/fee snapshot.
- `fulfilment`: delivery/pickup method, status, provider reference and exception history.
- `payment_reference`: gateway token/reference and status only; never store raw card data.
- `audit_event`: actor, action, entity, timestamp, correlation ID and safe details.

Recommended order states:
`draft -> pending_confirmation -> confirmed -> preparing -> ready_for_fulfilment -> fulfilled`
with explicit `cancelled`, `rejected`, `refunded`, and `exception` transitions governed by permissions and payment/refund rules.

A WhatsApp message is an external handoff, not proof that an order was accepted, paid, or fulfilled.

## 6. Publication contract

Use a reviewable pipeline:
`draft -> in_review -> ready_to_publish -> approved_for_publication -> published -> archived`

Each publication must record:
- canonical SENSE entity ID and entity version;
- destination/channel and external reference;
- approving actor and timestamp;
- published payload version and result;
- last synchronization status and any error.

WordPress may display approved public projections and editorial content. It must not silently overwrite canonical provider, product, inventory, or verification records.

## 7. Accessibility and responsive release gates

Every public and operational screen must be tested at narrow mobile and desktop widths. Required checks:
- semantic landmarks, logical heading order, labels and accessible names;
- full keyboard operation, visible focus, skip link, no keyboard traps;
- screen-reader checks for forms, errors, dialogs, status changes and navigation;
- text resizing/reflow, contrast, reduced motion, touch target sizing;
- Arabic RTL and mixed Arabic/English content;
- clear distinction between verified, community-reviewed, provider-stated and unverified information;
- accessibility claims for real places require dated evidence and human review.

The existing accessibility controls and access-planning UI are a useful foundation, not proof of WCAG conformance. Record test results per route before release.

## 8. Implementation sequence

1. Inventory all relevant branches, migrations, deployments, and data stores; identify the actual active baseline.
2. Reconcile duplicate migration indices and CI workflows before any schema work.
3. Agree stable IDs and contracts for provider, destination, experience, catalog item, claim/evidence, and publication.
4. Add versioned consent and audit semantics; write migration and rollback plans only after database inventory.
5. Implement one vertical slice: provider submission -> human review -> approved public projection.
6. Implement one commerce slice: SENSE-owned catalog item -> offer -> cart -> order -> fulfilment, initially without requiring Shopify.
7. Connect WordPress and optional external services through replaceable adapters.
8. Run automated checks plus manual mobile, keyboard, and screen-reader tests; only then consider a release.

## 9. Explicit non-goals for this phase

- No Shopify adoption, subscription, or migration.
- No forced WordPress consolidation or site retirement.
- No merging SENSE Hub and SENSE Experience databases.
- No production database migration or deployment.
- No claim that sample tourism experiences, provider records, inventory, payment, or orders are live.
- No AI auto-approval or auto-publication.

## 10. Evidence reviewed and limitations

Reviewed code includes SENSE Hub commerce/provider/publication routers, Shopify adapter and inspected Drizzle schema; SENSE Experience provider/claim/review schema families and selected public-site, onboarding, experience-studio, access-planner, accessibility-control and routing files; and Pizza Hot's storefront cart script.

This is a bounded code review, not a complete repository audit. It does not establish production deployment, live database contents, active external credentials, full test coverage, or conformance certification. Revalidate all branch names and file contents before implementation.
