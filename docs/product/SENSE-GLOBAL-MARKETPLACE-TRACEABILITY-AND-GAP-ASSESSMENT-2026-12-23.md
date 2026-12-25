# SENSE Global Marketplace — Existing-Code Traceability & Gap Assessment

**Date:** 2026-12-23  
**Status:** Source-level assessment; no code implementation or production validation.  
**Scope:** Compare the global marketplace charter with inspected source in `Solvanix/urban_symbolic_city/apps/sense-platform` and the previously reviewed SENSE commerce candidates. This document records what the inspected code demonstrates, not what product names or README claims imply.

## 1. Executive finding

The inspected SENSE-associated code provides a useful starting point for **provider onboarding, basic product/service records, a limited internal catalog, carts, and authenticated order creation**. It does not yet implement the global Palestinian marketplace described in the charter. In particular, the source does not establish country markets, diaspora-led local market operations, provenance evidence, international shipping, customs/tax calculation, global payment collection or seller payouts, multi-origin fulfilment, localized country storefronts, returns/refunds/disputes, or end-to-end accessibility evidence.

The recommended direction is an additive domain evolution around the existing internal commerce source of truth—not a platform swap, not a Pizza Hot store, and not a wholesale import of the legacy .NET migration snapshot. The next phase should remain a source audit and bounded architecture/design work until the product and operational decisions are validated.

## 2. Evidence-based traceability matrix

