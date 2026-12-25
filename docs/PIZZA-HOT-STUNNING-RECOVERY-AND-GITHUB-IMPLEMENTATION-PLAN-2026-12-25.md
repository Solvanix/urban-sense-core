# Pizza Hot — Stunning Recovery and GitHub Implementation Plan

**Status:** Evidence captured from Stunning conversations; GitHub implementation review in progress.  
**Source project:** Stunning project `project-78ca576b` — Arabic RTL mobile-first restaurant MVP for Pizza Hot (Al-Eizariya).  
**Canonical repository:** `Solvanix/urban-sense-core`, existing app path `apps/pizza-hot/`.  
**Inspection date:** 25 December 2026.

## 1. Purpose and working rule

Stunning is being used as a source of prior requirements, design decisions, generated concepts, and prototype evidence — and as a bounded experimental environment when a specific gap in GitHub needs a prototype or comparison.

GitHub remains the canonical location for source code, specifications, tests, and durable project knowledge. Work produced in Stunning is not treated as authoritative or production-ready until it is reviewed, translated, implemented, and tested in the relevant GitHub repository.

Do not recreate a separate product in Stunning when the goal can be met by improving the existing GitHub implementation. Do not assume that a feature described as completed in Stunning is present, secure, or production-ready in GitHub.

## 2. Evidence recovered from the four Stunning chats

### Chat 1 — First build

The visible user request described an Arabic RTL, mobile-first restaurant web app for Pizza Hot in Al-Eizariya, with menu and prices from SENSE Store provider ID 10:

- Margherita — 50 NIS
- Vegetable — 50 NIS
- Salami — 55 NIS
- Tuna — 53 NIS
- Calzone — 60 NIS
- Chicken Pizza — 65 NIS
- Sausage Pizza — 55 NIS
- Crunch Melt, Coca-Cola, chicken wings, zinger, and fries (no prices in the visible prompt)

Requested capabilities:
- Public provider profile and menu.
- Shared cart that survives navigation.
- Order form with customer name, phone, area, and notes.
- Owner dashboard for orders and availability.
- Arabic business assistant restricted to restaurant information.

The prompt is truncated in Stunning after “answers only fro…”. The exact missing ending is unknown and must not be represented as verbatim.

The builder activity listed these generated artifacts/files:
- Database: `schema.ts`
- Backend: `menu.ts`, `orders.ts`, `assistant.ts`, `seed.ts`
- Logic: `cart.tsx`, `usePageMeta.ts`
- Components: `Navbar.tsx`, `Footer.tsx`
- Pages: `Home.tsx`, `Menu.tsx`, `Cart.tsx`, `Checkout.tsx`, `About.tsx`, `Admin.tsx`, `Assistant.tsx`
- App shell: `App.tsx`, `index.html`, styling in `src/index.css`
- Media activity: 1 video and 11 images (the actual assets have not yet been inspected or recovered).

The final Stunning summary claimed the site had a menu, cart, order form, restaurant panel at `/admin`, and smart assistant. It also explicitly said the real phone number and address still needed to be supplied. These are claims in the builder transcript, not independent verification of working production features.

### Chat 2 — Security gate before export/publish

The exact visible instruction required:
- Remove `.env.local` and every secret from any export.
- Never commit or display `CONVEX_DEPLOY_KEY`, tokens, or private deployment credentials.
- Create only `.env.example` with placeholder values.
- Document how the owner supplies secrets locally.
- Verify `.gitignore` excludes `.env`, `.env.local`, and deployment keys.
- Run a secret scan before commit or publish.

The chat ended after the builder said it would inspect secret handling and opened `index.html`. No completed scan or security result was visible. Treat this security gate as **not proven complete**.

### Chat 3 — Intended GitHub export

The visible request targeted the existing repository `Solvanix/urban-sense-core`, path `apps/pizza-hot/`, and asked to include source, Convex schema/functions, pages, seed data, package files, README, `.env.example`, and `.gitignore`, with a secret scan and build check first.

Stunning displayed “This did not start” and “Your request did not go through.” The export did not run. No commit or push was made by that conversation. The prompt is truncated after “stop there and show…”.

### Chat 4 — Empty

No additional requirements were present.

## 3. What is already in GitHub

The current `apps/pizza-hot/` is an independent static implementation, not the original Stunning/Convex source export. The existing README and implementation comparison describe:
- Arabic RTL restaurant profile and catalog.
- `catalog.json` with Provider ID 10.
- Local cart and human-review-only order form.
- A source-constrained text assistant.
- No live backend, persistent server-side orders, payment, WhatsApp submission, or delivery integration.

The current app contains:
- `index.html`
- `styles.css`
- `app.js`
- `catalog.json`
- `README.md`
- `IMPLEMENTATION-COMPARISON.md`

The catalog records seven prices from the Stunning prompt and leaves other products unpriced pending provider confirmation. It also records address, hours, delivery zone, ingredients, stock, and phone as verification needs.

## 4. Gap between the Stunning concept and current GitHub implementation

