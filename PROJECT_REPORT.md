# LoopWardrobe — Clothing Exchange & Barter Marketplace
## Detailed Project Report

**Author:** purammohanasrija-arch  
**GitHub Repository:** https://github.com/purammohanasrija-arch/UNP1_LoopWardrobe---Clothing-Exchange-Barter-Marketplace  
**Live Deployment (Frontend):** https://unp-1-loop-wardrobe-clothing-exchan.vercel.app  
**Live Backend API:** https://unp1-loopwardrobe-clothing-exchange.onrender.com  

---

## 1. Executive Summary

**LoopWardrobe** is a full-stack, zero-currency clothing exchange and barter marketplace built to promote circular fashion and reduce textile waste without monetary transactions, seller commissions, or payment-gateway friction. Users list pre-loved garments, discover nearby wardrobes using geographic proximity filtering, evaluate fair trade values with an algorithmic **Swap Value Calculator**, propose single or multi-item garment bundles, negotiate directly in swap-specific chat threads, and resolve issues through an **Admin Hub & Dispute Resolution** workflow.

Extending the active lifespan of garments reduces carbon emissions, water consumption, and textile waste. LoopWardrobe pairs direct peer-to-peer garment bartering with measurable sustainability tracking (`CO₂` diverted, freshwater conserved, and textile waste avoided).

---

## 2. Problem Statement & Objectives

### Problems Addressed
- Wearable garments frequently sit unused in wardrobes due to friction in traditional resale or donation workflows.
- Conventional resale platforms rely on monetary pricing, transaction fees, and payout delays.
- Peer-to-peer clothing barter lacks standardized, objective valuation guidance, leading to subjective haggling.
- Long-distance shipping adds carbon overhead when nearby local swap alternatives exist.

### Core Objectives
1. **Monetary-Free Bartering:** Enable direct 1-for-1 or multi-item bundle garment exchanges with zero cash checkout.
2. **Algorithmic Fair Valuation:** Compute an objective swap credit estimate and a **Trade Fairness Assessment** (`fairnessIndex` 0–100) before proposals are sent.
3. **Hyperlocal Discovery:** Support neighborhood/coordinate-based proximity and local meetup hubs alongside courier tracking when shipping is needed.
4. **Structured Negotiation & Trust:** Provide per-swap negotiation chat, dual-party agreement confirmation (`agreementConfirmedByRequester` / `agreementConfirmedByReceiver`), verified profiles, and admin dispute mediation.
5. **Production Cloud Deployment:** Run a decoupled React/Vite frontend on **Vercel**, a Node/Express API on **Render**, managed **PostgreSQL** persistence via **Drizzle ORM**, and **Firebase Authentication** (Google Sign-In + local/demo accounts).

---

## 3. System Architecture & Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, JavaScript, React.js (React 19 + Vite 8), Tailwind CSS (v4), Lucide Icons | Responsive SPA with Marketplace Browse, Item Detail, Swap Proposal, Chat, Dashboard, Calculator, Admin Hub, and PRD views |
| **Backend** | Node.js (`>=22.12.0`) with Express.js (v4) | REST API (`/api/*`), CORS handling, session token auth, swap state transitions, and admin analytics |
| **Database** | PostgreSQL (`pg` + Drizzle ORM / `drizzle-kit`) | Relational storage for users, garments, swap requests, chat messages, disputes, saved items, and app settings |
| **Media Storage** | Cloud & URL-based Storage (`public/assets/`, Firebase Storage config, GitHub Docs/PDF) | Garment image URLs & validated base64 image uploads (`isSafeImageUrl`), static assets, and hosted project report files |
| **Authentication** | Firebase Auth (`firebase` + `firebase-admin`), HMAC/scrypt session tokens | Google OAuth Sign-In, email/password registration & login, quick demo swapper personas, and Admin Portal access |
| **Deployment** | Vercel (Frontend) + Render (Backend & PostgreSQL) | Global SPA edge delivery via `vercel.json` rewrites connected over HTTPS/CORS to Render Express.js API (`/api/health`) and SSL PostgreSQL (`loopwardrobe-db`) |

### High-Level Request Flow
1. The **Vercel** frontend loads configuration (`VITE_API_BASE_URL`) and fetches initial marketplace state via `GET /api/bootstrap`.
2. On first request, `ensureSeeded()` checks `app_settings` (`seeded_v1`) and seeds initial swapper profiles, 28 sample garments, swaps, messages, and disputes into PostgreSQL.
3. Users authenticate via **Firebase Google Sign-In** (verified server-side with `firebase-admin`) or local email/password/demo login, receiving an API authorization token.
4. All mutations (creating listings, toggling saves, proposing swaps, updating offers, sending chat messages, opening disputes, and admin moderation) persist directly in PostgreSQL and return updated domain state.

