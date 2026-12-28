# Maharat C2 — Module 3 Deep Inspection and Module 4 Preview (21 December 2026)

**Source:** Live browser inspection of the authenticated learner session. Read-only.
**Course state:** C2 remains 33% complete; M3 remains In Progress; no completion or assessment submissions were made.

## Session and navigation findings
- M3 SCORM meter: 50% complete. Sidebar marks Section 2 and Section 3 complete; Section 1 active; Section 4 partially complete.
- Important defect: launching M3 via “Go to the Third Module” reopened Section 1 rather than the prior Section 4 position. Progress marks persisted, but the SCORM bookmark did not restore the expected location.
- M4 SCORM first opened Section 5 rather than Section 1. This is another landing/bookmark inconsistency.
- SCORM shell includes hamburger/menu toggle, search icon, collapsible sidebar, Back to Course, section status symbols, and fractional footer navigation. End control reads “END OF THE MODULE”; not activated.

## M3 Section 4 — Market Test
Page sequence observed: banner → Importance of Market Test tabs → video → five key-consideration cards → drag/drop → two flashcards → nine-step market-testing process → end-of-module control.

Tabs: Risk Reduction, Validation of Ideas, Optimization of Offerings, Cost-Efficiency. Introductory text says market testing lets tourism/hospitality SMEs assess demand and potential challenges before investing significant resources. First panel includes pilot programs, test markets, Pilot Program Success Rate and Customer Feedback Scores. Tab content is lazy-rendered; not all panel text was available in the initial DOM snapshot.

Five title cards: Clear Objectives, Strategic Decision-Making, Iterative Improvement, Targeted Approach, Comprehensive Feedback.

Drag/drop prompt: “Drag and drop the cards in the correct place.” Confirm control reads “VALIDER”; untouched.

Flashcards:
- SaaS Startup: test demand for project-management software targeting small businesses; positive beta feedback leads to full launch with improved features and a loyal customer base.
- Product Prototype Testing for a Manufacturing Startup: test market acceptance of environmentally friendly packaging; positive feedback and increased sales indicate readiness.

### Nine-step market-test process
Each step has a numbered circle, left/right arrows, selected blue state, and Action / Example / Milestone / Indicators blocks:
1. Identify Target Market.
2. Set Objectives and Metrics.
3. Design the Test.
4. Develop Prototypes or Samples.
5. Select Test Markets.
6. Execute the Test.
7. Analyze Data and Feedback.
8. Make Iterative Improvements.
9. Evaluate Results and Decide Next Steps (launch / iterate / pivot).

Example detail observed for Step 2: at least 50 healthcare providers as beta testers and CSAT 4.5/5; these are course examples, not SENSE targets.

## M3 Sections 1–3 additional detail
- **Section 1 — Tourism Products: The Basics:** headings include components, characteristics, classification, key elements of an appealing product and Check Your Understanding. A Solutions accordion presents core, tangible and augmented product levels. Six-image carousel; categories Transportation, Attractions, Activities and Experiences, Ancillary Services, Accommodation. Six KPI flashcards cover Quality, Uniqueness, Customer Experience, Accessibility, Sustainability and Value for Money. Embedded video 02:19. Drag/drop on the three product levels left unanswered.
- **Section 2 — Market Research and Market Trends:** primary vs secondary research; qualitative/quantitative methods; steps of market research; importance themes Informed Decision-Making, Understanding Customer Needs and Identifying Market Opportunities. Trends include Sustainable Tourism, Experiential Travel, Health and Wellness Tourism, Digital Transformation. Implementation steps: Conduct Market Research, Assess Current Capabilities, Develop a Strategic Plan, Implement Changes, Monitor and Evaluate. “Check your understanding” tabs include Sustainable Tourism, Personalization, Health and Wellness Tourism, Digital Transformation; exercise left unsubmitted.
- **Section 3 — Product Design:** scenario about Hend's team developing an eco-friendly cultural package for its local region. Eight process themes: Understand Tourists' Needs; Know Your Personal Objectives; Explore the Competition in the Market; Identify Your Competencies and Skills; Consider Local Culture and Heritage; Comply with Law and Legislation; Ensure Sustainability; Align with the Industry. Interactions include tabs, flashcards, arrows and circles.

