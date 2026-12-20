# SENSE Experience Release Candidate — Security and Operations Gate

**Status:** engineering review / remediation plan  
**Branch:** `hardening/sense-experience-release-candidate-2026-12`  
**Baseline:** `main` at the time this branch was created  
**Scope:** `apps/sense-experience` only  
**Important:** This document records source-level findings and required acceptance checks. It does not certify production readiness, legal compliance, or successful execution of tests.

## 1. Release decision

Do not enable real provider onboarding or present provider claims as verified until the blocking controls below are implemented, reviewed, and tested. Keep demo content clearly labelled. The existing local seminar-seat interaction must not be represented as a confirmed reservation or payment.

## 2. Confirmed source-level findings

### Claim registry consistency

- The claim decision flow writes a review decision and its audit event through the claim store, then updates the claim state separately. These operations are not one atomic unit in the inspected service/store path.
- The migration creates an ordinary index on `sx_claim_review_decision(claim_id, decided_at)`; it does not declare a unique constraint limiting a claim to one final decision.
- Evidence insertion and claim-state transition are separate store operations in the inspected service path. A concurrent review can therefore race with evidence submission unless the persistence layer adds a conditional state transition / locking strategy.
- Existing tests cover reviewer authorization, required reasons, and the happy path to `verified`; they do not cover concurrent decisions, partial failure, or evidence-vs-decision races.

### Reviewer OIDC

- The authorization-code flow uses PKCE S256 and a random state stored in a short-lived HttpOnly cookie.
- ID token signature, issuer, and audience are checked with the configured issuer and client ID.
- The inspected flow does not create an OIDC `nonce`, send it in the authorization request, or compare it with the ID token claim.
- The discovery document's advertised `issuer` is required to exist, but the inspected code does not explicitly compare it to the configured issuer before using the endpoints.
- Session and state cookies are configured HttpOnly, Secure, SameSite=Lax, and path=/.

### Reviewer administration

- Active role assignment is transactional and records an audit event.
- The schema's active-key uniqueness is intended to prevent multiple active assignments for one identity.
- The inspected router exposes role assignment; a corresponding revoke operation was not found in the inspected router/store contract. Re-check all current branches before implementing one.
- Role resolution reads active identity and active role from storage, rather than trusting a client-supplied role header.

### HTTP boundary

- The inspected OIDC route module applies an origin allow-list middleware and credentialed CORS response for the configured web origin.
- No rate-limiter or security-header middleware was visible in the inspected server entrypoint. Confirm hosting/proxy controls before concluding that these controls are absent from the deployed environment.

## 3. Required engineering changes

### P0 — before real provider data

1. Make claim evidence creation and claim state transition a single atomic persistence operation. Use a conditional update / row lock so the claim must still be in an evidence-accepting state.
2. Make final decision insertion, claim-state update, and audit-event insertion one transaction. Reject stale or already-finalized claims at the database boundary.
3. Add a database-enforced policy for decision cardinality. Decide explicitly whether the product allows one final decision plus an auditable superseding decision, or exactly one final decision. Encode that policy in schema and service logic; do not add a unique constraint until historical/re-review semantics are settled.
4. Add OIDC nonce generation, include it in the authorization request, and validate the ID token nonce after signature/issuer/audience validation. Use cryptographically random values and bind the nonce to the pending authorization cookie.
5. Validate the discovery document issuer equals the configured issuer. Consider validating authorization/token/JWKS endpoints against the expected HTTPS policy.
6. Add automated tests for invalid/missing nonce, wrong discovery issuer, expired/replayed state, parallel final decisions, evidence submitted while a decision is being recorded, and rollback after injected persistence failure.

### P1 — before wider pilot

1. Implement and test reviewer-role revocation, with transaction + audit event. Verify revoked roles cease authorizing requests immediately, including with an otherwise valid session cookie.
2. Add rate limiting and abuse controls to public provider-interest submission, status lookup, claim submission, and evidence submission. Avoid revealing whether a reference exists through distinguishable responses where practical.
3. Confirm production security headers, HTTPS enforcement, trusted-proxy configuration, CORS behavior, and CSRF posture for cookie-authenticated routes.
4. Define a retention/deletion schedule for provider contact details, evidence references, reviewer records, and audit events. Document purpose, access roles, deletion exceptions, and the operational owner. Obtain appropriate privacy/legal review before collecting real personal data.
5. Ensure public projections never expose private contact fields or private evidence references, and never display `provider_stated` as `verified`.

## 4. Data and product language rules

- `provider_stated` means a statement supplied by the provider; it is not verified.
- `needs_evidence` means evidence is required; it is not an endorsement.
- `verified` must only appear after an authorized reviewer decision supported by recorded evidence and a reason.
- Accessibility preferences in the visitor planner are planning preferences, not proof that a venue is accessible.
- A local browser confirmation/reference is not a confirmed booking. No real reservation or payment should be claimed unless a live provider/payment integration confirms it.
- SENSE Passport readiness scoring is an improvement aid, not a license, statutory certification, or independent quality accreditation.

## 5. Release acceptance checklist

### Persistence and audit
- [ ] Claim evidence + state transition are atomic.
- [ ] Claim decision + state transition + audit event are atomic.
- [ ] Parallel decision requests cannot produce conflicting final states.
- [ ] Evidence cannot be added after a final decision unless an explicit reopening workflow permits it.
- [ ] Failure-injection tests prove rollback leaves no partial decision/audit/state.
- [ ] Database constraints and migration behavior are tested against the supported MySQL version.