---

## 4. Database Schema (PostgreSQL / Drizzle ORM)

Defined in `src/db/schema.js`:

1. **`users`**: `id`, `uid` (unique), `name`, `username` (unique), `email`, `avatar`, `bio`, `location`, `neighborhood`, `lat`, `lng`, `rating`, `total_swaps`, `member_since`, `response_time`, `badges` (JSONB), `is_admin`, `is_verified`, `status` (`active` | `suspended`), `eco_impact` (JSONB), `password_hash`, `created_at`.
2. **`clothing_items`**: `id`, `title`, `category`, `subcategory`, `brand`, `brand_tier`, `size`, `condition`, `color`, `material`, `original_price`, `estimated_value`, `images` (JSONB), `description`, `city`, `neighborhood`, `lat`, `lng`, `exchange_preference` (`Local Meetup` | `Courier Shipping` | `Both`), `status` (`available` | `pending_swap` | `swapped`), `user_id` (FK → `users.id`), `created_at`, `tags` (JSONB), `views_count`, `saved_count`.
3. **`swap_requests`**: `id`, `requester_id` (FK → `users.id`), `receiver_id` (FK → `users.id`), `requested_item_id` (FK → `clothing_items.id`), `offered_item_ids` (JSONB), `status`, `exchange_method` (`Local Meetup` | `Courier Shipping`), `meetup_location`, `courier_tracking`, `courier_provider`, `initial_message`, `created_at`, `updated_at`, `agreement_confirmed_by_requester`, `agreement_confirmed_by_receiver`, `dispute_id`.
4. **`chat_messages`**: `id`, `swap_request_id` (FK → `swap_requests.id`), `sender_id` (FK → `users.id`), `text`, `timestamp`, `type`, `metadata` (JSONB).
5. **`disputes`**: `id`, `swap_request_id`, `reporter_id`, `reported_user_id`, `reason`, `description`, `status` (`open` | `investigating` | `resolved`), `admin_notes`, `resolution`, `created_at`.
6. **`saved_items`**: Composite primary key `(user_id, item_id)` referencing `users.id` and `clothing_items.id` with cascade delete.
7. **`app_settings`**: Key/value store (`key`, `value`, `updated_at`) used for seed initialization markers (`seeded_v1`) and admin configuration.

---

## 5. REST API Endpoints (`server.js`)

