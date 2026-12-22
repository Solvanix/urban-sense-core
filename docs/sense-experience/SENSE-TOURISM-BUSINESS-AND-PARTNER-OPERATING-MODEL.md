# SENSE Tourism Business, Operations & Partner Network

**Status:** Proposed operating-model specification for review. This document does not establish a legal entity, grant a licence, authorize ticket issuance, or activate live booking/payment.
**Parent foundation:** `TOURISM-OPERATIONS-MVP.md`, `TOURISM-SERVICE-CATALOG-AND-BOOKING-CONTRACT.md`, and `SENSE-DATA-STUDIO-AND-CANONICAL-CATALOG.md`.
**Initial geography:** Al-Eizariya pilot, with a Palestinian destination model that can expand only through verified data and operational readiness.

## 1. Strategic decision

SENSE is being developed as an integrated tourism business and technology ecosystem with four mutually reinforcing operating pillars:

1. **SENSE-operated travel office:** our own customer-facing travel office and service operation.
2. **SENSE tourism company:** our own tourism-programme, tour-operation and destination-experience business, subject to the exact Palestinian legal form, activity classification and licences confirmed by the competent authorities.
3. **SENSE-owned digital products:** software and digital services designed, owned, maintained and commercialized by SENSE, independently usable by other tourism businesses.
4. **SENSE partner network:** independent travel offices, tourism companies, accommodation providers, transport operators, guides, venues, workshops and other approved suppliers collaborating through defined commercial and operational agreements.

These are not four unrelated projects. They share approved product data, operational workflows, partner relationships and technology, while retaining distinct legal responsibilities, permissions, financial records and customer contracts.

## 2. Business and legal boundaries

The product must model the intended business structure without pretending that the structure is already licensed or legally approved.

| Operating role | What SENSE intends to do | Required evidence before live operation |
|---|---|---|
| SENSE travel office | Receive travel enquiries, advise customers, coordinate reservations and provide permitted travel-office services. | Written confirmation of the applicable office category, licence, responsible manager, premises and activity requirements. |
| SENSE tourism company | Design, package, market and operate tourism programmes, tours and experiences within its permitted scope. | Written confirmation of the applicable company/activity category, licence, insurance, staffing and operating requirements. |
| SENSE digital product provider | License or subscribe software, provide onboarding/support and offer digital services to businesses. | Product terms, privacy/security controls, customer support and any applicable business registrations. |
| Independent partner | Provide its own licensed or otherwise lawfully permitted services under its own responsibility. | Identity and business verification, relevant licences/insurance where applicable, service evidence, consent and signed partner terms. |

The travel office and tourism company may or may not be permitted to operate under one legal entity. Do not hard-code an assumption. Keep a configurable organization-to-licence-to-activity relationship so the model can represent one entity with multiple approved activities or separate entities where required.

A course certificate, IATA training certificate, GDS user training, SENSE skills assessment, supplier approval, office licence and company licence are different records. None automatically substitutes for another.

## 3. Four connected operating pillars

### 3.1 SENSE-operated travel office

The internal office workspace should support:

- Customer and traveller profiles with data minimization and consent.
- Enquiries, trip requirements, quotations and follow-up tasks.
- Air, accommodation, transport and other service requests.
- Reservation references and supplier confirmations, clearly distinguishing requested, held, confirmed, ticketed, cancelled and completed states.
- Itinerary preparation, customer communication and post-trip support.
- Staff assignments, service notes, escalation and audit history.
- Financial records only within the approved accounting and payment boundary.

For air travel, the office may use a GDS or supplier portal only after the relevant commercial access, training, user permissions and ticketing arrangements are confirmed. The application must not imply that a SENSE employee can issue tickets merely because they completed Amadeus training.

### 3.2 SENSE tourism company and tour operations

The company workspace should support:

- Destination and itinerary design.
- Tour products, departures, group sizes and operational capacity.
- Supplier sourcing and contracting.
- Guide, transport, accommodation and venue coordination.
- Costing, quotation versions, inclusions/exclusions and cancellation conditions.
- Tour leader assignments, traveller manifests with restricted access, incident handling and service completion.
- Feedback, supplier performance and post-tour reconciliation.