| Charter requirement | Existing source evidence | Assessment | Gap / risk | Next step |
|---|---|---|---|---|
| Shared internal catalog and product ownership | `commerceCatalogItems` is documented in schema as internal SENSE source of truth; products are exposed through internal catalog procedures. | **Partial foundation** | Catalog is a single flat listing; no country-market visibility, localized content model, provenance claims, or category/collection implementation is demonstrated. | Preserve internal canonical catalog; define localized product content, market availability, taxonomy, provenance and publication policy. |
| Seller/provider accounts | `providers`, `providerMembers`, provider products/services, audit events; provider router has scoped role checks and admin review queue. | **Partial foundation** | Provider profile does not include operating country, registration jurisdiction, diaspora-market role, verification evidence, appeals, or market membership. | Define seller identity/business verification as evidence records with review/expiry/appeal; separate seller location, ownership claim, production origin and market role. |
| Diaspora entrepreneurs and communities operate local markets | Provider owner/member roles exist; members can be invited with manager/editor/finance_viewer roles. | **Not implemented as a market network** | No country-market entity, market lead, community/association role, distributor/retailer role, local operator agreement, territory scope, or market lifecycle. | Introduce a Country Market domain and scoped market memberships; pilot Germany, Mexico and Switzerland as discovery candidates only, not live markets. |
| Palestinian provenance and product origin | Provider/catalog products have name, description and image fields; no inspected provenance evidence model. | **Not implemented** | Cannot reliably distinguish made in Palestine, Palestinian-owned, diaspora-produced, Palestinian-designed, or heritage-inspired. Risk of misleading labels. | Create claim types, evidence attachments, reviewer decisions, review dates, correction/appeal and public label rules. |
| Categories and curated collections | Commerce router returns an empty collections list and null collection lookup. Product list accepts a collection handle but does not apply it. | **Stub / incomplete** | No functional taxonomy or collections demonstrated. | Design category/collection model with localized names, market-specific merchandising, moderation and accessibility metadata. |
| Multi-language and locale | No localized product fields or country locale model were found in inspected commerce schema/router. | **Not demonstrated** | Arabic/English UI support elsewhere does not establish localized catalog, German/Spanish or country-specific formatting. | Add translation-ready fields and locale-aware formatting; prioritize Arabic/English foundation then validate German/Spanish needs with market research. |
| Multi-currency and pricing | Catalog uses integer `priceMinor` and three-character currency; provider product/service defaults currency to SAR. | **Partial foundation** | Checkout takes currency from first cart row; mixed currencies are not rejected or converted. No exchange-rate source, price lists, localized price policy, FX disclosure or currency-specific payout model. | Enforce one currency per order or explicit quote conversion; define market price lists, effective dates, rounding and FX disclosure. |
| Cart ownership and buyer journey | Cart endpoints are public; schema permits nullable `userId`; create flow inserts cart without user binding; operations accept cart ID. | **Security blocker** | Cart ID possession acts as access; no authenticated owner or secure guest-token binding is shown. | Bind carts to authenticated user or expiring secure guest token; enforce ownership on every read/write and test IDOR scenarios. |
| Checkout and order records | Protected checkout creates order snapshots and uses a DB transaction; order is linked to user. | **Partial foundation** | Shipping is a single name/phone/address string; no validated destination country, quote, shipping method, duties/taxes, address schema or split shipment model. | Add structured addresses and destination eligibility; quote before order; immutable line, tax, discount, shipping and currency snapshots. |
| Multi-vendor and multi-origin fulfilment | Order item stores providerId; order has a single fulfillment status and one external shipment reference. | **Partial foundation** | No shipment entities per seller/origin, warehouse/stock location, split order, tracking events per parcel, pickup or digital fulfilment. | Model fulfilment groups/shipments per seller and origin; keep order as buyer-level aggregate. |
| Shipping lanes and customs | No shipping profiles, carrier adapters, lane rules, customs declarations, duties or restrictions found in inspected commerce schema. | **Not implemented** | Cannot claim Germany/Mexico/Switzerland or worldwide delivery. | Build destination-origin capability registry; integrate providers only after contracts, service tests and legal review. |
| Payment collection and reconciliation | Order has paymentStatus and externalPaymentReference; admin route can receive a status event. | **Not production-grade / unverified** | Reviewed route does not verify provider signatures or bind amount/currency; admin-authenticated status updates are not proof of payment. No provider coverage matrix or reconciliation workflow. | Design payment adapter, signed webhook verification, amount/currency/order binding, replay protection, idempotent event inbox and reconciliation. |
| Seller payouts and settlement | Provider schema has manual_invoice, bank_reference, platform_wallet and payout reference fields. | **Placeholder-level capability** | These are profile fields, not a ledger, payout eligibility, balance, settlement, reconciliation or country-specific payout execution. | Do not call this a payout system. Design a separate auditable seller ledger and payout workflow after provider/legal assessment. |
| Returns, refunds and disputes | Order status includes cancelled/refunded; payment status includes refunded. | **Status labels only** | No return request, RMA, refund transaction, partial refund, dispute evidence, appeal, policy clock or customer/seller workflow demonstrated. | Model return/refund/dispute cases and immutable financial events separately from order status. |
| Accessibility | Provider services have `accessibilityNotes`; other reviewed project docs mention accessibility. | **Not demonstrated for marketplace journeys** | Notes fields do not prove accessible buyer/seller UI, WCAG conformance, assistive-tech compatibility or manual testing. | Build accessible acceptance criteria and test search, product, cart, checkout, seller onboarding/dashboard with disabled users and assistive technology. |
| Privacy and data governance | Provider role checks and audit events exist in source. | **Partial foundation** | No complete review of consent, retention, deletion, export, cross-border transfer, support access or sensitive verification evidence controls. | Threat-model seller/buyer data; segregate private verification evidence; add retention and access policies by jurisdiction. |
| Marketplace analytics | No country-market operating metrics or diaspora network attribution found in reviewed commerce domain. | **Not implemented** | No trustworthy measurement of market activation, partner contribution, seller economics or accessibility outcomes. | Define privacy-preserving metrics by country, seller cohort, fulfilment lane and accessibility task. |

## 3. What the existing code can responsibly be called

- A provider profile and membership workflow with basic role scoping and admin review.
- A provider product/service draft and publication workflow.
- An internal product/service catalog with integer minor-unit prices.
- A basic cart and authenticated order-creation path.
- An order status/event mechanism that requires security and reliability hardening.

It should **not** currently be described as a global marketplace, diaspora market network, international shipping platform, seller payout system, fully accessible commerce experience, or production payment service.

## 4. Candidate architecture additions — design only

These are proposed domain concepts, not existing tables or completed implementation:

