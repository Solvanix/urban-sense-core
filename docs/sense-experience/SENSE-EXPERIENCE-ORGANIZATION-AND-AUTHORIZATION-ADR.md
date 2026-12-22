# ADR: SENSE Experience identity, organization and operational-domain boundaries

- Status: Proposed
- Date: 2026-12-22
- Scope: architecture decision record; no schema or runtime change
- Evidence baseline: `main` at review time, especially `apps/sense-experience/drizzle/schema.ts`, `server/*`, migrations `0000`–`0003`, and the existing tests.

## Context

SENSE intends to operate four connected but legally and operationally distinct pillars:

1. SENSE's own travel office.
2. SENSE's own tourism company.
3. SENSE-owned digital products that may be licensed to other organizations.
4. A network of independently owned travel offices, tourism companies, suppliers and experience providers.

The current SENSE Experience service is a useful provider-interest, claim/evidence and human-review foundation. It is not yet an organization-aware tourism operations platform.

The current reviewer model stores an identity and one active global role (`reviewer` or `administrator`). Provider interests and claims are not attached to a tenant, organization, business unit, or partner agreement. The current schema therefore cannot safely represent staff who have different permissions in different organizations, or a partner acting under a particular contract.

The current public provider-interest workflow also deliberately distinguishes submission from invitation and claim verification. It must not be reinterpreted as partner approval, legal licensing, a supplier contract, or permission to sell.

## Observed implementation facts

- `sx_reviewer_identity` identifies a reviewer by identity provider and subject.
- `sx_reviewer_role_assignment` assigns a global reviewer/administrator role and uses an active key to prevent more than one active role assignment for an identity.
- `reviewerProcedure` and `administratorProcedure` authorize globally, not within an organization or business unit.
- `sx_provider_interest` stores an interest request, contact details, status and a hashed status-access code. It has no organization identifier.
- Claims, evidence and review decisions refer to provider interests/claims, not to an organization or agreement.
- The OIDC session resolver verifies a signed session and then requires an active identity and active role in the SENSE Experience database. This is a useful baseline; it is not tenant authorization.
- The runtime real-data gate requires a dedicated database URL, explicit real-data approval, OIDC configuration and an active reviewer.
- The service README states that the claims migration is generated but not applied, and real provider data is not yet accepted.
- No current code evidence was found for a travel-office enquiry/quote/booking lifecycle, tour-company departure operations, partner handoff ledger, commission ledger, or organization-scoped authorization.

## Decision

Do not add office, company or partner workflows directly to the current global reviewer-role model.

Before production operational workflows, define the following domain concepts as separate entities and contracts:

### 1. Person identity

A person authenticates once through an approved identity provider. Authentication establishes who the person is; it does not by itself grant access to an organization or business function.

### 2. Organization

An organization is a legal or operational party with its own identity, status, contact channels, legal evidence and lifecycle. Examples include SENSE's own legal entities (once confirmed), an independent travel office, a tourism company, a hotel, a transport supplier, or an experience provider.

Do not assume that the SENSE brand, a product tenant, and a registered legal entity are interchangeable.

### 3. Business unit

An organization may operate one or more business units, such as a travel office, tour operations, digital-product operations, or a destination-management team. A business unit is an operational boundary, not automatically a separate legal entity.

### 4. Membership and scoped role

A person receives access through an active membership in an organization or business unit. A role is scoped to that membership and must be checked server-side on every protected operation.

Initial role families to validate:
- organization owner / administrator;
- office manager / travel consultant;
- tour operations manager / tour coordinator;
- supplier or partner manager;
- finance / reconciliation operator;
- content editor / destination reviewer;
- read-only auditor.

These are candidate permission bundles, not a final legal or HR classification. Avoid a single global `administrator` role that implicitly grants access across every SENSE organization and partner.

### 5. Legal and operational credentials

Keep distinct records for:
- organization registration and legal identity;
- tourism-office or tourism-company licence/approval, where applicable;
- employee or expert qualifications;
- training certificates;
- industry or supplier accreditations;
- system integrations and technical credentials.

Each record needs issuer, identifier/reference, scope, issue/expiry dates when known, evidence source, verification state, reviewer, and audit history. Unknown or unverified must remain explicit; a training certificate is not a business licence.

### 6. Partner agreement