Do not enable a packaged-tour sale, collect funds, promise insurance or assume liability allocation until the legal entity, licence, contract, insurance and consumer terms have been reviewed.

### 3.3 SENSE-owned digital products

SENSE should retain ownership and a clear product lifecycle for its own software. Products may include:

- **SENSE Experience / Discover:** destination discovery, places, stories, routes and verified experiences.
- **SENSE Tourism Operations:** office and tour-operator workflow management.
- **SENSE Booking:** request, quotation, confirmation and supplier coordination workflows.
- **SENSE Partner Network:** partner onboarding, service catalogue, referrals and collaboration.
- **SENSE AI Travel Agent:** source-grounded travel assistance and itinerary drafting with human escalation.
- **SENSE Data Studio:** canonical tourism data, evidence, publishing and performance reporting.
- **SENSE Skills:** role-based competency profiles, learning paths, practical assessments and portfolios.
- **SENSE Commerce:** a separately governed store/order/payment domain; do not merge shop orders with travel reservations.

Each product needs an owner, user groups, supported workflows, release status, data classification, pricing model when validated, support policy and roadmap. Distinguish internal SENSE use from externally licensed multi-organization use.

### 3.4 Independent partner network

The partner network is a first-class business capability, not merely a public supplier directory.

Partner types may include:
- Travel offices and tourism companies.
- Hotels, guesthouses and other accommodation providers.
- Airlines, consolidators and authorized ticketing partners.
- Transport providers and vehicle operators.
- Tour guides and tour leaders.
- Restaurants, workshops, cultural venues and experience providers.
- Local producers, shops and destination organizations.

Partner capabilities:
- Invitation, application, due diligence and approval.
- Organization profile and verified activity/permit records.
- Service and product catalogue with source, owner and last-verified date.
- Availability and quote response, including explicit unknown/unverified states.
- Referral, subcontracting, co-delivery and white-label relationship types.
- Request handoff, acceptance/decline, status updates and service completion.
- Commission or referral-fee configuration only when agreed in a signed commercial arrangement.
- Disputes, complaints, service-level records and partner suspension.
- Data export, consent withdrawal and offboarding.

A partner remains an independent organization unless a written agreement states otherwise. SENSE must not represent a partner's licence, staff, inventory or confirmations as its own.

## 4. Shared platform architecture

Use a multi-organization architecture with explicit tenant boundaries, not one shared unrestricted workspace.

Core concepts:
- `Organization`: legal or operating organization using the platform.
- `OrganizationMembership`: user membership and organization-scoped role.
- `BusinessUnit`: optional office, tour operation, product team or branch.
- `LicenseRecord`: issuing authority, licence/category, activities, territory, validity and verification status.
- `PartnerRelationship`: parties, relationship type, agreement reference, effective dates, scope and status.
- `ServiceListing`: organization-owned service, publication state and provenance.
- `TravelRequest`: customer request and requested service.
- `Quote`: supplier response, price provenance, validity, terms and version.
- `Reservation`: accepted booking record, supplier reference and lifecycle.
- `ReferralRecord`: source partner, receiving partner, attribution and agreed fee basis.
- `OperationalEvent`: append-only actor/time/action/reason record.
- `IntegrationConnection`: provider, permitted scopes, environment and health state; secrets remain in a secret manager, never in Git or client data.

Every tenant-owned record must carry an organization scope enforced on the server. Cross-organization sharing must occur through explicit, purpose-limited handoff records and approved fields, not direct access to another tenant's tables. Staff roles are scoped to an organization and, where needed, a business unit.

Suggested roles include platform administrator, organization owner, office manager, travel consultant, ticketing operator, tour operations manager, tour leader, partner manager, supplier user, reviewer, finance viewer and customer. Roles are capabilities, not job titles; apply least privilege and audit sensitive actions.

Do not migrate existing data or create production tables until the current schema, migration history, authorization model, backup and rollback plan have been inventoried and reviewed.

## 5. Booking, referral and fulfilment lifecycle

