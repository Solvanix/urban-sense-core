# SENSE Commerce Repository Audit — 2026-12-23

## Scope and evidence boundary

Read-only source review of:
- `Solvanix/Product_Store` (default-branch tree SHA `d1944a59ffe581085b9c54cdf5ffcaec8a879c56`)
- `Solvanix/sense-ecommerce-migration` (tree SHA `5a11e79bf8037308513aa9180d5bef948f33436e`)
- `Solvanix/pizza_hot` (tree SHA `6e23f4f7da641e7f5498d87d649712a6f67ea280`)
- `Solvanix/urban_symbolic_city` (tree SHA `b97e7e3255dbd24c003d3c192bdba53c7faffa47`, app under `apps/sense-platform`)

This is a source-level review only. No repository was modified except this report in the existing SENSE governance PR branch. No build, runtime, database, payment provider, deployment, or production-data test was performed. Repository presence and code do not establish ownership, operational status, or production readiness.

## Executive decision

**Use `Solvanix/urban_symbolic_city/apps/sense-platform` as the strongest existing internal-commerce implementation candidate for continued engineering review — not as a production-approved commerce service.** It contains an internal catalog/cart/order model, integer minor-unit pricing, order-item snapshots, provider-scoped product workflows, protected checkout, and tests. It is the most coherent current implementation in the inspected SENSE-associated repositories.

Keep `Solvanix/sense-ecommerce-migration` as a quarantined legacy/continuity archive and a source of domain-history/reference material. Do not merge it wholesale or deploy it as-is. It is a separate .NET/EF implementation with overlapping product/cart/order/wallet concepts and materially different lifecycle behavior.

Treat `Solvanix/Product_Store` as a navigation/portfolio portal, not an e-commerce backend. Treat `Solvanix/pizza_hot` as a separate Pizza Hot project with a mobile client and browser-local cart behavior; do not merge Pizza Hot catalog, prices, customer/order data, or business rules into the SENSE core without an explicit integration and data-ownership decision.

## Repository findings

### 1. Product_Store — portal, not commerce engine

The inspected `index.html` identifies itself as “Fitra | Product Store” and links to Fitra.OS, Switchers Hub, STEAM Forge, Urban Tech, Civibot, and a Pizza Hot experience. `store_main.html` is a minimal “STEAM Online” placeholder. `updates.html` is a navigation/update page. `setup_marketing_pages.sh` generates static marketing scenario pages, most of which are explicitly placeholders.

- No catalog API, durable cart, order service, payment integration, inventory service, or commerce database was established by the inspected files.
- Its value is as a product/navigation portal and historical project index.
- Do not label it a working online store based on its repository name.

### 2. sense-ecommerce-migration — substantial .NET continuity snapshot, not canonical SENSE commerce

The repository contains 3,877 tree entries and a `MIGRATION-README.md` that explicitly describes a private migration/continuity snapshot, excludes runtime secrets/configuration, and says it is separate from `urban-sense-core`. It contains .NET application/domain/infrastructure layers, EF migrations, repositories, product/cart/order use cases, wallet, invoices, coupons, cashback, and provider concepts.

Source observations:
- `OrderTbl` stores `OrderNetValue` as nullable `double`, while line prices/amounts use nullable decimals. This is an avoidable monetary precision inconsistency for a new commerce core.
- `CreateOrderAPIHandler` creates an order and saves it before constructing order lines, debiting wallet funds, creating invoice records, clearing the cart, and applying cashback through multiple saves. These steps are not shown as one atomic transaction; partial completion and reconciliation risks require investigation.
- The API handler contains coupon validation/application code commented out.
- `CreateOrderHandler` performs inventory checks and then creates/saves an order before coupon and subsequent order processing. The full flow has multiple persistence points.
- `UpdateOrderStatusHandler` decrements inventory when an order first transitions to `OutForDelivery`; it checks availability and writes stock/inventory records, but the inspected method does not show a transaction or concurrency-safe stock reservation.
- Payment states are a small enum (`Pending`, `Completed`, `Failed`) and the reviewed handlers do not establish a modern provider-signed webhook/reconciliation architecture.
- The migration README instructs credential rotation and a full auth/admin/upload/payment/order review before redeployment.

Recommendation: retain this repository as an isolated historical source. Extract requirements and domain lessons selectively after reviewing the remaining authorization, payment, database, and migration code. Do not import its wallet, coupon, invoice, or order workflows into the canonical core without a deliberate redesign.

### 3. pizza_hot — separate product with local cart and mobile app

