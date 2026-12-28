# Multi-Platform Deployment Guide (`shouvik-portfolio`)

This Next.js 16 portfolio is configured to deploy smoothly on **all 3 free tiers** so you can switch anytime if you hit a quota or limit.

---

## 1. Vercel (Zero-Config — Recommended for Full Next.js + Crons)
- Config already present: `vercel.json` (`/api/cron-news` daily 03:00 UTC, `/api/social-sync` daily 04:00 UTC).
- Connect `Shouvikdasprojects/shouvik-portfolio` in Vercel Dashboard.
- **Build Command:** `npm run build`
- **Output:** `.next` (auto-detected)
- Add env vars from `.env.example` in Vercel → **Settings → Environment Variables**.

---

## 2. Cloudflare Workers (via OpenNext — Full SSR + API Routes)
- Configs already present: `wrangler.jsonc` and `open-next.config.ts`.
- One-time setup (when you want to deploy to Workers):
  ```bash
  npm install -D @opennextjs/cloudflare wrangler
  npx opennextjs-cloudflare build
  npx wrangler deploy
  ```
- Set runtime secrets in Cloudflare Dashboard → **Workers & Pages → Settings → Variables & Secrets** (or `npx wrangler secret put KEY_NAME`).

---

## 3. Cloudflare Pages (Fast Edge Hosting)
- Connect `Shouvikdasprojects/shouvik-portfolio` in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
- **Framework preset:** `Next.js`
- **Build command:** `npx @cloudflare/next-on-pages` (or build with OpenNext Workers above — Cloudflare recommends Workers for new Next.js 16 apps).
- **Compatibility flag:** `nodejs_compat`
- Add env vars from `.env.example` in **Pages → Settings → Environment variables**.

---

> **Tip:** `images: { unoptimized: true }` is already enabled in `next.config.ts`, so all 3 platforms serve images cleanly with zero optimizer errors.