| Group | Method & Path | Description |
| :--- | :--- | :--- |
| **Health & Bootstrap** | `GET /api/health` | Service health check (`{"ok": true}`) |
| | `GET /api/bootstrap` | Seeds DB on first run and returns public listings plus authenticated user swaps/messages/disputes/saves |
| **Authentication** | `POST /api/auth/firebase` | Verifies Firebase ID token and provisions/returns user |
| | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/demo`, `POST /api/auth/logout`, `GET /api/auth/me` | Local account registration, scrypt password verification, demo persona sign-in, and session lookup |
| | `GET /api/auth/admin-status`, `POST /api/auth/admin-claim`, `POST /api/auth/admin-login` | Admin passcode check, initial claim, and Admin Portal login |
| **Profile & Listings** | `PATCH /api/profile` | Update user profile & neighborhood coordinates |
| | `POST /api/items`, `PATCH /api/items/:id`, `DELETE /api/items/:id` | Create, edit, and delete garment listings (with safe image URL validation & auto valuation) |
| | `POST /api/items/:id/view`, `POST /api/items/:id/save` | Increment view counter and toggle saved/bookmarked items |
| **Swaps & Chat** | `POST /api/swaps`, `PATCH /api/swaps/:id`, `PATCH /api/swaps/:id/offer` | Create swap proposals, update status/meetup/courier/confirmations, and modify bundled offered items |
| | `POST /api/swaps/:id/messages` | Post negotiation messages inside a swap thread |
| **Disputes & Admin** | `POST /api/disputes` | Escalate a swap issue to moderators |
| | `GET /api/admin/overview`, `PATCH /api/admin/users/:id`, `PATCH /api/admin/disputes/:id` | Platform KPI analytics, user verification/suspension, and dispute resolution |

---

## 6. Valuation, Fairness & Sustainability Algorithms (`src/utils/calculator.js`)

### Garment Swap Valuation Formula
```text
SwapValue = OriginalPrice * BrandTierMultiplier * ConditionMultiplier * CategoryMultiplier * MaterialBonus
```
- **Brand Tier Midpoints:** Fast Fashion (`0.25–0.35`), Contemporary (`0.45–0.58`), Sustainable/Heritage (`0.60–0.75`), Luxury/Designer (`0.65–0.85`).
- **Condition Multipliers:** Brand New (Tags) (`1.0`), Like New (`0.85`), Gently Used (`0.70`), Well-Loved Vintage (`0.60`).
- **Category Weights:** Vintage & Archival (`1.20`), Jackets & Coats (`1.15`), Suits & Tailoring (`1.10`), Knitwear & Sweaters (`1.05`), Denim & Pants (`1.05`), Dresses & Jumpsuits (`1.00`), Skirts & Shorts (`0.95`), Tops & Shirts (`0.90`).
- **Material & Vintage Bonuses:** `1.15×` for cashmere/silk/leather; `1.10×` for wool/linen/organic cotton/selvedge; additional `1.10×` for vintage items (minimum floor `$8`).

### Trade Fairness Evaluation
`evaluateTradeFairness(offeredTotalValue, requestedValue)` computes a `0–100` `fairnessIndex` and classifies proposals into:
- **Balanced & Fair Barter** (`|diff| <= 12` or `ratio <= 0.15`)
- **Generous Offer** (`diff > 12`)
- **Value Gap** (`diff < -12`, advising bundling another garment)

### Environmental Impact Model
Per swapped garment (`IMPACT_PER_GARMENT`):
- **8.5 kg** CO₂ equivalent diverted
- **2,700 L** freshwater conserved
- **650 g** textile waste kept out of landfills/incinerators

---

## 7. Key Application Modules

- **Browse Marketplace (`BrowsePage.jsx`):** Search, category/size/condition filters, value sorting, neighborhood hubs (`LocalHubsView.jsx`), and listing cards.
- **Item Detail (`ItemDetailPage.jsx`):** Garment specifications, owner trust badges, save toggle, and direct swap initiation.
- **Swap Proposal (`SwapRequestPage.jsx`):** Select one or more wardrobe items as a bundle, inspect real-time Trade Fairness Equity, choose Local Meetup or Courier Shipping, and submit a proposal.
- **Negotiation Chat (`ChatPage.jsx`):** Real-time swap conversation thread, offer modification, dual-confirmation agreement locks, courier tracking, and dispute escalation.
- **User Dashboard (`DashboardPage.jsx`):** Manage personal wardrobe listings, incoming/outgoing swaps, saved items, and cumulative eco-impact stats.
- **Add / Edit Garment (`AddItemPage.jsx`):** Create or edit listings with real-time swap value calculation.
- **Swap Value Calculator (`CalculatorPage.jsx`):** Interactive standalone estimator showing factor-by-factor valuation breakdowns.
- **Admin Hub (`AdminPage.jsx`):** Marketplace KPIs (completion rate, local meetup ratio, average value delta, category counts), user verification/suspension controls, and dispute resolution queue.
- **In-App PRD (`PrdDocumentPage.jsx`):** Interactive specification viewer embedded directly in the application.

---

## 8. Production Deployment Summary

1. **Database:** Provisioned managed PostgreSQL (`loopwardrobe-db`) on Render (Oregon) and pushed all 7 Drizzle tables via `drizzle-kit push`.
2. **Backend API:** Deployed Node/Express server (`server.js`) on Render (`https://unp1-loopwardrobe-clothing-exchange.onrender.com`) with `CORS_ORIGIN`, `SESSION_SECRET`, `ADMIN_PASSCODE`, `SQL_*` credentials (`SQL_SSL=true`), and `/api/health` health checks.
3. **Frontend SPA:** Deployed Vite/React bundle on Vercel (`https://unp-1-loop-wardrobe-clothing-exchan.vercel.app`) with `VITE_API_BASE_URL` pointing to the Render API and SPA routing via `vercel.json`.
4. **Authentication:** Authorized `unp-1-loop-wardrobe-clothing-exchan.vercel.app` in Firebase Console (`compelling-cocoa-6f38q`) for Google OAuth sign-in.

---

## 9. Conclusion & Future Scope

LoopWardrobe demonstrates an end-to-end circular-fashion barter platform backed by a relational PostgreSQL data model, objective garment valuation logic, real-time swap negotiation, and production cloud deployment. Potential Phase 2 enhancements include automated image-based fabric/defect detection, native mobile push notifications for swap updates, and expanded city-wide physical drop-off hub partnerships.
