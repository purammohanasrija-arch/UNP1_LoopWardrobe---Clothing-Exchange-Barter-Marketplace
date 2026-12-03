# LoopWardrobe — Clothing Exchange & Barter Marketplace

A zero-currency circular fashion and clothing barter marketplace featuring algorithmic garment valuation, hyperlocal discovery, multi-item swap proposals, real-time negotiation chat, and an admin dispute resolution hub.

- **Live Frontend (Vercel):** https://unp-1-loop-wardrobe-clothing-exchan.vercel.app
- **Live Backend API (Render):** https://unp1-loopwardrobe-clothing-exchange.onrender.com
- **Detailed Project Report (PDF):** [PROJECT_REPORT.pdf](./PROJECT_REPORT.pdf) | [PROJECT_REPORT.md](./PROJECT_REPORT.md)

## Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript, React.js (React 19 + Vite), Tailwind CSS
- **Backend:** Node.js with Express.js
- **Database:** PostgreSQL (with Drizzle ORM)
- **Media Storage:** Cloud & URL-based image/file storage (`public/assets/`, Firebase Storage config, and GitHub-hosted project report/PDF)
- **Authentication:** Firebase Authentication (Google Sign-In) & HMAC/scrypt session tokens
- **Deployment:** Vercel (Frontend) & Render (Backend Web Service + Managed PostgreSQL)

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (see `.env.example` and PostgreSQL settings `SQL_HOST`, `SQL_PORT`, `SQL_DB_NAME`, `SQL_USER`, `SQL_PASSWORD`, `SQL_ADMIN_USER`, `SQL_ADMIN_PASSWORD`, `SQL_SSL`).
3. Push the database schema:
   ```bash
   npm run db:push
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