The repository tree contains 285 entries, including a React Native/Expo 52 mobile app (`mobile/package.json`) and a web cart helper (`assets/js/cart.js`). The inspected web cart stores product name, numeric price, variant, and quantity in browser `localStorage`, then navigates to the store page.

- This proves a browser-local cart helper, not a server-authoritative order/payment service.
- The mobile app has its own Expo/React Native dependency set; this does not establish a shared SENSE commerce backend.
- Keep Pizza Hot as a distinct merchant/project boundary. Reuse general UI patterns only after license/asset review; never reuse its prices or merchant/customer data as SENSE catalog truth.

### 4. urban_symbolic_city/apps/sense-platform — strongest internal-commerce candidate, with release blockers

Positive architecture:
- Internal catalog uses `priceMinor` integer amounts and a three-character currency code.
- Product presentation is normalized to a backend-agnostic contract; the active router uses the internal catalog rather than Shopify GraphQL shapes.
- Checkout requires an authenticated user and creates order/item snapshots.
- Order creation runs inside a database transaction, snapshots item names/prices, decrements inventory, converts the cart, and creates a notification.
- Provider product/service management is scoped through provider roles and includes audit events and admin review.
- Tests cover internal product contract, missing handles, authentication before order creation, checkout rejection for empty/unavailable carts, and deterministic payment/logistics state mapping.
- Shopify smoke test is intentionally skipped and documents the internal catalog as the active source of truth. The presence of an old Shopify adapter is not evidence that Shopify is active.

Important release blockers identified from source:
1. **Anonymous cart access / cart ownership gap.** Cart procedures are public. The cart schema allows nullable `userId`, and `createInternalCart` inserts a cart without assigning a user. `getInternalCart`, add/update/remove cart operations use the cart ID but do not verify an authenticated owner. UUID-style IDs reduce guessing but are not an authorization control if a cart ID leaks through browser state, logs, links, or support.
2. **Stock concurrency.** Checkout checks stock and decrements inventory inside a transaction, which is better than browser-side calculation, but the inspected code does not show row locking or a conditional atomic decrement. Concurrent checkouts may oversell depending on database isolation and constraints. Add an atomic stock reservation/decrement with affected-row validation and concurrency tests.
3. **Integration event processing is not atomic/idempotent under concurrency.** `updateInternalOrderStatus` checks for an existing external event, inserts the event, updates the order, marks the event processed, and inserts a notification as separate operations without a transaction in the inspected function. A concurrent duplicate can race between check and insert; failures can leave partially processed events. The unique external-event constraint helps but needs conflict-safe transactional handling and retry semantics.
4. **Signature verification boundary is not implemented in the reviewed route.** Integration contract schemas carry a `signature` string and pure helpers are named `applyVerifiedPaymentEvent` / `applyVerifiedLogisticsEvent`, but the exposed `receiveStatusEvent` route accepts admin-authenticated input and forwards status fields to the DB updater. The reviewed code does not cryptographically verify a provider signature or bind the event to the order amount/currency at the route/adapter boundary. Admin-only is not equivalent to verified provider webhook processing.
5. **Cart currency consistency.** The cart builder derives currency from the first item; the reviewed order creation code does not reject mixed-currency lines. Add a single-currency invariant or explicit conversion policy.
6. **Partial/empty procedure semantics.** Collection endpoints currently return empty/null placeholders. The cart API has sequential line mutations; failures part-way through multi-line operations can produce partial results unless wrapped transactionally.
7. **Deployment readiness is unproven.** The repo's README previously says migrations were generated but not applied. This audit did not run migrations, build, tests, dependency audit, or a live payment integration. Do not claim production readiness or live booking/payment.

## Canonical SENSE Commerce Core — recommended boundaries

Keep the commerce domain independent from destination discovery, tourism planning, municipal case management, and loyalty accounting, while exposing integration contracts between them.

1. **Catalog & offers:** vendors, products/services, variants, media, localized content, currency, effective-dated prices, inventory policy, publication/review status.
2. **Cart & quote:** authenticated or explicitly guest-owned cart; opaque IDs are not authorization; server-side repricing and stock checks; expiry and quote snapshots.
3. **Order:** immutable line/name/price/tax/shipping snapshots; explicit lifecycle; cancellation/refund records; idempotency keys; audit trail.
4. **Inventory:** reservation, commit/release, concurrency-safe atomic updates, reconciliation.
5. **Payments:** provider adapters with signature verification, amount/currency/order matching, replay protection, idempotent event inbox, reconciliation and refunds. A redirect, WhatsApp message, screenshot, or admin-entered status must never count as proof of payment.
6. **Vendor operations:** role-scoped access, reviewer approval, finance separation, immutable audit events.
7. **Customer data:** data minimization, consent, retention/deletion, secure address handling, no sensitive customer/order data in public static hosting or browser-only storage.
8. **Inclusive experience:** responsive mobile/desktop, Arabic RTL and English LTR, keyboard and screen-reader support, visible focus, contrast, zoom/reflow, touch target sizing, clear error states.

