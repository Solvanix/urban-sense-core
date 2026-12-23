# SENSE Palestinian Marketplace — Product Charter (Draft)
**Date:** 2026-12-23  
**Status:** Product direction derived from founder's explicit brief; discovery and validation required before implementation.

## 1. Product purpose

SENSE Palestinian Marketplace is a globally accessible marketplace whose central purpose is to connect Palestinian products, makers, brands, businesses, and cultural production with customers in Palestine and worldwide. Eligible sellers may operate inside Palestine or in the Palestinian diaspora. Customers may be located in Palestine or anywhere the marketplace can lawfully and operationally serve.

The marketplace is open and non-exclusionary. Its Palestinian identity defines its mission and focus; it does not imply a blanket exclusion of non-Palestinian customers, partners, service providers, or other complementary products. Seller/product origin and provenance must be described accurately rather than inferred from a name, location, or marketing claim.

## 2. Core principles

1. **Palestinian-centred, globally open:** prioritize discoverability and economic opportunity for Palestinian makers and enterprises, including diaspora businesses, while keeping participation rules transparent and fair.
2. **Accessibility by design:** disabled people are primary users across browsing, search, product detail, checkout, account management, seller tools, customer support, and content. Accessibility is a release criterion, not a later enhancement.
3. **Trust and provenance:** distinguish made in Palestine, Palestinian-owned, Palestinian-designed, Palestinian heritage-inspired, diaspora-produced, and other truthful origin/relationship claims. Do not collapse these into one unverified “Palestinian” badge.
4. **Seller dignity and fair access:** support small producers and cooperatives as well as established brands; provide clear fees, policies, dispute paths, and accessible seller onboarding.
5. **Operational honesty:** show shipping destinations, delivery estimates, taxes/duties, stock and payment options only when supported by current verified data. Never imply worldwide shipping or payment acceptance where unavailable.
6. **Portable product ownership:** SENSE owns its canonical product, seller, offer, order, and customer-domain data and business rules. External commerce, payment, logistics, search, or content providers may be replaceable adapters, not the product's identity or source of truth.
7. **Privacy and safety:** minimize personal data, protect seller and buyer records, use scoped authorization, secure payments through compliant providers, and support retention/deletion rights appropriate to jurisdictions served.

## 3. Audience and marketplace sides

### Buyers
- Residents of Palestine.
- Palestinian communities and diaspora worldwide.
- International supporters, collectors, retailers, and consumers interested in Palestinian products.
- Buyers with disabilities using assistive technology, alternative input, captions, magnification, or simplified interaction.

### Sellers
- Palestinian producers, farmers, artisans, workshops, cooperatives, SMEs, and brands inside Palestine.
- Palestinian-owned or Palestinian-founded diaspora businesses and makers.
- Other sellers or partners where their role is compatible with the marketplace's mission and transparent participation rules.

Seller eligibility and verification must be policy-based, reviewable, and appealable. Do not infer nationality, ethnicity, or ownership from names or appearance.

## 4. Product categories — initial taxonomy proposal

- Food, agriculture, olive products, dates, spices, and packaged goods.
- Crafts, embroidery, textiles, fashion, jewellery, ceramics, glass, wood, and home goods.
- Art, books, publishing, design, music-related merchandise where rights are clear, and cultural products.
- Personal care and natural products, subject to product safety and destination-market rules.
- Sustainable products, reuse, and locally made goods.
- Digital products, creative services, professional services, and experiences, with separate fulfilment rules.
- Curated collections and seasonal campaigns that do not misrepresent origin or provenance.

This taxonomy is proposed, not a confirmed supplier inventory.

## 5. Required marketplace capabilities

### Buyer experience
- Search, filtering, categories, curated collections, seller storefronts, product comparison, wishlists, cart, checkout, order tracking, returns/refunds, reviews with moderation, and customer support.
- Arabic and English as initial product languages, with architecture ready for further languages and locale-specific formats.
- Internationalized currencies, units, addresses, phone formats, taxes/duties disclosure, and destination-aware fulfilment.
- Clear distinction between physical goods, digital goods, services, and experiences.

### Seller experience
- Accessible onboarding and identity/business verification appropriate to risk and jurisdiction.
- Product and variant management, media, stock, effective-dated pricing, shipping profiles, order handling, customer messages, payout status, analytics, and policy guidance.
- Seller roles, delegated staff, audit history, and transparent fees/commissions.
- Low-bandwidth and mobile-first workflows suitable for small producers.

### Marketplace operations
- Moderation, seller verification, product provenance review, prohibited/restricted goods policy, fraud and dispute handling, returns/refunds, tax and compliance workflow, support tools, and auditable decisions.
- Multi-vendor order orchestration, split fulfilment, seller settlement and reconciliation.
- Logistics adapters that can represent domestic, cross-border, diaspora-origin, pickup, and digital fulfilment without promising unsupported routes.

## 6. Global accessibility requirements

Target WCAG 2.2 AA as a minimum design and test target, with manual testing by disabled users and assistive-technology users.

- Semantic structure, screen-reader labels and announcements, meaningful alternative text, accessible names, and correct reading order.
- Full keyboard operation, visible focus, no keyboard traps, logical focus management, and accessible dialogs/menus.
- Text resizing and zoom/reflow without loss of content or functionality; adequate contrast and non-colour-only status cues.
- Captions and transcripts for meaningful audio/video; accessible authentication and error recovery.
- Touch targets and spacing suitable for motor access; avoid time limits where possible.
- Plain-language product, delivery, payment, and return information; predictable layouts and reduced-motion support.
- RTL Arabic and LTR languages tested separately across web and mobile, including mixed-direction prices, codes, addresses, and forms.
- Accessibility validation in product search, filters, image galleries, variant selection, cart, checkout, payment handoff, order tracking, and seller dashboard.

