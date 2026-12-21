# SENSE multilingual tourism foundation

## Decision
Build a scalable localization foundation, not a set of duplicated pages. Keep Arabic and English as launch languages, prioritize additional locales using visitor evidence and partner demand, and keep every translation's review status visible to editors.

## Evidence and market interpretation

- WAFA reported that, before October 2023, Bethlehem's leading visitor nationalities included Americans (14%), Russians (6%), Romanians (6%), Poles (6%), Italians (4%) and Spaniards (4%). Overnight stays included Romanians (20%), Poles (15%), Americans (12%) and Indians (9%). These are historical pre-war figures, not a forecast for 2026. Source: https://english.wafa.ps/Pages/Details/140054
- A Bethlehem sociolinguistic study identified Italian, German, French, Russian and Spanish among prominent pilgrim languages; it also observed Dutch/Scandinavian, Japanese and Chinese. Source: https://www.researchgate.net/publication/309512784_Languages_in_Bethlehem_The_sociolinguistic_transformation_of_a_Palestinian_town
- PCBS first-half 2026 hotel data describes a materially different market: 60% of guests were Palestinians residing in 1948 territories, 28% domestic, and 12% other nationalities. This cautions against treating historical inbound visitor shares as current demand. Source: https://pcbs.gov.ps/en/post-details/?postId=27165
- Historical 2018 arrival data lists 45,085 South Korean visitors, indicating a measurable historical market but not current demand. Source: https://countryeconomy.com/trade/international-tourism/israel?year=2019

## Recommended rollout

### Tier 0 — launch foundation
- Arabic (ar, RTL)
- English (en, LTR)

### Tier 1 — first translation wave
- French (fr)
- German (de)
- Russian (ru)
- Italian (it)
- Spanish (es)
- Polish (pl)
- Romanian (ro)

### Tier 2 — pilot-ready / demand validated
- Turkish (tr)
- Hindi (hi)
- Simplified Chinese (zh-Hans)
- Indonesian (id)
- Filipino (fil)
- Korean (ko)
- Japanese (ja)
- Portuguese (pt)
- Dutch (nl)
- Ukrainian (uk)
- Consider Greek (el) and Armenian (hy) for religious and heritage experiences.

Korean belongs in the architecture and pilot registry. Start with a reviewed sample (welcome, destination summary, wayfinding, visitor etiquette and accessibility information), then decide on wider rollout using partner enquiries, analytics and search demand.

India is multilingual: do not assume Hindi covers all visitors. English is a practical bridge; consider Bengali, Tamil, Telugu and Punjabi as targeted content packs when partner or visitor evidence supports them.

## Product requirements

1. Use one locale registry and typed message catalogs; avoid scattered inline language checks.
2. Store translated place names, summaries, narratives, route instructions, service labels and safety notices as localized content with source language, reviewer, verification status and last-updated date.
3. Machine-generated translations remain drafts until human review. Route, safety and accessibility instructions require human verification.
4. Arabic uses RTL; other initial locales use LTR. Handle mixed-script addresses, numerals and brand names with bidi isolation.
5. The language selector works on mobile and desktop, supports keyboard and screen readers, and remembers the visitor's explicit choice. Never rely solely on inferred location.
6. Format dates, numbers and plural forms by locale. Add localized metadata and hreflang where supported.
7. Missing translations fall back transparently to the source language and are visible to editors.
8. Translation must not turn unverified destination/accessibility claims into verified claims.
9. Implement shared navigation and the public tourism journey first; then extend to the mobile app and operational workspaces.

## Acceptance criteria

- Arabic and English remain complete and usable.
- Locale switching updates content and direction without clipping on narrow mobile screens or desktop.
- Keyboard and screen-reader use is tested for the selector and navigation.
- Tests cover locale persistence, missing-key fallback, RTL/LTR, mixed-direction strings and accessibility labels.
- Korean is pilot-ready but not represented as fully translated until human review is complete.
- A language-priority review uses actual visitor/partner analytics and not assumptions alone.

## Competitor differentiation

Language switching, automatic translation and multilingual place pages are common capabilities in global tourism platforms. SENSE should not claim those as unique. The differentiating opportunity is a Palestinian destination knowledge layer where each localized visitor claim retains provenance, human verification, accessibility evidence and local context across the visitor journey.
