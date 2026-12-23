# Commerce repository audit — Pizza Hot and Smart-Store

**Review date:** 2026-12-23  
**Scope:** read-only GitHub metadata, recursive trees, selected storefront scripts, catalog/rules, security notes, and Smart-Store pages.  
**Not performed:** local install, execution, tests, payment simulation, production access, deployment, or changes to the reviewed repositories.

## Executive decision

Neither reviewed storefront should be treated as a production-ready SENSE commerce engine based on the inspected evidence.

- `pizza-hot-ps/store` is a 46-entry static storefront with a real product catalog and client-side cart/discount/order-message logic. Its own SECURITY.md explicitly says the current version is a static/local experience and that localStorage is not a production order database. The admin page is deliberately disabled pending a secure backend.
- `Urban-Rise/Smart-Store` is a 25-entry static HTML/CSS/JavaScript shell. Its README describes Angular and .NET backend modules, orders, payments, installments, reviews, AI and a 3D-printing hub, but those components are absent from the inspected default-branch tree. The inspected checkout page is a placeholder and the only shared script uses alert() placeholders.
- The three collaborator repositories `PIZZAHOT-PS/app`, `PIZZAHOT-PS/store`, and `PIZZAHOT-PS/website` are currently empty repositories (their branch list is empty despite metadata naming main as default). No source tree was available to compare. Access metadata showed push/pull/triage but not admin; this does not establish ownership.

## 1. pizza-hot-ps/store

Repository ID: 1044023774  
Default branch: main  
Inspected commit: `40ecf2418b196a8d0edad194b8e1a4d11f98eea6`  
Tree entries: 46  
License metadata: not established in this review.

### What exists

- Static Arabic storefront pages, product catalog and image assets.
- Product catalog in `assets/data/catalog.json`, with categories, size variants, enabled flags and displayed prices.
- Discount rules in `assets/data/rules.json`, evaluated by browser-side JavaScript.
- Cart data in browser `localStorage`.
- Order message construction and WhatsApp handoff logic.
- Order history and price-review pages that read/write browser localStorage.
- `SECURITY.md` documents the intended security boundary and explicitly says this is not a production order-management system.

### Material findings

1. **No authoritative order backend observed.** `cart.js` stores carts in localStorage. `order_history.html` reads orderHistory from localStorage. This is browser-local state, not a shared order database or secure staff queue.
2. **Client-controlled prices and quantities.** Cart entries include item, price and qty supplied to the browser-side cart API. Totals and discounts are calculated client-side. A production service must re-fetch product/variant prices and validate quantities, availability, delivery and discount eligibility server-side.
3. **Customer data exposure risk.** `price.html` reads pending orders from localStorage and builds HTML rows from item values. `order_history.html` inserts locally stored order content into innerHTML. Treat stored content as untrusted; use safe DOM text APIs and a server-side authorization boundary before any customer data is displayed.
4. **Admin disabled by design.** `admin_orders.html` currently displays a warning that the page is disabled. `SECURITY.md` says a prior version exposed a password in public HTML and displayed browser-stored orders; it instructs maintainers to invalidate that old password and not reuse it. Do not re-enable the old approach.
5. **WhatsApp handoff is not payment confirmation.** Message construction and opening a WhatsApp URL can support a manual order inquiry/confirmation workflow, but it does not prove order acceptance, payment settlement, stock reservation, or delivery.
6. **Discount engine requires server-side reimplementation.** Rules are stored as JSON and applied in browser code. A backend must validate coupon scope, stacking, order date/time, channel, maximum discount, currency precision, and replay/idempotency. Never trust a browser-calculated final total.
7. **Catalog integrity needs validation.** Product variants and image references should be checked against actual files and an approved source of truth; displayed prices need owner confirmation and an effective date before live use.

### Safe reuse recommendation

The catalog taxonomy, Arabic product naming, variant presentation, visual assets (subject to rights confirmation), and customer-facing order-summary pattern may be useful as a **reference** for a SENSE multi-vendor commerce product. Do not reuse its localStorage order model, client-authoritative price logic, disabled admin workaround, or direct browser-to-WhatsApp flow as a production backend.

## 2. Urban-Rise/Smart-Store

Repository ID: 1122899536  
Default branch: main  
Inspected commit: `4e5a58f06be6f36dc04d959b2f6628ecdc1d696b`  
Tree entries: 25  
License: Apache-2.0.

### What exists

- Static pages: landing, about, account, catalog, cart, checkout, orders, product, reviews and contact.
- One small JavaScript file with basic page logging and an alert-based addToCart placeholder.
- CSS and documentation describing a wider proposed store.

### Documentation/code mismatch

The README lists `Frontend/maba-client` Angular and `Backend/MABA.Api`, `MABA.Core`, and `MABA.Infrastructure` .NET projects, plus orders, payments, installments, AI, reviews and a 3D-printing hub. None of these directories or implementation files appear in the inspected 25-entry tree. The checkout page only asks the visitor to enter details; it does not show a functional form or payment integration. The current repository is therefore a static concept/demo shell, not evidence of the described full commerce system.

### Safe reuse recommendation

The page inventory and product-domain ideas may inform SENSE's future commerce requirements. Do not import claims about payment, invoices, installments, AI or 3D-print workflows into SENSE status reporting. Any reuse of source code must retain Apache-2.0 notices and be checked for third-party assets and contributor rights.

## 3. PIZZAHOT-PS collaborator repositories

- `PIZZAHOT-PS/app`: repository ID 1014036953; no branches returned.
- `PIZZAHOT-PS/store`: repository ID 1014035309; no branches returned.
- `PIZZAHOT-PS/website`: repository ID 1014028234; no branches returned.

No source code could be inspected in these repositories at the time of review. Do not infer that they are duplicates of `pizza-hot-ps/store` or that one is the successor of another based on names alone. Their GitHub repository IDs differ.

## SENSE commerce architecture decision

Build a canonical SENSE commerce capability as a product domain, not as a direct merge of these storefronts.

Recommended bounded modules:
1. **Catalog service:** products, variants, media, vendors, stock state, pricing and effective dates.
2. **Cart and quote:** temporary customer intent; server recalculates every line and discount.
3. **Order service:** immutable order snapshot, status lifecycle, cancellation/refund records and idempotency keys.
4. **Payment adapter:** provider-verified callbacks/webhooks and reconciled payment state. A redirect, message, screenshot or browser state is not proof of payment.
5. **Vendor operations:** authenticated roles, scoped access, audit history and fulfillment.
6. **Customer privacy:** minimum necessary contact/address data, explicit purpose, retention/deletion controls and no customer data in public static hosting or browser-only storage.
7. **Inclusive storefront:** mobile-first responsive layouts, Arabic RTL and English LTR, keyboard and screen-reader operation, contrast, zoom/reflow, visible focus and adequate touch targets.

### Release gates

- Server-side product/price/quantity/discount validation with regression tests.
- Authenticated staff access and object-level authorization for every order.
- Payment state derived only from verified provider events and reconciled against provider records.
- Transactional order creation, stock reservation policy, idempotency and safe retries.
- Safe output encoding and input validation; no untrusted values interpolated into innerHTML.
- Security review, dependency audit, secret scan, backup/restore test and incident process.
- Accessibility testing across mobile/desktop and RTL/LTR.
- Owner-approved catalog, prices, delivery rules, privacy notice and operating procedures.

## Evidence limits

This is a bounded source review. It does not establish live availability, business ownership, operational use, current prices, payment-provider connectivity, successful customer orders, legal rights to images or third-party content, or production security. All such claims require separate evidence and authorization.
