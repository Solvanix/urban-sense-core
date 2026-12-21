# SENSE Commerce Operations — Product & Publishing Lifecycle

**Status:** Product requirements draft; implementation not yet verified.  
**Scope:** Reusable commerce operations for SENSE-owned products and external provider listings.  
**Evidence note:** The Shatha Market operations-supervisor vacancy shared by the project owner is treated as a market signal for operational needs, not evidence about that company's internal software or processes.

## 1. Product intent

SENSE Commerce Operations is an operating layer for commerce, not merely a storefront. It should connect product data, offers, stock/availability, branches or fulfilment locations, orders, delivery, customer support, and operational reporting.

The product must support both:
- **SENSE-owned inventory:** products owned or controlled by SENSE as the platform operator. The Biogas offering belongs to this track.
- **Provider-submitted listings:** products or services prepared by an external supplier/provider and managed under provider-specific permissions.

These tracks share workflow capabilities but must not share ownership, permissions, financial records, or approval authority by default.

## 2. Product profile and publication state machine

A product/service profile contains, where relevant:
- title, category, description, specifications and evidence/source notes;
- gallery assets with alt text and usage rights/ownership;
- variants, packages, included services and exclusions;
- price or quote-request mode, currency, tax/fee notes and effective date;
- availability, fulfilment method, service area and lead time;
- warranty, safety, compliance and support information;
- owner, creator, editor, reviewer and publisher identities.

Required lifecycle:

1. draft — private preparation; incomplete fields allowed.
2. in_review — submitted for completeness and policy checks.
3. ready_to_publish — checks passed; still private.
4. pending_explicit_publish — publication is staged and awaits a human with publish permission.
5. published — publicly discoverable only after the authorized person explicitly selects **Publish now**.
6. paused / archived — no longer publicly available, with audit history retained.

**Hard rule:** no AI agent, provider save action, import, scheduled job, or workflow transition may publish a listing automatically. Public visibility requires an explicit, attributable human publish action.

The public product URL must not be presented as live while the listing is private. A separate authenticated preview/edit URL may be available to authorized users. If a stable public slug is reserved before publication, it must resolve to a non-public unavailable state until publication is approved.

## 3. Roles and permissions

| Role | Prepare/edit | Submit for review | Approve readiness | Publish/unpublish |
|---|---:|---:|---:|---:|
| SENSE product owner | Yes | Yes | Yes | Only if granted |
| SENSE catalog editor | Yes | Yes | No by default | No by default |
| Provider owner | Own listings only | Own listings only | No | No |
| SENSE reviewer | Limited corrections | N/A | Yes | No by default |
| Authorized publisher | No by default | No | Confirm checks | Yes |
| Visitor | No | No | No | No |

Permissions must be enforced server-side, not only by hiding interface controls. Provider users must never edit SENSE-owned inventory or another provider's records.

## 4. Operational modules

- **Catalog:** product/service records, images, attributes, categories, variants and content quality.
- **Pricing and promotions:** effective-dated price/offer changes, conflict detection and approval gates.
- **Availability and locations:** stock or service capacity by branch/location, with a clear distinction between unknown and zero availability.
- **Orders and fulfilment:** order intake, picking/preparation, substitutions, packing, dispatch, delivery status and proof of completion where appropriate.
- **Customer support:** case classification, complaint history, response drafts, escalation and resolution tracking.
- **Operations dashboard:** exceptions, late orders, low availability, stale catalog data, unresolved complaints and service-level indicators.
- **AI assistance:** draft descriptions, classify issues, detect inconsistencies and recommend actions. AI suggestions remain proposals until approved by an authorized human.

## 5. SENSE-owned Biogas product track

The Biogas offering is a SENSE-owned product, not an external provider listing. It must therefore:
- be created under the SENSE owner identity and SENSE permissions;
- have its own product profile, gallery, evidence-backed specifications and package structure;
- distinguish verified specifications from proposed or unverified claims;
- support quote/request-for-information as the default sales path until a confirmed checkout and fulfilment model exists;
- remain in a private draft/review state until the SENSE-authorized publisher explicitly publishes it.

No price, capacity, performance, certification, installation claim, customer, revenue or availability may be invented. Any such field must be supported by a supplied document or confirmed by the product owner. The public product profile URL is **not yet created or verified**; create and share it only after the actual store/site and product record are confirmed.

## 6. Auditability and controls

Every material event must record actor, role, timestamp, entity, prior value, new value and reason where applicable. At minimum, log:
- create/edit/submit/review/approve/reject;
- publish/unpublish/pause/archive;
- price, offer, availability and package changes;
- order status changes, cancellations, refunds and support escalations.

Financial actions, refunds, sensitive price changes and publication require explicit permission and an auditable human decision. Never store credentials, API keys, private customer information or confidential supplier contracts in this specification or a public repository.

## 7. Accessibility, responsive design and quality gates

- Responsive layouts tested at 320, 360, 390, 768, 1024 and 1440 CSS pixels.
- Arabic RTL and English LTR, including mixed-direction product codes and prices.
- WCAG 2.2 AA baseline; keyboard access, visible focus, screen-reader labels, meaningful alt text, captions/transcripts for media, reduced motion, and non-drag alternatives.
- Avoid horizontal scrolling except for genuinely two-dimensional data, with an accessible alternative.
- Validate required fields, image rights, accessible content, pricing/availability consistency and permissions before readiness approval.
- Test that unpublished profiles cannot be discovered through public search, direct public URL, API, sitemap or cached listing feeds.

## 8. Acceptance tests

1. A provider can create and edit only its own draft listing.
2. A provider cannot publish, unpublish or alter SENSE-owned inventory.
3. SENSE Biogas is owned by SENSE and cannot be reassigned to a provider through ordinary listing workflows.
4. Saving a profile never makes it public.
5. ready_to_publish and pending_explicit_publish remain private.
6. Only an authorized human action changes visibility to published.
7. The publish event records the acting user and timestamp.
8. Paused/archived items disappear from public discovery while their audit history remains.
9. AI-generated text and image suggestions are marked as drafts and never publish automatically.
10. Price, availability, order, refund and complaint actions enforce role permissions.
11. Public endpoints, search indexes and feeds exclude all unpublished records.
12. The core workflow is operable with keyboard and screen reader and passes the responsive viewport checks.

## 9. Implementation sequence

1. Inspect the actual store platform, connected site identity, existing catalog and authentication model.
2. Model ownership, roles, product records and lifecycle states.
3. Implement private preview and explicit publish authorization.
4. Add the SENSE-owned Biogas draft profile using only verified source material.
5. Add provider onboarding and provider-scoped drafts.
6. Add operational modules incrementally: catalog → availability → orders → fulfilment → support → analytics.
7. Run permission, privacy, accessibility, responsive and publication-leak tests.
8. Publish only after the owner reviews the real product profile and explicitly authorizes it.

## 10. Current evidence and unresolved dependencies

- The project owner shared a vacancy describing operational responsibilities around product/price/offer updates, electronic orders, fulfilment, delivery coordination and customer complaints. This informs discovery; it does not establish how any named retailer's internal systems work.
- The actual target store/site and WordPress connection must be confirmed before creating or changing a live product record.
- The Biogas product facts, final images, package, pricing/quote policy and fulfilment details require source verification.
- No public Biogas profile URL, order flow, payment flow or publication has been created or verified by this specification.
