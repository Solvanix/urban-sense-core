# SENSE Feedback & Experience Intelligence
**Product concept and pilot specification**  
**Status:** Proposed product specification — not implemented  
**Initial pilot context:** SENSE tourism experience, Al-Eizariya  
**Owner/product direction:** SENSE

## 1. Purpose
Create a feedback and experience-intelligence capability that helps SENSE understand and improve visitor experiences across the guide, tour, destination, learning experience, and service providers. Feedback may be collected during or after an experience through short oral interviews, written forms, accessible mobile pages, QR links, or assisted tablet workflows.

This product is inspired by the structure of feedback and self-assessment encountered during the Maharat learning-platform audit. It is a separate SENSE product domain: course/platform feedback data must never be mixed with visitor, guide, tour, or destination feedback.

## 2. Product boundaries and principles
- Separate the experience dimensions so that a guide is not penalized for infrastructure or destination conditions outside the guide's control.
- Treat question sets and scoring as research hypotheses until tested with visitors and guides.
- Do not publish rankings, public ratings, or automated performance judgments without contextual review, fairness checks, and an explicit approved policy.
- Support anonymous feedback where feasible; explain when a response is identifiable and why.
- Collect only information necessary for a stated purpose. Demographic questions are optional by default and require a documented reason.
- AI may summarize, translate, cluster themes, and flag possible issues. It must not silently alter responses, infer sensitive traits, determine employment outcomes, or publish conclusions without human review.
- Feedback collection must not interrupt, pressure, or disadvantage a visitor who declines.

## 3. Audiences and roles
- Visitor / tourist / guest: submits feedback about an experience.
- Tour guide: may review their own feedback in context and respond through an approved process.
- Experience host / service provider: receives relevant feedback about their service only.
- SENSE experience operator: configures surveys, access, retention, and response workflows.
- Authorized reviewer / destination partner: sees only scoped, purpose-appropriate aggregate or case data.
- Analyst: reviews de-identified trends and evidence.
- Administrator / privacy owner: manages permissions, consent language, retention, export, and deletion workflows.

## 4. Product modules
1. **Visitor Feedback:** overall visitor experience and optional free-text feedback.
2. **Guide Evaluation:** knowledge and accuracy, clarity, interaction, question handling, time management, group facilitation, and responsiveness to different participant needs.
3. **Tour Evaluation:** route organization, stop selection, pacing, timing, safety, comfort, and fit with stated expectations.
4. **Destination Feedback:** signage, cleanliness, facilities, accessibility, public information, and local services.
5. **Learning & Cultural Experience:** understanding of place/history, storytelling clarity, engagement, and respectful representation.
6. **Provider Evaluation:** a specific host or service provider, separate from guide and destination scores.
7. **Destination Insights:** aggregate dashboards, trends, response coverage, and improvement actions.
8. **AI Feedback Analyst:** human-reviewed summaries, themes, translation assistance, and suggested follow-up actions.

## 5. Collection channels and interaction modes
- QR code to a responsive web form.
- Direct mobile link shared after a tour.
- Guide- or staff-assisted tablet flow.
- Short oral interview with consent, entered by an authorized interviewer.
- Voice response only where the visitor chooses it and the interface clearly explains recording, transcription, access, and deletion.
- Paper/offline fallback with controlled later entry.
- Multilingual question and consent content, with language recorded separately from inferred identity.

A visitor must be able to skip any non-required question, stop at any point, and submit without creating an account unless a clearly explained follow-up requires contact details.

## 6. Research question bank (prototype only)
These are candidate prompts for pilot testing, not validated scales.

### Guide
- How well did the guide understand and explain the place?
- Were the explanations clear and easy to follow?
- Did you have enough opportunity to ask questions or interact?
- Was time managed well across stops?
- Did the guide respond respectfully to different participant needs?
- What did the guide do particularly well?
- What could improve the guiding experience?

### Tour
- Did the route and sequence of stops make sense?
- Was the pace and duration suitable?
- Did you feel adequately informed about safety and access?
- Which stop or part of the tour was most valuable?
- What should change in the tour design?

### Destination
- Were directions and signs understandable?
- How would you describe cleanliness and available facilities?
- Were access information and alternatives clear before arrival?
- What destination improvement would most help visitors?

### Learning and cultural experience
- Did the experience help you understand the place and its stories?
- Were stories presented clearly, respectfully, and with appropriate context?
- What is one thing you learned or will remember?

### Overall
- Did the experience meet your expectations?
- What was the most memorable part?
- What would you change?
- May SENSE contact you about this feedback? (separate, optional consent and contact field)

Avoid forcing every visitor through every section. Use short, context-triggered question paths.

## 7. Accessibility and inclusive interaction
Target WCAG 2.2 AA as the design baseline, subject to testing and evidence. Requirements:
- Mobile-first responsive layouts and RTL/LTR support.
- Keyboard-only operation, visible focus, semantic labels, and screen-reader announcements.
- Large touch targets, zoom/reflow, sufficient contrast, and text resizing.
- Plain-language questions, one concept per question, clear progress, save/continue only where safe.
- No drag-only, timed, color-only, or audio-only interaction.
- Captions/transcripts and text alternatives for audio/video instructions.
- Voice input is optional and always paired with a non-voice alternative.
- Oral interview mode must be respectful, private where possible, and never presume inability or disability.
- Do not infer accessibility needs from demographic or response data; ask about access barriers only when relevant and optional.
- Test with people with varied visual, hearing, motor, cognitive, and communication access needs, with consent and appropriate compensation where feasible.

