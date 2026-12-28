# Accessibility intake v1

A structured review draft of offer characteristics, not a rating or a declaration that a trip, venue or product is accessible. No diagnosis, disability status, medical record, name or contact information is collected by this contract.

`sense.accessibility-intake.v1` is embedded in `sense.provider-offer-review.v1`. Each feature has a stable identifier, selfStatus (`unknown`, `reported-available`, `reported-unavailable`), optional observation date (ISO YYYY-MM-DD or null), source (provider-self-report or null), and reviewStatus (always `not-reviewed` in this prototype). A self-report is neither a verified field inspection nor an assurance to a visitor; the parent review packet remains awaiting-human-review and not authorized for publication. Missing, malformed and unsupported entries cannot become verified. Separate product and experience drafts are kept apart.

| Experience features | Product features |
| --- | --- |
| step-free | description |
| distance-info | packaging |
| rest-seating | ordering |
| accessible-toilet | |
| low-noise | |
| accessible-transport | |
| communication | |

A visitor may ask about these experience features without declaring a diagnosis. The visitor view must show unknown until independent, scope-specific authorized evidence is actually available; do not use self-reports or a missing response as suitability/booking approval. Do not transfer the provider's private record to the visitor, and do not silently save or transmit visitor access preferences.

Future authenticated review: require an authorized role, scope, source, observation date, review date, decision and reason plus change history; validate current conditions and permissions before showing any verified public attribute. A reviewer must check details rather than approve solely on a checkbox. Test invalid and stale records, separate roles, non-disclosure, Arabic/English, keyboard and screen reader, and representative users before any conformance claim. No API, shared DB, authorization service or live field assessment is introduced by this draft.