No accessibility conformance claim should be published without documented test evidence and scope.

## 7. Trust, provenance, and seller/product labels

Keep separate, evidence-backed attributes, for example:
- Product made in Palestine.
- Palestinian-owned business.
- Palestinian maker/artist/designer.
- Palestinian diaspora business or production location.
- Palestinian heritage-inspired product.
- Seller located in a stated country/region.

Labels must have definitions, evidence requirements, review dates, correction/appeal routes, and expiry/revalidation where relevant. A product's place of manufacture, seller ownership, designer identity, and cultural inspiration are different facts.

## 8. Global commerce constraints

The system must model, not assume:
- Destination-specific shipping eligibility and restrictions.
- Customs declarations, duties, import taxes, product safety, food/plant/cosmetic rules, and required certificates.
- Payment-provider coverage, payout eligibility, currency conversion, refunds, chargebacks, and settlement timing.
- Multiple fulfilment origins and split shipments.
- Digital product tax and licensing obligations.
- Localized prices versus converted display estimates.
- Data protection and consumer rights in relevant jurisdictions.

Launch countries, payment providers, shipping lanes, and seller eligibility remain discovery decisions. Do not claim “ships worldwide” until tested and contracted.

## 9. Proposed domain boundaries

- **Identity & Access:** buyers, sellers, staff, reviewers, scoped roles and consent.
- **Seller & Provenance:** seller profiles, verification evidence, claims, reviews, appeals.
- **Catalog:** products, variants, categories, media, localized content, attributes.
- **Offers & Pricing:** currency, price validity, discounts, tax treatment, seller terms.
- **Inventory & Fulfilment:** stock, reservations, origin, shipping profiles, fulfilment events.
- **Cart & Checkout:** buyer intent, quotes, server-side repricing, accessible checkout.
- **Orders & Returns:** immutable line snapshots, lifecycle, cancellation, refunds, disputes.
- **Payments & Payouts:** provider adapters, verified webhooks, idempotency, reconciliation.
- **Reviews & Trust:** moderation, fraud signals, reporting, provenance corrections.
- **Accessibility & Localization:** shared acceptance criteria and test suites, not an isolated plugin.
- **Analytics:** seller performance and marketplace impact with privacy-preserving aggregation.

## 10. Non-goals and guardrails

- Do not make Shopify, or any other external SaaS commerce platform, the assumed foundation or canonical data source.
- Do not turn the marketplace into a Pizza Hot storefront or a local-only municipal shop.
- Do not assume every seller is in Palestine or every buyer is Palestinian.
- Do not claim all products are Palestinian-made without verifiable provenance.
- Do not claim universal shipping, payment coverage, accessibility compliance, or legal compliance without evidence.
- Do not merge tourism booking, municipal case management, loyalty accounting, or media publishing into the commerce database; integrate through explicit APIs/events.
- Do not expose sensitive seller or buyer data to public static pages or browser-only storage.

## 11. Validation and delivery sequence

1. Conduct discovery with Palestinian producers inside Palestine and diaspora sellers, buyers in Palestine and target overseas markets, logistics/payment providers, and disabled users.
2. Select a small pilot cohort and a limited set of product categories and destinations based on verified fulfilment feasibility.
3. Define seller/provenance policy, marketplace fees, returns, dispute handling, and data governance before onboarding real sellers.
4. Build an accessible catalog and seller storefront prototype with real content and validated seller workflows.
5. Add server-authoritative cart, quote, order, inventory reservation, payment adapter and reconciliation.
6. Pilot only supported origin-destination lanes and clearly disclose limitations.
7. Expand categories, languages, countries, and partners using measured conversion, fulfilment, accessibility, seller economics, and customer support outcomes.

## 12. Open decisions — not to be guessed

- Initial launch destinations and languages beyond Arabic/English.
- Seller eligibility and acceptable evidence for Palestinian identity/origin claims.
- Initial categories and regulated-product exclusions.
- Marketplace commission, subscriptions, listing fees, and payout policy.
- Payment providers and payout access by seller country.
- Shipping/fulfilment partners, packaging standards, returns addresses, and customs support.
- Whether digital goods/services are in the first release or a later bounded domain.
- Accessibility research partners and test-user recruitment.
- Data hosting, retention, privacy notices, and jurisdictional legal review.

## 13. Success measures

Measure by cohort, country, category, seller type, and accessibility task completion where lawful and privacy-safe:
- Verified active sellers and products; share with reviewed provenance.
- Seller onboarding completion and time-to-first-listing.
- Search-to-product and product-to-checkout conversion.
- Checkout completion by assistive technology and device class.
- Fulfilment success, delivery accuracy, cancellation, returns, refunds, disputes.
- Seller net earnings after fees and fulfilment costs.
- Buyer repeat rate and support resolution time.
- Accessibility defects by severity and time-to-fix.
- Share of orders reaching supported Palestinian sellers and diaspora businesses, with transparent methodology.

**Current maturity:** product direction and proposed requirements only. No marketplace launch, supplier network, payment coverage, shipping coverage, accessibility certification, or legal clearance is asserted by this document.