## 8. Data model (conceptual)
- ExperienceSession: session_id, experience_type, destination_id, route_id, guide_id (optional), provider_id (optional), occurred_at, language, channel.
- FeedbackResponse: response_id, session_id, submitted_at, anonymity_mode, consent_version, purpose, status.
- FeedbackAnswer: answer_id, response_id, dimension, question_id, answer_type, answer_value, optional_text.
- FeedbackSubject: subject_type (guide/tour/destination/provider/learning), subject_id.
- FollowUpPermission: response_id, permission, contact_reference (separately stored and access-controlled).
- ReviewAction: response_id, reviewer_id, action, rationale, timestamp.
- ImprovementAction: issue/theme, owner, due_date, status, evidence_reference.
- AuditEvent: actor, action, object, timestamp, reason.

Do not store raw voice recordings by default. If voice capture is enabled after a separate approval, define retention, encryption, access, transcription review, and deletion before launch. Avoid collecting precise location or personal identity unless operationally necessary and consented.

## 9. Analytics and fairness safeguards
- Report response counts and response rates with denominators where known; disclose sampling limitations.
- Segment only where sample sizes protect privacy and avoid misleading comparisons.
- Keep guide, tour, destination, and provider dimensions separate in charts and exports.
- Show qualitative themes with representative, de-identified excerpts only after human review.
- Do not treat satisfaction as proof of factual accuracy, safety, accessibility, or service quality.
- Do not compare guides without accounting for tour type, group context, language, duration, and sample size.
- Track improvement actions and whether they were resolved; do not equate a high score with an effective improvement process.

## 10. AI use and human control
Permitted candidate uses:
- Summarize open text and oral-interview transcripts.
- Suggest themes and route comments to the relevant dimension.
- Translate with a visible machine-assisted label and human correction path.
- Detect duplicate/spam-like entries for review, not silent deletion.
- Draft improvement actions for an authorized person to accept, edit, or reject.

Prohibited without a separately approved policy and evidence:
- Autonomous public ratings or leaderboards.
- Automated disciplinary, hiring, payment, or contract decisions.
- Sensitive-trait inference or emotion/personality inference.
- Rewriting visitor statements as if they were verbatim.
- Publishing a response, quote, or case without permission and review.

## 11. Competitor and market-intelligence workstream
No claim of uniqueness or superiority is made in this specification. Before product design freeze, research three levels separately:
- Global: established experience-feedback, survey, review-management, and tourism guest-feedback products.
- Regional: products and service practices used in Middle East / Arabic-speaking tourism markets.
- Local: Palestinian tourism operators, guides, attractions, municipalities, visitor centers, and feedback channels.

For each competitor, record: product category, target user, collection modes, guide-level feedback, tour/destination separation, multilingual support, accessibility evidence, privacy controls, analytics, integrations, pricing evidence, and gaps. Distinguish observed facts from marketing claims and unavailable information. Compare against SENSE's verified capabilities only.

## 12. Al-Eizariya pilot plan
1. Map the visitor journey and identify suitable feedback touchpoints without disrupting the tour.
2. Interview a small, diverse group of visitors and guides to validate wording, timing, language, and trust.
3. Co-design a short guide form, a short tour form, and a destination issue prompt.
4. Prototype QR/mobile and assisted oral-entry modes.
5. Run usability and accessibility tests before live collection.
6. Conduct a limited, consent-based pilot with clear notice and a named data owner.
7. Review sample limitations, complaints, access barriers, and improvement actions with human reviewers.
8. Decide whether to iterate, expand, or stop based on documented evidence.

Do not invent a target sample size, baseline, satisfaction score, or impact result. Set these after discovery and pilot design.

## 13. Acceptance criteria
- [ ] Guide, tour, destination, learning, and provider feedback are separately identifiable in the data model and UI.
- [ ] Anonymous submission is supported where feasible and accurately described.
- [ ] Consent and purpose notices are clear, versioned, and language-appropriate.
- [ ] Optional questions can be skipped; no account is required for ordinary feedback.
- [ ] Mobile, desktop, RTL, and LTR layouts pass the agreed viewport matrix.
- [ ] Keyboard and screen-reader flows are tested.
- [ ] Voice has a text alternative and explicit recording consent.
- [ ] No public score or automated personnel decision is produced.
- [ ] AI outputs are labeled, traceable to source responses, and human-reviewed.
- [ ] Data retention, deletion, export, access control, and audit logging are implemented and tested.
- [ ] Competitor research includes global, regional, and local markets with evidence and unknowns.
- [ ] Pilot findings and changes are documented; no success claim without evidence.

## 14. Dependencies and open decisions
- Confirm the SENSE product surface and repository ownership before implementation.
- Define data controller/operator responsibilities and privacy notice.
- Confirm whether the pilot is operated by SENSE, a guide, a provider, or a municipal partner.
- Define consent and retention rules with appropriate legal/privacy review.
- Determine whether voice recording is needed at all; default is no raw recording.
- Complete technical inventory and architecture mapping before choosing persistence, identity, and analytics implementation.
- Obtain approval before any production data collection, public release, or integration with existing visitor records.

## 15. Traceability
This concept is informed by the structural themes in the Maharat C2 learning-platform audit (feedback dimensions, self-assessment, usability, and open-text prompts), but it is a separate SENSE product concept. It is not a copy of the course survey, and no course data is transferred into SENSE.