### Authentication and authorization
- [ ] OIDC nonce is generated, persisted with pending state, sent, and validated.
- [ ] Discovery issuer must exactly match the configured issuer.
- [ ] PKCE S256 and state mismatch/replay tests pass.
- [ ] Cookie flags and production HTTPS behavior are verified in deployment.
- [ ] Role revocation is audited and takes effect on the next authorized request.
- [ ] Client-supplied role headers cannot grant reviewer privileges.

### Public endpoints and privacy
- [ ] Rate limits and abuse protections are active and tested.
- [ ] Public response projections exclude private contact/evidence fields.
- [ ] Retention and deletion schedule is approved by the responsible operator.
- [ ] Consent text and collection purpose are reviewed before real data intake.
- [ ] Logs do not contain access codes, session tokens, or unnecessary personal data.

### User-facing truthfulness
- [ ] Demo data is visibly labelled.
- [ ] Provider-submitted statements are distinguished from reviewed claims.
- [ ] Accessibility information has a source, review date, and confidence/status.
- [ ] Local-only reservation interactions are not described as confirmed bookings.
- [ ] No payment capability is advertised until a real payment flow is implemented and tested.

### Build and release evidence
- [ ] Run `pnpm --dir apps/sense-experience check`.
- [ ] Run `pnpm --dir apps/sense-experience test`.
- [ ] Run `pnpm --dir apps/sense-experience build`.
- [ ] Record CI run URLs and commit SHA for each successful check.
- [ ] Review migration plan and backup/rollback procedure.
- [ ] Conduct a staging smoke test with synthetic data only.
- [ ] Obtain an explicit release approval before enabling production provider intake.

## 6. Current evidence boundary

This review was performed by reading repository source and test files. Tests were not executed in this review. No production database, deployment, provider account, external OIDC tenant, or payment provider was accessed. No claim is made that the application is secure, compliant, or production-ready.

## 7. Next implementation sequence

1. Refactor claim-store interfaces to expose atomic evidence and decision operations.
2. Implement MySQL transactions and conditional state checks.
3. Add nonce and discovery-issuer validation to the OIDC flow.
4. Add tests at service, router, and persistence integration levels.
5. Add role revocation and endpoint protections after reviewing deployment topology.
6. Run the full package checks and staging verification; attach evidence before proposing merge.


## Implementation progress — 2026-12-20

The following changes have been committed to the isolated release-candidate branch only:

- Claim evidence insertion, claim state transition, and audit event now execute through one store operation; the MySQL implementation wraps them in one transaction and locks the claim row before checking final state.
- Claim review decision insertion, state transition, and audit event now execute through one store operation; the MySQL implementation wraps them in one transaction and locks the claim row before checking final state.
- The in-memory claim store mirrors the final-state guard for service tests.
- Reviewer OIDC authorization now generates and sends a nonce, validates the nonce in the ID token, and rejects a discovery issuer that differs from the configured issuer.
- Reviewer role revocation is now represented in the identity-store contract, implemented transactionally in MySQL with an audit event, exposed through an administrator-only tRPC mutation, and covered by a router contract test.
- A service test covers rejection of a second final decision for the same claim.

Important validation limits:

- These changes have not yet been executed by TypeScript, Vitest, or the production build in a runtime environment.
- GitHub Actions reports zero workflow runs for this branch at the time of inspection; no green CI result is available.
- The MySQL locking and rollback behavior still requires integration testing against the supported MySQL version.
- OIDC nonce and issuer behavior still requires route-level tests using a controlled discovery/token/JWKS test provider.
- Role revocation removes the active role assignment; it does not revoke the upstream identity-provider session. A valid signed session without an active role must remain unauthorized through the existing database role lookup.
- No schema migration was introduced by these changes. The existing audit event enum already includes `reviewer_role_revoked`.

Release status remains **not approved** until the validation checklist above is completed in CI/staging and privacy, rate-limiting, backup, and operational controls are verified.


### Follow-up hardening — signed OIDC state and dedicated CI

- The pending OIDC authorization cookie is now HMAC-SHA256 authenticated with the reviewer session secret. Parsing verifies the signature using a constant-time comparison before trusting the state, PKCE verifier, or nonce values.
- Added `.github/workflows/sense-experience-release-candidate.yml` to run dependency installation, TypeScript check, unit tests, and production build for changes to SENSE Experience and on pull requests.
- The workflow uses pnpm 10.4.1 and Node.js 22. It currently installs without a committed frozen lockfile because no app-local lockfile was found during this review; pinning and committing a lockfile remains a reproducibility improvement.
- The GitHub Actions runs endpoint still reports zero runs for this branch after workflow creation. The workflow has therefore **not** been observed executing, and no check/test/build result is claimed.


### CI result — 2026-12-20

- GitHub Actions run [50643632214](https://github.com/Solvanix/urban-sense-core/actions/runs/50643632214) completed with conclusion `success`.
- The workflow completed dependency installation, `pnpm check`, `pnpm test`, and `pnpm build` successfully on Node.js 22 / pnpm 10.4.1.
- This run tested commit `a86638ed4392b5251d682aeb3821d0dda1a90743`, which contains the code hardening and workflow addition. A later documentation-only commit records this result.
- This is application-level CI evidence only. It does not replace MySQL integration/concurrency/rollback tests, a live OIDC-provider callback test, deployment verification, or a production migration rehearsal.
- Dependency installation currently uses `--no-frozen-lockfile`; a committed lockfile and frozen installation should be added before treating builds as reproducible release artifacts.
