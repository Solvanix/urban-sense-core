# SENSE Experience — Domain Boundaries and Architecture Decision

**Status:** Proposed architecture decision; documentation only  
**Date:** 2026-12-22  
**Scope:** `apps/sense-experience` and the future SENSE tourism operating products  
**Safety:** No schema migration, production data, credential, deployment, or live booking change is authorized by this document.

## 1. Decision summary

Keep the existing SENSE Experience provider-interest and claim-review domain intact. Do not turn a provider-interest record into a travel agency, tour operator, supplier contract, customer booking, or partner account.

Introduce a separate, explicitly versioned business-operations domain in stages. Its core concepts must be organization, legal/operating unit, membership, role, licence/authorization evidence, customer, enquiry, supplier, quote, booking, tour product, departure, partner agreement, handoff, and audit event.

SENSE's own travel office and tour company are first-party operating organizations using the same product capabilities as eligible external organizations. They must not receive hidden bypasses around the same authorization, evidence, audit, and tenant-isolation rules.

## 2. Evidence observed in the current default branch

The following observations are grounded in the current repository files:

- `apps/sense-experience/drizzle/schema.ts` defines provider-interest, interest-review-decision, provider-claim, claim-evidence, claim-review-decision, audit-event, reviewer-identity, and reviewer-role-assignment tables.
- Reviewer roles are currently `reviewer` and `administrator`; the schema has no organization, business-unit, membership, customer, supplier, booking, departure, partner-agreement, or tenant identifier.
- `apps/sense-experience/server/router.ts` exposes provider-interest submission/status/review, provider-claim/evidence/review, and reviewer-role assignment procedures. It does not expose a customer enquiry-to-quote-to-booking workflow.
- `apps/sense-experience/server/trpc.ts` applies global reviewer and administrator guards. These are not organization-scoped authorization policies.
- `apps/sense-experience/server/reviewerSession.ts` validates a signed, short-lived reviewer session; `reviewerIdentityService.ts` resolves active identities and active role assignments.
- `apps/sense-experience/server/runtimeReadiness.ts` blocks real provider data until the dedicated database, explicit approval, OIDC configuration, and active reviewer are present.
- `apps/sense-experience/server/db.ts` requires `SENSE_EXPERIENCE_DATABASE_URL` and intentionally does not reuse Urban-Sense database settings.
- `apps/sense-experience/README.md` explicitly states that provider interest is not a production provider directory, live availability, booking, or payment service.
- Existing migrations are under `apps/sense-experience/drizzle/migrations/`; the current schema and migration history must be reconciled before any future migration is authored or applied.

These findings describe repository code, not proof of production deployment, legal licensing, commercial operation, or real customer transactions.

## 3. Bounded domains

### A. Destination and experience publishing

Owns place/experience content, route narratives, media references, accessibility and safety claims, evidence, review, publication status, provenance, and freshness.

The existing provider-interest and claim-review code belongs here. A submitted claim is not a verified fact. A verified claim is not a live inventory or booking promise.

### B. SENSE Travel Office

Owns customer enquiries, trip requirements, supplier requests, quote versions, customer acceptance, supplier confirmation, booking status, amendments, cancellations, and service communications.

A booking may only become confirmed after the required customer acceptance and supplier confirmation have been recorded. A quote, enquiry, or referral is not recognized revenue by itself.

### C. SENSE Tour Operator

Owns tour products, departures, capacity, costing, supplier/guide/transport assignments, operating run sheets, traveller manifests, fulfilment, incidents, cancellation handling, and settlement/reconciliation.

The office and operator may share customer and supplier reference data through controlled contracts, but their operational records, legal capacity, approvals, and financial responsibility must remain distinguishable.

### D. SENSE Partner Network

Owns partner applications, due diligence, agreement versions, service capabilities, referral/subcontract/co-delivery/white-label arrangements, limited request handoff, attribution, commission terms, disputes, suspension, and offboarding.

A partner remains an independent legal and operational entity unless a valid written agreement and applicable law establish otherwise. A referral is not an agency appointment, licence, or authorization to bind another party.

### E. Shared platform capabilities

Identity, organization membership, policy evaluation, audit, consent, document references, notifications, localization, accessibility preferences, and reporting are shared capabilities. Shared code does not imply shared tenant data or shared legal responsibility.

## 4. Proposed core identity and tenancy model

Use these as conceptual entities first; do not implement them as tables until schema and authorization design are reviewed:

- **Organization:** a legal or operational entity with its own identity and lifecycle.
- **Business unit:** a distinct operating activity within an organization, such as travel office, tour operator, digital product operation, or destination-management service.
- **Membership:** a person-to-organization relationship with explicit status and dates.
- **Role assignment:** a scoped role within an organization and, where needed, a business unit.
- **Authorization record:** licence, registration, insurance, professional qualification, accreditation, or other evidence with issuer, jurisdiction, identifier, validity period, verification status, and reviewer.
- **Partner agreement:** parties, agreement type, version, effective dates, scope, referral/commission terms, service obligations, data-sharing basis, cancellation, dispute, and termination.
- **Audit event:** actor, organization, business unit, action, target, timestamp, correlation ID, and minimal change metadata.