| Capability | Stunning transcript / intended concept | Current GitHub state | Next action |
|---|---|---|---|
| Arabic RTL mobile-first UI | Requested and builder claimed completion | Static UI exists | Inspect at mobile/desktop breakpoints and accessibility |
| Menu and seed data | Convex seed.ts listed | JSON catalog exists | Validate against current SENSE provider source and owner approval |
| Shared persistent cart | Requested | Local in-memory cart; persistence across reload/navigation not proven | Add tests and decide persistence requirements |
| Order capture | Name, phone, area, notes | Form only displays a review toast; no server submission | Design secure order API and human approval workflow |
| Owner dashboard | /admin orders and availability | No verified authenticated admin implementation in current static app | Build backend-authenticated owner workspace |
| Restaurant-scoped assistant | Assistant file/page listed; source-limited behavior claimed | Simple local keyword-based assistant | Define grounded retrieval, fallback, logging, privacy and evaluation tests |
| Convex backend | schema/menu/orders/assistant/seed files listed | No Convex source verified in current app path | Determine whether Convex is still the chosen backend; do not copy secrets |
| Media | 1 video + 11 images listed | Assets not yet reconciled | Inspect the actual media artifacts and rights/usage |
| Security | Explicit secret gate requested | No successful scan evidence recovered from Stunning | Audit current repo and add automated secret scanning |
| Publish/payment/domain | UI actions appeared in Stunning | No verified production payments or order flow | Keep disabled until operational, legal and security readiness |

## 5. Implementation sequence for GitHub

### Phase A — Audit and preserve
1. Inventory every file in `apps/pizza-hot/` and inspect current repository history.
2. Inspect the actual Stunning Code, Database, AI, and media artifacts where accessible; capture only relevant source material.
3. Compare recovered source against the existing static GitHub implementation; preserve the current version and do not overwrite it blindly.
4. Run secret scanning. Never copy `.env.local`, `.env.local.ready`, `CONVEX_DEPLOY_KEY`, tokens, or deployment credentials.

### Phase B — Correct the existing product
1. Verify Arabic RTL and responsive behavior at phone, tablet, and desktop widths.
2. Add keyboard navigation, accessible labels, focus states, contrast checks, and reduced-motion support where needed.
3. Test cart state and price calculations, including unavailable/unpriced products.
4. Replace the current toast-only order submission with a designed API contract and explicit human-review state; do not imply an order has been placed until the server confirms it.
5. Implement owner access with server-side authentication and authorization; never rely on a hidden route or client-side password.
6. Make the assistant answer only from approved provider/menu facts, clearly identify unknown information, and avoid fabricating ingredients, allergens, opening hours, delivery areas, or stock.

### Phase C — Backend and operations
1. Decide and document the backend architecture (Convex or another supported backend) before implementation.
2. Define provider, menu item, availability, order, order status, audit event, and owner permission models.
3. Add server-side validation, rate limits, privacy-aware retention, audit logging, and secure environment configuration.
4. Add tests for authorization, order state transitions, price integrity, injection/XSS, and assistant grounding.
5. Keep payment, delivery integrations, and public launch gated until explicitly configured and tested.

### Phase D — Verification and release
- Build and test the application.
- Run secret scanning and dependency/security checks.
- Confirm no real credentials or personal customer data are committed.
- Produce a preview/release checklist and evidence for each completed requirement.
- Keep all production claims aligned with tested behavior.

## 6. Evidence and uncertainty

- The four Stunning chats were read through the existing project interface; no code, database, integration, media, publish, or account setting was changed.
- Two long prompts were visibly truncated; their missing text is unknown.
- The generated code files were named in the activity feed but their source contents have not yet been recovered.
- The 1 video and 11 image artifacts were counted but not opened or downloaded.
- The current GitHub app files were inspected through the GitHub connector. No code changes have been made as part of this report.
- Do not treat “site is live” in the Stunning summary as proof of secure, operational order processing or production readiness.

## 7. Source references

- Stunning project: https://builder.stunning.so/chat/project-78ca576b
- Existing GitHub app: https://github.com/Solvanix/urban-sense-core/tree/main/apps/pizza-hot
- Existing audit: https://github.com/Solvanix/urban-sense-core/blob/main/docs/PIZZA-HOT-GITHUB-AUDIT-2026-10.md
- SENSE Store provider record: https://sense.runasp.net/Providers/Details/10


## 8. Second read-only inspection — Code, Database, AI, Media

A follow-up inspection of the project workbench confirmed the access boundary:

- **Code tab:** locked as a Premium feature. File names in the chat activity are not source contents; no actual TypeScript/React/Convex code could be read on Trial.
- **Database tab:** locked as a Premium feature. Schema and records could not be inspected.
- **Media tab:** locked behind a paid plan. The chat shows one generic “Added Video” and eleven generic “Added Image” artifacts, but no filenames, file types, direct asset URLs, or download controls.
- **AI tab:** readable but only exposes generic built-in AI credit pricing. It does not expose the assistant's model, prompt, system instructions, or configuration.
- **Integrations tab:** locked behind the Hobby feature; GitHub project sync is unavailable on the current Trial plan.
- **SEO tab:** Title, Description, and Meta Tags were empty.
- **Site settings:** exposed a preview image URL and upload controls for logo/favicon, but these are not a source export.

The preview image URL visible in Site settings was:
`https://polished-pony-114.convex.cloud/api/storage/f7963cc0-0cfb-4382-8738-2171eacae8a9`
It is not yet verified whether this asset is the generated video, one of the eleven images, or a thumbnail. Do not label it as a recovered source asset until inspected.

**Conclusion:** The Trial account provides usable requirements and activity history, but does not expose the original source code, database, media library, or assistant configuration. The next practical route is to reconstruct and improve the GitHub implementation from the recovered requirements, and only consider a Stunning upgrade if a verified feature-access test demonstrates that it unlocks specific source/assets we actually need.
