# Beacon / PalTur Technical and Security Review — 2026-12-23

## Scope and evidence

- Repository reviewed: `Urbantana/Beacon`
- Branch inspected: `main`
- Tree commit inspected: `100a8e8ee67b3b49079dbbbbe3eee53c9523a0ff`
- Review type: read-only source inspection of workspace manifests, API app/middleware, selected routes, database schemas, and selected web/mobile configuration.
- This review does **not** establish that the application is deployed, reachable, or using a live database. No production data, credentials, or secret values were accessed.
- Findings below describe source-level behavior at the inspected commit and require runtime verification before being treated as confirmed production exposure.

## Product and architecture observed

The repository is a pnpm monorepo with at least:
- `artifacts/api-server`: Express 5 API, TypeScript, OpenID Connect login, PostgreSQL via Drizzle.
- `artifacts/urban-up`: React/Vite web client, Leaflet maps, bilingual English/Arabic direction handling.
- `artifacts/paltur-mobile`: Expo / React Native mobile client.
- `artifacts/mockup-sandbox`: UI/component preview artifact.
- `lib/db`, `lib/api-spec`, `lib/api-zod`, `lib/api-client-react`, and auth/shared libraries.

Product capabilities represented in routes/schema include tourism destinations and tours, events, citizen suggestions, complaints, traffic, fuel, waste, accessibility paths and obstacles, carbon, heritage rewards/store, points wallet, organizations, awareness, and municipality/admin views.

The root scripts define recursive build and typecheck commands. This is configuration evidence only; no build, typecheck, test, or deployment was executed during this source review.

## High-priority security findings

### B-01 — Guest identity fallback is used by state-changing handlers

Evidence:
- `artifacts/api-server/src/lib/getAppUserId.ts` defines `DEFAULT_USER_ID = 1` and returns it when the request is unauthenticated.
- The same helper is used by points, store, complaints, and accessibility routes.

Impact:
- Unauthenticated requests can be associated with the shared default user record instead of being rejected.
- Depending on seed data and route behavior, guest requests may alter a shared account's points, create records under the shared identity, or pollute user activity.

Required action:
- Remove implicit shared-user fallback for authenticated/personal operations.
- Explicitly classify public/anonymous endpoints; use a distinct anonymous identity or no user FK where appropriate.
- Require authentication for wallet, redemption, personal profile, and user-specific writes.
- Add tests for missing, invalid, expired, and valid sessions.

### B-02 — Municipality/admin actions have no visible role authorization in reviewed route handlers

Evidence:
- `artifacts/api-server/src/app.ts` mounts `authMiddleware` globally, but that middleware only loads/refreshes a session and calls `next()`; it does not enforce authentication or roles.
- `artifacts/api-server/src/routes/admin.ts` exposes `GET /admin/stats` without an authorization check in the handler.
- `artifacts/api-server/src/routes/complaints.ts` exposes `GET /complaints/all` and `PATCH /complaints/:id/status` without a visible municipality/admin role check.
- `GET /complaints/:id` returns the selected complaint without an ownership check in the handler.

Impact:
- Source inspection indicates a serious risk of unauthenticated or ordinary-user access to municipality-wide records and privileged status changes, unless an external gateway not present in the inspected application enforces these controls.
- Complaint content may include personal or location data.

Required action:
- Implement deny-by-default route guards with server-side role and resource-ownership checks.
- Separate public submission/tracking from municipality-only listing and status updates.
- Test access as anonymous, ordinary citizen, provider, municipal operator, and administrator.
- Do not rely on frontend route hiding.

### B-03 — Public-facing CORS policy is permissive

Evidence:
- `artifacts/api-server/src/app.ts` configures `cors({ credentials: true, origin: true })`.

Impact:
- The server reflects requesting origins while allowing credentials. This increases cross-origin exposure risk and should not be used as an unrestricted production policy.

Required action:
- Define an explicit allowlist of trusted web origins per environment.
- Add CSRF protections appropriate to cookie-authenticated state-changing requests.
- Verify cookie SameSite/Secure behavior and reverse-proxy trust configuration.

### B-04 — Points redemption is not atomic and does not validate reward availability/cost bounds

Evidence:
- `artifacts/api-server/src/routes/points.ts` reads the user balance, then separately updates the balance and inserts a transaction.
- The handler does not check a reward availability flag or constrain the cost to a positive safe integer before spending.
- Similar separate balance-update / transaction-insert behavior appears in `routes/store.ts`.

Impact:
- Concurrent requests may race against the same balance.
- Partial failure can leave a balance change without a matching transaction.
- Inconsistent or invalid reward data may be redeemable.

Required action:
- Use a database transaction and conditional balance update with sufficient-balance predicate.
- Validate positive integer cost, availability, ownership/eligibility, and idempotency.
- Add concurrency and rollback tests.

## Data quality and implementation concerns

- The technical report is dated 2026-08-04 and describes parts of the stack as React 18 / Express 5 / PostgreSQL; the current workspace catalog declares React 19.1 and the API package declares Express 5.2.1. The report should be treated as historical documentation, not the current source of truth.
- `lib/db/src/schema/accessibility.ts` stores route waypoints as a flat real-number array and converts adjacent values into coordinate pairs. Validation should ensure an even number of finite coordinates and valid geographic ranges.
- `artifacts/urban-up/src/lib/i18n-context.tsx` implements Arabic RTL and persists language in localStorage. This is a useful foundation, but does not establish full accessibility compliance.
- `artifacts/urban-up/src/index.css` contains a high-contrast mode. Keyboard operation, screen-reader labels, zoom/reflow, reduced motion, focus visibility, contrast ratios, and touch target sizes still need automated and manual testing.
- The mobile root layout uses SafeAreaProvider, KeyboardProvider, and an ErrorBoundary, but this does not establish mobile accessibility or production readiness.

## SENSE reuse assessment

Potentially reusable product patterns, subject to ownership/license and code review:
1. Accessibility paths and obstacle reporting — relevant to SENSE inclusive destination intelligence.
2. Tourism spots, tours, events, and destinations — relevant to the destination/experience layer.
3. Community reports and municipal workflows — relevant to a civic operations layer.
4. Carbon/waste reporting and rewards — relevant to impact and sustainability features.
5. Bilingual web/mobile client patterns and generated API contracts.

Do not copy the whole application or merge its database model into SENSE as-is. First establish repository ownership/authorization, license compatibility, data provenance, canonical product boundaries, and security remediation. Keep provider commerce, municipal case management, tourist planning, and loyalty accounting as distinct bounded contexts.

## Recommended gate before reuse or deployment

1. Treat the reviewed API as **not production-approved** until B-01 through B-04 are resolved and independently tested.
2. Add automated authorization tests for every route and role.
3. Add transaction-safe points/reward operations with audit history.
4. Tighten CORS and CSRF controls.
5. Run workspace install, build, typecheck, tests, dependency audit, and secret scanning in a controlled environment; report exact results and avoid printing secret values.
6. Verify migration history, database provisioning, backups, retention, and deletion workflows.
7. Test web and mobile accessibility across Arabic RTL and English LTR, narrow screens, keyboard, screen readers, zoom, and reduced motion.

## Status

**Source review completed for this slice; runtime verification not performed.**
No changes were made to `Urbantana/Beacon`. No production service was accessed or changed.