Use a common workflow vocabulary while preserving distinct service-specific rules:

1. `inquiry_received`
2. `triaged`
3. `supplier_requested`
4. `supplier_responded`
5. `quote_prepared`
6. `quote_sent`
7. `customer_accepted`
8. `supplier_confirmed`
9. `confirmed`
10. `fulfilled`
11. `cancelled`, `declined` or `expired`

A state is only valid when its required evidence exists. A customer request is not a booking; a supplier's preliminary availability is not confirmation; a quote is not a ticket; a reservation is not proof of payment; and a completed service requires a completion signal. Air ticketing, accommodation, local experiences and packaged tours may require separate state machines and documents.

Every handoff records the sending organization, receiving organization, shared data fields, purpose, consent/legal basis, timestamp and outcome. Never expose a customer's full profile to a partner when the partner only needs limited request details.

## 6. IATA, GDS and supplier integrations

SENSE is not building a replacement for IATA, Amadeus, Sabre, Travelport, airline systems, hotel PMS/CRS or OTAs.

- IATA-related learning, standards and accreditation records belong in the knowledge/skills and compliance domain. Record the exact programme and issuer; do not imply that a course certificate is agency accreditation.
- Amadeus, Sabre and Travelport belong behind provider-specific adapters. Each adapter requires approved commercial access, credentials stored server-side, scopes, rate limits, audit, error handling and supplier terms.
- NDC is an airline distribution interface/standard ecosystem, not a GDS replacement product owned by SENSE.
- Manual supplier coordination remains a valid first-stage workflow where no authorized API exists.
- Do not scrape, automate or bypass supplier portals or access controls.
- Do not claim ticket issuance, live fare/availability, hotel inventory or payment settlement without a verified integration and operational authorization.

## 7. Commercial models to support, not assume

The platform should be capable of representing different revenue arrangements without hard-coding unvalidated assumptions:

- Direct revenue from SENSE-operated office services where legally permitted.
- Revenue from SENSE-operated tourism programmes where legally permitted.
- Software subscriptions, setup, support and licensing for digital products.
- Agreed referral or coordination fees.
- Contracted partner commissions or co-delivery margins.
- Digital marketplace fees only after seller, consumer, tax, refund and payment responsibilities are defined.
- Content, destination-management and technology services for institutions or tourism organizations.

Record planned, quoted, contracted, invoiced, paid, refunded and forecast amounts as separate states. Do not report enquiries, provisional quotes or forecast values as revenue. Each transaction must identify the contracting party, seller/service provider, invoicing party, collecting party and responsible party for fulfilment.

## 8. Skills and workforce enablement

SENSE Skills should support the workforce needed by our own office/company and partner organizations.

Role profiles should map tasks to competencies, for example:
- Travel consultant and reservations agent.
- Ticketing specialist.
- Tour operator and tour leader.
- Destination manager.
- Visitor-services and museum/front-desk staff.
- Partner and supplier coordinator.
- Tourism marketing/content specialist.
- Digital tourism and AI operations specialist.

Competencies may include customer communication, languages, GDS workflow, ticketing concepts, itinerary design, supplier coordination, CRM, privacy, accessibility, AI literacy, data literacy and incident escalation.

Assessment should combine prior experience, qualifications, training, evidence and practical tasks. A SENSE assessment is developmental and must not be presented as a ministry licence, IATA accreditation or formal professional classification unless the competent authority explicitly recognizes it.

## 9. Product-wide accessibility, privacy and quality requirements

- Responsive and tested on mobile and desktop.
- Arabic RTL and English LTR foundations; additional locales only when reviewed.
- Keyboard operation, visible focus, semantic labels, screen-reader status updates and sufficient touch targets.
- Accessibility information represented by individual evidence-backed dimensions; unknown remains unknown.
- Inclusive user research with people with disabilities before claiming conformance or venue accessibility.
- Minimize traveller data, define retention and deletion, restrict sensitive travel documents, and avoid collecting passport/payment data unless a reviewed workflow truly requires it.
- Tenant isolation and server-side authorization on every read/write.
- Append-only audit events for permissions, quotes, confirmations, cancellations, financial state and partner handoffs.
- No real customer or supplier personal data in test fixtures.
- No fabricated ratings, reviews, availability, prices, licences or partner records.