## M4 — Tourism Marketing preview
Overview says the module covers tourism marketing strategies and techniques from fundamentals to advanced digital strategies. Five objectives:
1. Apply the tourism marketing mix (7 Ps) and evaluate marketing's importance for tourism SMEs.
2. Segment audiences by demographic, psychographic, behavioral and geographic criteria.
3. Develop marketing/promotion strategies using SMART goals, consistent brand messages and promotional techniques.
4. Identify SEO, PPC, social media, content marketing and email marketing tools.
5. Understand a 360° B2B/B2C plan integrating research, personas, brand messaging, content optimization and multichannel campaigns.

Five SCORM sections:
1. Tourism Marketing Specificities.
2. Audience Analysis and Segmentation.
3. Marketing and Promotion Strategies.
4. Digital Marketing Strategies and Tools.
5. 360° Marketing Plan (B2B & B2C).

Section 1 preview:
- Marketing definition compared with Tourism Marketing definition.
- Five comparison dimensions: Focus and Scope, Target Audience, Objectives, Promotional Channels and Strategies, Product/Service Characteristics.
- Ten-step process for tourism marketing importance to SMEs: Building Brand Awareness; Targeting Niche Markets; Enhancing Customer Relationships; Competing with Larger Firms; Driving Sales and Revenue; Utilizing Digital Platforms; Leveraging User-Generated Content; Seasonal and Event Marketing; Creating Memorable Experiences; Adapting to Market Changes.
- 7 Ps shown as clickable images: Product, Price, Place, Promotion, People, Process, Physical Evidence.
- Drag/drop matching the 7 Ps left unanswered.
- Trends include AI and Machine Learning, Experiential and Immersive Marketing, Health and Safety Post-Pandemic, Voice Search and Smart Assistants.

## Media, references and interface issues
- M3 wrapper video file: Module-3-VF.mp4; M4 wrapper video file: Module-4-F.mp4.
- No visible captions/subtitle track or transcript link on wrapper videos. SCORM videos (M3 S1 02:19, S4 02:26) have French-labelled player controls and no visible captions/transcript.
- No learner-facing downloads, PDF resources, external references or bibliography were found in M3/M4 SCORM pages.
- Interaction inventory: tabs/accordions, image carousel, clickable images, numbered-circle steps, arrow-driven process, flashcards, drag-and-drop with “VALIDER”, video.
- Issues: French “VALIDER” in English content; French ARIA labels on video controls; “Differentiatoin Strategy” typo; “tasket with” typo; awkward “Emphasise on the important…” phrasing.
- Accessibility concerns: absent captions/transcripts; no visible text alternatives for some diagrams/carousel images; numbered process buttons depend on icon/number; French accessible labels conflict with English content; status uses colour/symbols without clear text; drag/drop needs keyboard alternative.
- Progress concerns: bookmark restore unreliable (M3 Section 1; M4 Section 5), despite completion marks persisting. Carousels and nine-step arrows require repeated clicks; no visible jump-to-step control.

## SENSE implications (derived recommendations, not course claims)
- Product profiles should describe the core experience, tangible supporting elements and augmented services.
- Pilot validation should document target segment, objectives, test design, prototype, test market, execution, feedback/data, iteration and launch/iterate/pivot decision.
- Course KPIs are examples only; SENSE must define local baselines, owners, collection methods and targets before adopting them.
- Accessibility must be evaluated during design and pilot testing.
- The eight product-design themes provide a useful checklist for SENSE tourism packages, including local heritage, legal compliance, sustainability and organizational capabilities.
- The 7 Ps and segmentation objectives are relevant to the later SENSE marketing workstream; distinguish source content from SENSE-specific adaptations.

## Integrity
No Mark Complete, drag/drop, “VALIDER”, end-of-module, quiz, feedback, demographic survey, account or enrollment action was submitted. No content was blocked by a learning check.