1. **CountryMarket:** country/region, lifecycle status, supported locales/currencies, operator, verified capabilities, launch gates, review date.
2. **MarketMembership:** person/organization, country market, role (market lead, community partner, seller, distributor, retailer, fulfilment partner, support), scope, agreement and status.
3. **SellerVerificationCase:** business identity, jurisdiction, evidence references, review decision, expiry, appeal and audit history. Keep sensitive evidence private.
4. **ProvenanceClaim:** claim type, subject product/seller, evidence, reviewer, status, validity window, public wording and correction path.
5. **LocalizedCatalogContent:** locale, translated title/description, units and content review state.
6. **MarketOffer:** product, market, currency, price validity, sale restrictions and disclosure rules.
7. **FulfilmentOrigin / ShippingProfile / Shipment:** origin, eligible destinations, restrictions, carrier, tracking, split shipment and return route.
8. **PaymentAccount / SellerLedger / Payout:** provider eligibility, settlement currency, immutable entries, reconciliation and payout status.
9. **ReturnCase / Refund / Dispute:** policy deadlines, reason, evidence, decisions, partial/full financial movements and appeals.
10. **MarketPartnerAgreement:** partner type, responsibilities, territory, commercial terms, data scope and termination/review.

Avoid implementing all entities at once. First validate market operations and the legal/commercial feasibility of one origin-to-destination lane with actual participants.

## 5. Country-market activation model

Germany, Mexico and Switzerland are **candidate discovery markets**, not live or approved launch destinations. Each should pass the same evidence gates:

- Identify Palestinian entrepreneurs, business owners, community organizations and potential operators willing to participate.
- Validate a real buyer segment and product/category demand, not only community presence.
- Confirm seller eligibility, provenance rules and local partner responsibilities.
- Confirm legal entity/merchant-of-record requirements, consumer protection, tax/VAT/import rules and restricted-product obligations.
- Verify payment collection and seller payout availability for the actual seller country and business type.
- Verify shipping from the actual fulfilment origin to the destination, customs process, costs, delivery expectations and returns route.
- Confirm local language, customer support and accessible buyer/seller operations.
- Run a small cohort pilot with transparent limitations and measured seller economics.

A market becomes **active** only after these gates are evidenced. A community contact, prospective distributor, social-media audience or expressed interest is not enough.

## 6. Recommended next engineering slices

**Slice A — low-risk product/architecture specification:** country-market lifecycle, roles, partner types, provenance vocabulary and evidence model. No schema migration yet.

**Slice B — existing commerce security review:** cart ownership, provider product ownership checks, member management boundaries, admin review permissions, and webhook trust boundary. Write tests before changing behavior.

**Slice C — catalog foundations:** category/collection implementation, localized content, provenance claim display rules, and market visibility. Keep data model backward-compatible where possible.

**Slice D — commercial feasibility:** map seller countries, payout eligibility, origin-destination shipping lanes, taxes and returns before implementing global checkout.

**Slice E — accessibility:** define and run buyer/seller task tests on mobile and desktop, Arabic RTL and LTR, keyboard, screen reader, zoom/reflow, contrast and motor access.

Do not begin a large global checkout rewrite until slices A, B and D establish the product and operational boundaries.

## 7. Source evidence reviewed

- `Solvanix/urban_symbolic_city/apps/sense-platform/server/routers/commerce.ts`: public cart procedures, protected checkout, empty collection procedures, admin-only status-event route.
- `Solvanix/urban_symbolic_city/apps/sense-platform/server/db.ts`: cart creation without user binding; order transaction and snapshots; status-event processing sequence.
- `Solvanix/urban_symbolic_city/apps/sense-platform/drizzle/schema.ts`: provider, membership, product/service, internal catalog, cart, order and integration-event structures.
- `Solvanix/urban_symbolic_city/apps/sense-platform/server/routers/providers.ts`: provider role checks, memberships, products/services, admin review and profile payout fields.
- `Solvanix/urban_symbolic_city/apps/sense-platform/server/commerce.router.test.ts`: internal catalog contract, missing handle, external identifier rejection and authentication-before-order tests.
- `docs/product/SENSE-PALESTINIAN-MARKETPLACE-PRODUCT-CHARTER-2026-12-23.md`: founder-led product direction and global marketplace requirements.

**Validation boundary:** source inspection only. No tests, migrations, build, accessibility audit, payment integration, logistics integration, live market research, or production deployment was run as part of this assessment.