## 10. Delivery plan and gates

### Phase 0 — Business and regulatory discovery
- Obtain the promised written explanation of the requirements for a travel office versus a tourism company.
- Confirm the Palestinian authority, exact activity categories, licence conditions, staffing/manager qualifications, premises, insurance, fees and permitted services.
- Determine whether the intended office and company may be one legal entity or require separate registrations/licences.
- Identify which services SENSE may operate directly and which must be delivered by licensed partners.
- Document contracts, customer terms, cancellation/refund rules, tax/accounting and data responsibilities.

**Gate:** no live regulated activity until the applicable requirements are confirmed and met.

### Phase 1 — Internal SENSE operating model
- Map the actual SENSE office and company workflows without assuming live licensing.
- Define staff roles, handoffs, service catalogue, quote templates, partner review and operational KPIs.
- Use synthetic data and manual coordination to validate the workflow.

**Gate:** approved internal workflow and role/permission matrix.

### Phase 2 — Partner pilot
- Select a small, consented partner cohort.
- Verify identity, service scope, relevant permits, insurance where applicable, contact and publication consent.
- Test referral and co-delivery with written terms and clear customer responsibility.

**Gate:** documented partner approval and test outcomes; no public listing by default.

### Phase 3 — Multi-organization product
- Inventory existing schema and app boundaries.
- Design tenant isolation, organization membership, partner handoff and audit contracts.
- Implement the smallest persistent vertical slice with tests for cross-tenant denial.
- Review privacy, security, accessibility and migration rollback.

**Gate:** tests prove one organization cannot read or alter another organization's private records.

### Phase 4 — External digital product release
- Package product onboarding, subscription/licensing, support and versioning.
- Pilot with independent offices under explicit agreements.
- Measure activation, task completion, support burden, partner response and retention.
- Only then decide which modules become paid products or integrations.

**Gate:** demonstrated user value and operational support capacity.

### Phase 5 — Authorized travel integrations
- Evaluate GDS/NDC/PMS/OTA integrations against actual demand, supplier access and economics.
- Add one adapter at a time behind stable contracts.
- Validate credentials, booking/ticketing permissions, reconciliation, cancellations and support.

**Gate:** signed supplier terms, authorized credentials, end-to-end tests and operational owner.

## 11. Initial GitHub work breakdown

Create issues and implementation branches in this order:

1. **Business requirements register:** track office/company requirements and mark each as verified, pending authority clarification or not applicable.
2. **Organization and licence domain design:** model organization, business unit, licence and permitted activity without migrations.
3. **Partner relationship contract:** define invitation, verification, agreements, referral and handoff.
4. **Internal operations workflow:** connect customer enquiry, quote, supplier response and audit events.
5. **Multi-tenant threat model and tests:** define and test tenant isolation before external partner access.
6. **Skills-to-role matrix:** connect practical competencies to real office/company roles.
7. **Product packaging:** define external SaaS onboarding, plans, support and product ownership.
8. **Integration adapter contract:** provider-neutral interface and mock tests only until authorized credentials and agreements exist.

For every issue, state the existing source files to reuse, expected tests, migration status, data classification and release gate. Avoid parallel duplicate schemas or applications.

## 12. Non-goals and prohibited assumptions

This specification does not:
- assert that SENSE currently holds a travel-office or tourism-company licence;
- decide the legal distinction or requirements without the competent authority's written guidance;
- authorize SENSE to issue airline tickets, collect customer money or sell a package;
- grant SENSE partner licences or assume liability for partner services;
- turn IATA or GDS training into a professional licence;
- authorize access to paid GDS, airline, hotel or OTA APIs;
- create production tables, import real customer data or deploy changes;
- treat a draft, quote, referral or enquiry as completed revenue.

## Governing principle

**SENSE must operate its own tourism business, build and own distinctive digital products, and enable independent tourism businesses to collaborate—through one connected technology ecosystem, with separate legal responsibilities, tenant data, contracts and permissions.**
