<div align="center">

<img src="public/favicon.png" alt="Shouvik Das Logo" width="84" height="84" />

# Shouvik Das — Portfolio

**UI/UX Architect · Full-Stack Developer · Content Creator**

A fast, responsive, **Obsidian Black Liquid Glass** personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** — deploy-ready for both **Vercel** and **Cloudflare Workers (OpenNext)**.

[![Live Site](https://img.shields.io/badge/Live-shouvikdasportfolio.qzz.io-06b6d4?style=for-the-badge&logo=vercel&logoColor=white)](https://shouvikdasportfolio.qzz.io)
[![Vercel](https://img.shields.io/badge/Vercel-Live-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://shouvikdas-portfolio.vercel.app)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-Live-f38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://shouvik-portfolio.shouvikdaswork.workers.dev)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](./LICENSE)

</div>

---

## 🌐 Live URLs

| Platform | URL | Role |
| :--- | :--- | :--- |
| **Custom Domain** | [shouvikdasportfolio.qzz.io](https://shouvikdasportfolio.qzz.io) | Primary canonical domain |
| **Vercel (Primary)** | [shouvikdas-portfolio.vercel.app](https://shouvikdas-portfolio.vercel.app) | Vercel production mirror |
| **Vercel (Alias)** | [shouvikdasportfolio.vercel.app](https://shouvikdasportfolio.vercel.app) | Vercel alternate URL |
| **Cloudflare Workers** | [shouvik-portfolio.shouvikdaswork.workers.dev](https://shouvik-portfolio.shouvikdaswork.workers.dev) | Edge deployment (OpenNext) |

---

## ✨ Features

- **Liquid Glass UI System** — Unified translucent glassmorphism with **Obsidian Black** as the default theme, SVG refraction on the navbar, subtle rim highlights, and full **Dark / Light mode** contrast support.
- **12 Switchable Liquid Glass Accents** — Includes Obsidian Black, Midnight Slate, Silver Frost, Cobalt Night, Liquid Emerald, and more, persisted in `localStorage`.
- **Ambient Bubbles Toggle** — One-click toggle in the navbar to turn floating background gradient orbs ON/OFF.
- **Command Center (`⌘K` / `Ctrl+K`)** — Touch-friendly quick search across pages, projects, skills, and actions.
- **Built-in AI Portfolio Assistant** — Floating chat assistant powered by **Google Gemini** (`/api/ai-chat`) with safe rendering and grounded portfolio context.
- **Projects & Case Studies** — Filterable showcase (`All`, `Full-Stack / API`, `Frontend / Web`, `Anime & Media`) with dedicated `/projects/[slug]` case study pages and responsive detail modals.
- **Automated Articles & News Engine** — Cron pipeline (`/api/cron-news`) using **Google Gemini** with RSS failover and graceful local fallback when the database is unavailable.
- **Live Web Search (`/search`)** — Dynamic query parsing via `rss-parser` alongside cached portfolio content.
- **Contact & Call Booking** — Contact form (`/api/contact`) with Nodemailer SMTP, Formspree, and Resend backup options, plus a booking modal with real error handling.
- **Resume Viewer & PDF Download** — Clean `/resume` page with instant download for `/Shouvik_Das_Resume.pdf`.
- **Social Hub (`/socials`)** — Aggregated social profiles and 5 YouTube channels with live sync support (`/api/social-sync`).
- **SEO & AI Discoverability** — Dynamic `opengraph-image`, `sitemap.xml`, `manifest.webmanifest`, AI-crawler-friendly `robots.txt`, JSON-LD schema, and [`llms.txt`](./public/llms.txt) / [`llms-full.txt`](./public/llms-full.txt).
- **Performance & Accessibility** — `next/font/google` (`Outfit` + `Fira Code`), WebP assets, local marquee icons, `prefers-reduced-motion` support, `44px+` mobile touch targets, and responsive layouts from `320px` to `1920px`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js `16.2.6` (App Router, ISR), React `19.2.4`, TypeScript `5` |
| **Styling** | Tailwind CSS `4`, Custom CSS Variables (Liquid Glass tokens) |
| **Animation & UI** | Framer Motion `12`, Lucide React, Canvas Confetti |
| **Data & Backend** | Supabase (`@supabase/supabase-js`), MongoDB (`mongodb`), Nodemailer, `rss-parser` |
| **AI Integration** | Google Gemini API |
| **Edge & Hosting** | Vercel, Cloudflare Workers (`@opennextjs/cloudflare` + `wrangler`) |

---

## 📂 Project Structure

```text
shouvik-portfolio/
├── public/                 # Static assets, WebP images, favicon, PDF resume, llms.txt
├── src/
│   ├── app/                # Next.js App Router pages, layouts, metadata & API routes
│   │   ├── about/          # About page & social directory
│   │   ├── api/            # ai-chat, articles, contact, cron-news, live-search, projects, social-sync
│   │   ├── articles/       # Articles index & dynamic [slug] pages
│   │   ├── contact/        # Contact page
│   │   ├── projects/       # Filterable projects & [slug] case studies
│   │   ├── resume/         # Resume viewer & download
│   │   ├── search/         # Live search page
│   │   ├── socials/        # Social & YouTube channels hub
│   │   ├── uploads/        # Media uploads showcase
│   │   ├── privacy/        # Privacy policy
│   │   └── terms/          # Terms of use
│   ├── components/         # Navbar, Footer, AI Assistant, Command Center, Modals, UI primitives
│   └── lib/                # Database layer (Supabase/MongoDB + fallbacks), realData, socialSync
├── open-next.config.ts     # OpenNext configuration for Cloudflare Workers
├── wrangler.jsonc          # Cloudflare Workers configuration
├── vercel.json             # Vercel configuration
└── .env.example            # Environment variable template
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `20+` (recommended `22 LTS`)
- **npm** `10+`

### 1. Clone & Install

```bash
git clone https://github.com/Shouvikdasprojects/shouvik-portfolio.git
cd shouvik-portfolio
npm install
```

### 2. Configure Environment Variables

Copy the example file and fill in your credentials (never commit `.env.local`):

```bash
cp .env.example .env.local
```

Key variable groups in `.env.example`:
- **Core:** `NEXT_PUBLIC_SITE_URL`
- **Database (optional, falls back to static data):** `DATABASE_TYPE`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (or `MONGODB_URI`, `MONGODB_DB_NAME`)
- **AI & News:** `GEMINI_API_KEY`, `NEWS_API_KEY`, `CRON_SECRET`
- **Social Sync (optional):** `YOUTUBE_API_KEY`
- **Email / Contact:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` (plus optional `FORMSPREE_ENDPOINT_URL`, `RESEND_API_KEY`)

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production Next.js bundle |
| `npm run start` | Start the production server locally |
| `npm run build:cf` | Build for Cloudflare Workers using OpenNext |
| `npm run lint` | Run ESLint checks |

---

## ☁️ Deployment

### Vercel
Push to `main` — Vercel automatically builds and deploys using `vercel.json` with Node.js API routes.

### Cloudflare Workers (OpenNext)
This project uses `@opennextjs/cloudflare` (`1.19.0`) with `wrangler` (note: do **not** add `runtime = 'edge'` to Node.js API routes):
- **Build command:** `npx opennextjs-cloudflare build`
- **Deploy command:** `npx wrangler deploy`
- Add runtime secrets under **Worker → Settings → Variables and Secrets**.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

<div align="center">
  Built by <strong>Shouvik Das</strong> · West Bengal, India
</div>