## Next engineering gates

Before any production pilot:
- Close the cart ownership gap; decide whether guest carts are allowed and bind them to a secure guest token with rotation/expiry.
- Add stock concurrency and multi-line cart transaction tests.
- Implement a real payment adapter boundary with cryptographic signature verification and provider-specific replay/idempotency rules.
- Make integration event inbox + order state transition + notification atomic and retryable.
- Validate mixed currencies, price changes, taxes, discounts, shipping, and rounding.
- Review every admin/provider endpoint and object-level authorization.
- Apply migrations only to a disposable test DB first; validate backup/restore and rollback strategy.
- Run install/build/typecheck/unit/integration/accessibility/security/dependency/secret scans.
- Test keyboard, screen reader, contrast, zoom, Arabic RTL/English LTR and mobile layouts.
- Establish license, ownership, contributor, and asset provenance before cross-repository code reuse.

## Sources inspected

- Product portal: https://github.com/Solvanix/Product_Store/blob/d1944a59ffe581085b9c54cdf5ffcaec8a879c56/index.html
- Migration boundary: https://github.com/Solvanix/sense-ecommerce-migration/blob/5a11e79bf8037308513aa9180d5bef948f33436e/MIGRATION-README.md
- Legacy order API: https://github.com/Solvanix/sense-ecommerce-migration/blob/5a11e79bf8037308513aa9180d5bef948f33436e/Sense.Application/UseCases/Order/Commands/CreateOrderAPICommand/CreateOrderAPIHandler.cs
- Legacy order status: https://github.com/Solvanix/sense-ecommerce-migration/blob/5a11e79bf8037308513aa9180d5bef948f33436e/Sense.Application/UseCases/Order/Commands/UpdateOrderStatusCommand/UpdateOrderStatusHandler.cs
- Pizza Hot cart: https://github.com/Solvanix/pizza_hot/blob/6e23f4f7da641e7f5498d87d649712a6f67ea280/assets/js/cart.js
- SENSE internal commerce router: https://github.com/Solvanix/urban_symbolic_city/blob/b97e7e3255dbd24c003d3c192bdba53c7faffa47/apps/sense-platform/server/routers/commerce.ts
- SENSE commerce DB operations: https://github.com/Solvanix/urban_symbolic_city/blob/b97e7e3255dbd24c003d3c192bdba53c7faffa47/apps/sense-platform/server/db.ts
- SENSE commerce schema: https://github.com/Solvanix/urban_symbolic_city/blob/b97e7e3255dbd24c003d3c192bdba53c7faffa47/apps/sense-platform/drizzle/schema.ts
- SENSE provider access: https://github.com/Solvanix/urban_symbolic_city/blob/b97e7e3255dbd24c003d3c192bdba53c7faffa47/apps/sense-platform/server/routers/providers.ts
- SENSE commerce tests: https://github.com/Solvanix/urban_symbolic_city/blob/b97e7e3255dbd24c003d3c192bdba53c7faffa47/apps/sense-platform/server/commerce.router.test.ts


## Clarification: external platform references are repository archaeology, not product direction

The Shopify name above appears only because an inspected legacy adapter/smoke-test file in `urban_symbolic_city/apps/sense-platform` contains that integration name. The review used it to establish whether the old adapter is active; the source indicates the internal catalog is the current source of truth and the Shopify smoke test is skipped. This is **not** a recommendation to adopt Shopify, evidence of a commercial relationship, or a dependency decision.

The product direction is separately recorded in [SENSE Palestinian Marketplace Product Charter](../product/SENSE-PALESTINIAN-MARKETPLACE-PRODUCT-CHARTER-2026-12-23.md): a Palestinian-centred, globally open marketplace for Palestinian products and businesses inside Palestine and in the diaspora, serving customers in Palestine and internationally, with accessibility for disabled users built into every buyer and seller journey. SENSE should own its canonical commerce data and domain rules; external providers, if selected after evaluation, are replaceable adapters only.

This distinction matters: repository audits describe historical code found in repositories; they do not decide the product's mission or authorize an external platform as its foundation.