A user may belong to multiple organizations and have different roles in each. Never infer a user's authority globally from an email address or from a role assigned in another organization.

Tenant isolation must be enforced server-side in every query and mutation. UI filtering is not an authorization boundary. For cross-organization handoffs, create a minimal, purpose-bound transfer record with explicit sender, recipient, agreement basis, permitted fields, expiry, and audit trail. Do not expose the sender's entire customer record by default.

## 5. Authorization and legal evidence boundaries

Keep these concepts separate in data, UX, and reporting:

1. Training attendance or course completion.
2. Professional qualification or documented experience.
3. Professional classification or expert status.
4. Establishment registration/licence.
5. IATA or other industry accreditation/membership.
6. GDS access and technical ability to create reservations.
7. Authority to issue tickets or collect funds.
8. Contractual authority to sell or operate a specific travel product.

One does not automatically prove another. Until the applicable Palestinian requirements and the competent authority's written interpretation are obtained, legal status must be recorded as **unknown / pending verification**, not assumed.

Do not activate sales, ticketing, package collection, or operator fulfilment merely because a staff member completed training or has access to a booking system.

## 6. First workflow to implement after design approval

Start with an internal-only, synthetic-data workflow for the Travel Office:

1. Create enquiry with customer requirements and consent.
2. Triage and assign an authorized staff member.
3. Record supplier enquiry and response.
4. Create immutable quote versions with validity, inclusions, exclusions, currency, and source timestamps.
5. Record customer acceptance of a specific quote version.
6. Record explicit supplier confirmation.
7. Confirm booking only when all required gates are satisfied.
8. Support amendment, expiry, cancellation, fulfilment, and audit history.

Do not include payment capture, ticket issuance, live GDS inventory, package-money collection, or production personal data in the first increment. Those require separate authorization, provider contracts, security review, and operational readiness.

## 7. Minimum security and quality gates before implementation

- Threat model for tenant discovery, privilege escalation, cross-tenant IDOR, session compromise, and malicious partner handoff.
- Server-side tenant scoping on every read and write; tests proving cross-tenant denial.
- Scoped RBAC/ABAC policy tests for staff, managers, finance, operator, partner, reviewer, and platform support.
- Immutable or append-only audit strategy with actor and organization context.
- Data minimization, consent, retention/deletion policy, and restricted handling of traveller identity documents.
- No passport, payment-card, or real customer data in fixtures, logs, screenshots, or test environments.
- Migration review, backup/restore test, rollback plan, and explicit environment approval.
- Mobile and desktop responsive behavior; Arabic RTL and English LTR.
- Accessibility review, including keyboard operation, screen-reader labels, contrast, focus order, and non-color status indicators.
- Clear differentiation between global market standards, regional integrations, local legal requirements, and SENSE-owned functionality.

## 8. Build / integrate / do not reinvent

- **Build:** SENSE-specific workflows, partner coordination, destination evidence/provenance, accessibility-first experience, organization-scoped operations, and product analytics.
- **Integrate when justified:** identity providers, payment providers, GDS/NDC or supplier APIs, accounting, maps, messaging, and document storage.
- **Do not claim to replace:** airline inventory, global distribution networks, statutory licensing authorities, payment rails, or professional accreditation bodies.
- **Do not duplicate:** commodity identity, payment processing, or external booking inventory when a safe and contractually suitable provider integration is available.

## 9. Open decisions and dependencies

- Obtain written clarification from the course organizer / competent Palestinian authority on the legal distinction and requirements for a travel office versus a tourism company, including responsible technical expert, establishment licensing, insurance, capital, and permitted activities.
- Confirm which legal entity will own and operate each SENSE business unit and who may sign supplier and partner agreements.
- Confirm applicable privacy, consumer-protection, tourism, tax, insurance, and cross-border data obligations with qualified local counsel/authorities.
- Select the first real operating pilot only after legal and operational readiness is documented.
- Decide whether the business-operations domain remains a bounded module in `apps/sense-experience` or becomes a separate service/repository after dependency and deployment review. Do not split prematurely.

## 10. Acceptance criteria for the next engineering increment

The next implementation proposal must include:
- an entity relationship diagram and data ownership matrix;
- API contracts and state-transition diagrams;
- a tenant and authorization matrix;
- synthetic fixtures and negative security tests;
- migration plan with rollback and backup verification;
- mobile/desktop and accessibility acceptance criteria;
- explicit exclusions for payments, ticketing, live inventory, and unverified legal permissions.

**Decision:** document the boundaries now; implement no new production schema or operational workflow until the above design artifacts and legal dependencies are reviewed.