A partner relationship is not created by a provider-interest submission. It requires an explicit agreement record with:
- parties and authorized signatories;
- relationship type: referral, subcontracting, co-delivery, or white-label;
- scope, territory, validity period and status;
- service responsibilities and customer-facing party;
- pricing/commission rules only where written and approved;
- data-sharing purpose, fields, retention and permitted recipients;
- cancellation, dispute, suspension and termination terms.

A partner remains an independent organization unless a verified legal arrangement says otherwise.

### 7. Operational records

Separate the workflows and records for:
- office enquiries, supplier enquiries, quote versions, customer acceptance, supplier confirmation and fulfilment;
- tour products, departures, capacity, assignments, traveller manifests, incidents and reconciliation;
- partner referrals, handoffs, attribution and contractual settlement;
- SENSE digital-product subscriptions, tenant configuration and product support.

Do not merge travel bookings with e-commerce orders. Do not treat an enquiry, quote, referral or provisional itinerary as a confirmed booking or earned revenue.

## Authorization rule

Every protected operational record must resolve to an owning organization and, where relevant, a business unit. Every action must validate:

1. authenticated person identity;
2. active organization membership;
3. active role/permission in the relevant scope;
4. record ownership or explicit agreement-based access;
5. purpose and allowed data fields for any cross-organization handoff.

UI filtering is not a security boundary. Tenant isolation must be enforced in the API/service and persistence query layer. Cross-organization access must be explicit, minimal, time-bounded where appropriate, auditable, and revocable.

## Data and privacy guardrails

- Do not put passport, identity-document, payment-card or sensitive traveller data into demo fixtures or public repositories.
- Keep customer/traveller records separate from provider directory and partner onboarding records.
- Collect only fields needed for the operational purpose; define retention and deletion rules before accepting real data.
- Log security-relevant decisions and handoffs without copying secrets or unnecessary personal data into audit logs.
- Never expose one organization's enquiries, quotes, customers, costs, commissions or staff to another organization by default.
- Use synthetic data for the first workflow implementation and tests.

## Delivery sequence

### P0 — Confirm boundaries
- Obtain and review the promised written explanation of Palestinian requirements for a tourism office versus a tourism company.
- Identify the actual legal entities, licence categories, responsible authority, insurance/contract requirements and activities SENSE may lawfully perform.
- Keep legal questions marked pending until confirmed by authoritative written sources.

### P1 — Domain contract (documentation and tests)
- Define organization, business unit, membership, scoped role, credential, agreement and handoff contracts.
- Draw ownership and access matrices for SENSE's own office, company, product tenants and independent partners.
- Add threat-model cases for cross-tenant reads/writes, stale membership, revoked agreements and role escalation.

### P2 — First vertical slice
- Implement the internal office enquiry-to-quote lifecycle with synthetic data only.
- Require explicit customer acceptance and explicit supplier confirmation as separate states.
- Keep payment, ticket issuance, GDS integration and legal sale/collection capabilities out of scope.

### P3 — Organization-scoped authorization
- Add persistence only after reviewing the migration history, deployment/backup/rollback process and the final domain contract.
- Migrate reviewer permissions carefully; preserve current reviewer functionality while moving to scoped memberships.
- Add negative isolation tests for every query and mutation.

### P4 — Company operations and partner network
- Add tour departures and fulfilment separately from office enquiries.
- Add partner agreement and handoff flows only after the agreement model and data-sharing rules are approved.
- Add contractual settlement/commission records only after the commercial terms are documented.

## Acceptance criteria before production data

- No global role grants access to every organization.
- Cross-tenant access tests fail closed.
- Every operational record has a clear owner and scope.
- Membership and agreement revocation take effect server-side.
- Credentials and legal evidence have explicit verification state and provenance.
- Audit history captures who did what, for which organization and under what authority.
- Privacy, retention, backup, restore and incident procedures are documented.
- Mobile and desktop flows are usable, Arabic RTL and English LTR are supported, and accessibility is tested with keyboard and assistive technology.
- Public claims about licensing, booking, availability, ticketing or revenue match the actual verified capability.

## Open decisions

- Which legal entity or entities will own and operate the SENSE office, tourism company and digital products?
- What are the authoritative Palestinian licensing requirements and permitted activities for each?
- Which identity provider will be used for staff and partner users?
- Will the first pilot use one SENSE organization with two business units, or multiple legal organizations from day one?
- Which partner relationship types and customer-facing responsibilities will be supported in the first release?

## Non-goals

This ADR does not create database tables, migrations, API routes, booking functionality, payments, ticketing, GDS access, partner contracts, legal advice, or a production deployment. It records the architecture boundary required before those changes.
