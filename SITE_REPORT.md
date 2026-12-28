# Shouvik Das Portfolio — Complete Technical & Design Audit (`SITE_REPORT.md`)

> **Audit Mode:** Strictly Read-Only. Zero project files were modified, created, or deleted (only this `SITE_REPORT.md` was written).
> **Secrets Policy:** Zero API keys, tokens, passwords, or `.env` values are included. Only environment variable **names** referenced in code are listed.
> **Target Audience:** Another AI or designer/engineer who cannot see the repository or live browser. Every path, line number, hex value, CSS rule, and component status below reflects what is **actually in the code** at `C:\Projects\shouvik-portfolio`.

---

## 1. TECH STACK

| Layer | Technology / Package | Exact Version (`package.json`) | Status / Notes |
| --- | --- | --- | --- |
| Framework | `next` (App Router) | `16.2.6` | Uses Turbopack in dev (`npm run dev`), ISR (`revalidate = 60`), dynamic & static routes |
| UI Runtime | `react` / `react-dom` | `19.2.4` | React 19 |
| Language | `typescript` | `^5` | `tsc --noEmit` passes with 0 errors |
| Styling | `tailwindcss` / `@tailwindcss/postcss` | `^4` | Tailwind CSS v4 with `@import "tailwindcss";` and `@theme {}` block in `src/app/globals.css` |
| Animation | `framer-motion` | `^12.40.0` | Used in `Navbar`, `CommandPalette`, `AIAssistant`, `ProjectsClient`, `UploadsClient`, and orphaned components |
| 3D / WebGL | `three` / `@react-three/fiber` / `@react-three/drei` | `^0.184.0` / `^9.6.1` / `^10.7.7` | **INSTALLED BUT UNUSED** — all 3D components (`Background3D`, `CosmosScene`, `HeroInteractive3D`) are currently orphaned (not imported anywhere in active pages) |
| Icons | `lucide-react` | `^1.17.0` | Primary icon library + inline SVGs for YouTube/Instagram/Facebook/X + external devicon SVGs on homepage marquee |
| Fonts | Google Fonts (`Outfit`, `Inter`, `Fira Code`) | Loaded via CSS `@import url(...)` in `src/app/globals.css:1` | **Render-blocking** — NOT yet migrated to `next/font/google`. Fallback stack: `'Outfit', 'Inter', system-ui, -apple-system, sans-serif` and `'Fira Code', 'JetBrains Mono', monospace` |
| Database / Storage | `@supabase/supabase-js` / `mongodb` | `^2.106.2` / `^7.2.0` | Dual-backend abstraction in `src/lib/db.ts` with static fallback data from `src/lib/realData.ts` |
| Email | `nodemailer` | `^8.0.10` | Used in `src/app/api/contact/route.ts` (supports SMTP, Resend, Formspree env vars) |
| Feeds / AI | `rss-parser` | `^3.13.0` | Used in `src/app/api/live-search/route.ts` & `src/app/api/cron-news/route.ts`; AI chat uses direct `fetch` to Gemini (`gemini-2.5-flash`) |
| Effects | `canvas-confetti` | `^1.9.4` | Used in `ContactForm`, `BookingModal`, `ResumeClient`, `GlowButton` |
| Linting | `eslint` / `eslint-config-next` | `^9` / `16.2.6` | Previously flagged 146 problems (73 errors, 73 warnings) |
| Hosting Setup | **3-platform ready** | — | 1) **Vercel**: `vercel.json` (daily crons for `/api/cron-news` & `/api/social-sync`)<br>2) **Cloudflare Workers (OpenNext)**: `wrangler.jsonc` + `open-next.config.ts`<br>3) **Cloudflare Pages / Generic**: `next.config.ts` sets `images: { unoptimized: true }` |

**Environment Variable Names Referenced in Code (no values):**
`CRON_SECRET`, `DATABASE_TYPE`, `FORMSPREE_ENDPOINT_URL`, `GEMINI_API_KEY`, `MONGODB_DB_NAME`, `MONGODB_URI`, `NEWS_API_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NODE_ENV`, `RESEND_API_KEY`, `SMTP_HOST`, `SMTP_PASSWORD`, `SMTP_PORT`, `SMTP_USER`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_URL`.

---

## 2. FOLDER STRUCTURE

Total files audited: **115 files** (skipping `node_modules`, `.next`, `.git`, `.open-next`, `.wrangler`, `.env.local`). Sizes in bytes.

```text
shouvik-portfolio/
├── .env.example                            (3,436 B)  Template of required env var names
├── .gitignore                              (521 B)    Ignores node_modules, .next, .env*
├── AGENTS.md                               (332 B)    Agent instructions note
├── CLAUDE.md                               (12 B)     Reference pointer
├── DEPLOY.md                               (1,722 B)  Multi-platform deploy guide (Vercel, CF Workers, CF Pages)
├── eslint.config.mjs                       (483 B)    ESLint 9 flat config for Next.js
├── next-env.d.ts                           (257 B)    Next.js TS ambient types
├── next.config.ts                          (238 B)    Next config (`images: { unoptimized: true }`)
├── open-next.config.ts                     (519 B)    Cloudflare Workers OpenNext adapter config
├── package-lock.json                       (283,404 B) npm lockfile
├── package.json                            (1,003 B)  Scripts & dependencies
├── postcss.config.mjs                      (101 B)    Tailwind v4 PostCSS plugin
├── README.md                               (3,460 B)  Repo overview
├── tsconfig.json                           (704 B)    TypeScript config (`@/*` -> `./src/*`)
├── tsconfig.tsbuildinfo                    (308,874 B) TS incremental build cache
├── vercel.json                             (239 B)    Vercel Cron schedules (news 03:00, social-sync 04:00)
├── wrangler.jsonc                          (334 B)    Cloudflare Workers Wrangler config
├── scripts/
│   └── deep_scan.js                        (2,282 B)  Maintenance scan script
├── public/
│   ├── Shouvik_Das_Resume.pdf              (3,128 B)  Downloadable resume PDF
│   ├── favicon.png                         (36,079 B) Site favicon & PWA icon
│   ├── file.svg                            (391 B)    Default Next.js starter SVG (unused)
│   ├── globe.svg                           (1,035 B)  Default Next.js starter SVG (unused)
│   ├── next.svg                            (1,375 B)  Default Next.js starter SVG (unused)
│   ├── vercel.svg                          (128 B)    Default Next.js starter SVG (unused)
│   ├── window.svg                          (385 B)    Default Next.js starter SVG (unused)
│   └── assets/
│       ├── 7media.jpg                      (99,785 B) Project thumbnail & YT fallback
│       ├── amo-logo.png                    (146,144 B) ANI Media Online logo
│       ├── animenation.jpg                 (61,191 B) Anime Nation India banner & YT fallback
│       ├── aniotakumedia.png               (118,797 B) AniOtakuMedia logo
│       ├── anispectra-logo.png             (56,622 B) AniSpectra logo
│       ├── codewa.png                      (234,635 B) CodeWA v1.0.1 flagship banner
│       ├── otaku-insider-icon.png          (238,125 B) Otaku Insider square icon
│       ├── otaku-insider.jpg               (76,342 B) Otaku Insider banner
│       └── shouvik.jpg                     (100,444 B) Owner portrait avatar
└── src/
    ├── app/
    │   ├── globals.css                     (28,683 B) All design tokens, keyframes, light mode, glass & legacy styles
    │   ├── layout.tsx                      (9,034 B)  Root HTML, SEO metadata, JSON-LD, theme bootstrap, global overlays
    │   ├── manifest.ts                     (654 B)    PWA manifest (`#06b6d4` / `#060b16`)
    │   ├── not-found.tsx                   (9,320 B)  Custom 404 page with search, countdown & dead CyberOS btn
    │   ├── opengraph-image.tsx             (4,698 B)  Dynamic branded OG image generator
    │   ├── page.tsx                        (29,318 B) Redesigned Liquid Glass Homepage
    │   ├── robots.ts                       (287 B)    robots.txt (disallows `/api/`, `/_next/`)
    │   ├── sitemap.ts                      (1,785 B)  Dynamic XML sitemap (static + projects + articles)
    │   ├── about/
    │   │   ├── loading.tsx                 (1,864 B)  Loading skeleton for `/about`
    │   │   ├── page.tsx                    (17,321 B) About page (bio, hobbies, skills, timeline, terminal stats)
    │   │   └── SocialDirectoryServer.tsx   (9,228 B)  Server component rendering social directory on `/about`
    │   ├── api/
    │   │   ├── ai-chat/route.ts            (6,367 B)  POST — AI Assistant endpoint (`gemini-2.5-flash`)
    │   │   ├── articles/route.ts           (4,214 B)  GET, POST — Articles list & reaction/interaction endpoint
    │   │   ├── contact/route.ts            (6,647 B)  POST — Contact & booking email handler (SMTP/Resend/Formspree)
    │   │   ├── cron-news/route.ts          (9,346 B)  GET — Cron-protected AI news ingestion
    │   │   ├── live-search/route.ts        (4,354 B)  GET — Live Google News RSS internet search
    │   │   ├── projects/route.ts           (738 B)    GET — Returns projects JSON
    │   │   └── social-sync/route.ts        (1,323 B)  GET — Cron-protected social stats sync
    │   ├── articles/
    │   │   ├── page.tsx                    (6,415 B)  Articles magazine index + live search hero
    │   │   └── [slug]/page.tsx             (12,706 B) Dynamic article reader with TOC, audio, reactions, share
    │   ├── contact/
    │   │   └── page.tsx                    (4,965 B)  Dedicated contact page wrapping `ContactForm`
    │   ├── portfolio/
    │   │   └── page.tsx                    (121 B)    Instant server redirect -> `/resume`
    │   ├── privacy/
    │   │   └── page.tsx                    (5,927 B)  Privacy Policy (legacy copy mentions WebGL telemetry)
    │   ├── projects/
    │   │   ├── page.tsx                    (1,013 B)  Server wrapper for `/projects` metadata
    │   │   ├── ProjectsClient.tsx          (24,174 B) Interactive filter grid + project specs modal
    │   │   └── [slug]/page.tsx             (14,430 B) Static-generated full project case study pages
    │   ├── resume/
    │   │   ├── page.tsx                    (1,095 B)  Server wrapper for `/resume` metadata
    │   │   └── ResumeClient.tsx            (19,223 B) Interactive printable CV + copy/share/download toolbar
    │   ├── search/
    │   │   └── page.tsx                    (1,720 B)  Server omnisearch page (`/search?query=...`)
    │   ├── socials/
    │   │   └── page.tsx                    (13,148 B) Social Hub & 5 YouTube channels directory
    │   ├── terms/
    │   │   └── page.tsx                    (5,693 B)  Terms of Service (legacy copy mentions Three.js shaders)
    │   └── uploads/
    │       ├── page.tsx                    (2,093 B)  Server wrapper fetching social posts
    │       └── UploadsClient.tsx           (8,645 B)  Filterable masonry uploads feed
    ├── components/
    │   ├── AIAssistant.tsx                 (12,163 B) ACTIVE (layout) — Liquid Glass floating Ask AI drawer
    │   ├── AmbientAudioPlayer.tsx          (1,979 B)  ORPHAN (0 imports)
    │   ├── BlogListing.tsx                 (28,518 B) ACTIVE (`/articles`) — Category filter + live search listing
    │   ├── BookingModal.tsx                (10,994 B) ACTIVE (layout) — 1-click call booking modal
    │   ├── CommandPalette.tsx              (16,307 B) ACTIVE (layout) — Responsive Liquid Glass Command Center (`⌘K`)
    │   ├── ContactForm.tsx                 (5,401 B)  ACTIVE (`/`, `/contact`) — Contact form with confetti
    │   ├── DeveloperTerminal.tsx           (10,950 B) ORPHAN (0 imports) — Dead `open-terminal` listener
    │   ├── FloatingActionDock.tsx          (6,277 B)  ORPHAN (0 imports)
    │   ├── Footer.tsx                      (15,217 B) ACTIVE (14 pages) — 4-column footer + action dock
    │   ├── GitHubActivity.tsx              (11,019 B) ORPHAN (0 imports)
    │   ├── HireWidget.tsx                  (4,059 B)  ORPHAN (0 imports)
    │   ├── LiveTrafficIndicator.tsx        (1,914 B)  ORPHAN (0 imports)
    │   ├── Navbar.tsx                      (8,471 B)  ACTIVE (14 pages) — Floating Liquid Glass pill navbar + drawer
    │   ├── ScrollProgress.tsx              (999 B)    ACTIVE (layout) — 2.5px top scroll progress bar
    │   ├── ScrollReveal.tsx                (832 B)    ORPHAN (0 imports)
    │   ├── SearchResults.tsx               (26,464 B) ACTIVE (`/search`) — Omnisearch results UI
    │   ├── SpotlightCursor.tsx             (715 B)    ORPHAN (0 imports)
    │   ├── TechStack.tsx                   (5,066 B)  ORPHAN (0 imports)
    │   ├── Testimonials.tsx                (6,956 B)  ORPHAN (0 imports)
    │   ├── ThemeAccentSwitcher.tsx         (4,992 B)  ACTIVE (Navbar) — 8 Liquid Glass Accent themes dropdown
    │   ├── 3d/
    │   │   ├── Background3D.tsx            (4,283 B)  ORPHAN (0 imports)
    │   │   ├── CosmosScene.tsx             (6,682 B)  Only imported by orphaned `Background3D.tsx`
    │   │   └── HeroInteractive3D.tsx       (9,602 B)  ORPHAN (0 imports)
    │   └── ui/
    │       ├── AboutTiltCardWrapper.tsx    (884 B)    ACTIVE (`/about`)
    │       ├── ArticleCard.tsx             (9,666 B)  ACTIVE (`/articles/[slug]`, `BlogListing`, `SearchResults`)
    │       ├── ArticleReactions.tsx        (3,833 B)  ACTIVE (`/articles/[slug]`)
    │       ├── ArticleSharePanel.tsx       (6,944 B)  ACTIVE (`/articles/[slug]`)
    │       ├── ArticleTableOfContents.tsx  (4,078 B)  ACTIVE (`/articles/[slug]`)
    │       ├── AudioArticlePlayer.tsx      (7,092 B)  ACTIVE (`/articles/[slug]`)
    │       ├── ConsoleGuard.tsx            (735 B)    ACTIVE (layout)
    │       ├── DevSyncButton.tsx           (3,298 B)  ACTIVE (`/articles`, dev-only)
    │       ├── FeaturedArticleHero.tsx     (7,213 B)  ACTIVE (`BlogListing`)
    │       ├── GlassCard.tsx               (1,197 B)  ACTIVE (7 files)
    │       ├── GlowButton.tsx              (3,595 B)  ACTIVE (4 files)
    │       ├── HeroText.tsx                (5,323 B)  ORPHAN (0 imports)
    │       ├── Magnetic.tsx                (1,729 B)  ORPHAN (0 imports)
    │       ├── ModernDigitalClock.tsx      (3,397 B)  Only imported by orphaned `HeroText.tsx`
    │       ├── ProfileTiltCard.tsx         (4,575 B)  ORPHAN (0 imports)
    │       ├── ReadingProgressBar.tsx      (874 B)    ACTIVE (`/articles/[slug]`)
    │       ├── SafeImage.tsx               (845 B)    ACTIVE (8 files) — Lazy `<img>` with fallback & priority flag
    │       └── TiltCard.tsx                (2,137 B)  ACTIVE (4 files)
    └── lib/
        ├── ambientSound.ts                 (4,382 B)  Web Audio ambient synth (used only by orphaned audio player)
        ├── bookmarkStore.ts                (1,143 B)  `localStorage` article bookmarks
        ├── db.ts                           (35,683 B) Supabase / MongoDB / fallback data layer
        ├── gemini.ts                       (8,689 B)  Gemini article generation helpers
        ├── realData.ts                     (41,300 B) Static source of truth (7 projects, 10 socials, 5 YT, 6 uploads)
        ├── socialSync.ts                   (24,286 B) Live social stats scraper/syncer
        └── soundEffects.ts                 (4,705 B)  UI click/hover/warp/chime Web Audio SFX
```

**Orphaned component count:** **15 orphaned files** (`Background3D`, `HeroInteractive3D`, `AmbientAudioPlayer`, `DeveloperTerminal`, `FloatingActionDock`, `GitHubActivity`, `HireWidget`, `LiveTrafficIndicator`, `ScrollReveal`, `SpotlightCursor`, `TechStack`, `Testimonials`, `HeroText`, `Magnetic`, `ProfileTiltCard`) plus 2 transitive orphans (`CosmosScene`, `ModernDigitalClock`).

---

## 3. PAGES AND ROUTES

### Page Routes (15)

| Route | File | Type | Purpose / Connections |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | Server (ISR `60s`) | Redesigned Liquid Glass homepage. Pulls `getArticles()` & `getSocialStats()` from `db.ts`, static `projectsList` / `socialLinks` / `youtubeChannels` from `realData.ts`. Links to `/projects`, `/projects/[slug]`, `/socials`, `/articles`, `/articles/[slug]`, `/resume`, `/contact`. |
| `/about` | `src/app/about/page.tsx` | Server (ISR `60s`) | Bio, hobbies, animated skill bars, terminal stats, timeline, `SocialDirectoryServer`. |
| `/projects` | `src/app/projects/page.tsx` + `ProjectsClient.tsx` | Server wrapper + Client | Interactive filter grid + project specs modal. Fetches `/api/projects`. Links to `/projects/[slug]` and external `demoUrl`. |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | Static (`generateStaticParams`) | Full case study for each of the 7 projects (`CodeWA v1.0.1`, `7MEDIA`, `Otaku Insider`, `AniSpectra`, `ANI Media Online`, `Anime Nation India`, `AniOtakuMedia`). Has `Source Code` (`githubUrl`), `Launch Live App`, and next-project link. |
| `/articles` | `src/app/articles/page.tsx` | Server (ISR `60s`) | Magazine hero + `BlogListing` (local + `/api/live-search` Google News RSS). Renders `DevSyncButton` in `development`. |
| `/articles/[slug]` | `src/app/articles/[slug]/page.tsx` | Dynamic Server | Article reader with `ReadingProgressBar`, `AudioArticlePlayer`, `ArticleSharePanel`, `ArticleTableOfContents`, `ArticleReactions` (`POST /api/articles`), author bio, and related cards. |
| `/socials` | `src/app/socials/page.tsx` | Server | 5 YouTube channels + social media profiles (excludes `HeyLink` card). Hydrates from `getSocialStats()`. |
| `/uploads` | `src/app/uploads/page.tsx` + `UploadsClient.tsx` | Server + Client | Filterable masonry feed (`All`, `YouTube`, `Instagram`, `Facebook`). Uses `getSocialPosts(50)` with fallback to `recentUploadsList`. |
| `/resume` | `src/app/resume/page.tsx` + `ResumeClient.tsx` | Server + Client | Printable executive resume with `Print / Save as PDF`, `Download PDF`, copy email, share URL. |
| `/portfolio` | `src/app/portfolio/page.tsx` | Server Redirect | Redirects immediately to `/resume`. Excluded from `sitemap.ts`. |
| `/search` | `src/app/search/page.tsx` | Dynamic (`revalidate = 0`) | Server-side omnisearch across articles, projects, socials, channels, uploads. |
| `/contact` | `src/app/contact/page.tsx` | Server | 3 info cards (Email, Role, Location) + `ContactForm` (`POST /api/contact`). |
| `/privacy` | `src/app/privacy/page.tsx` | Static | Privacy Policy document. |
| `/terms` | `src/app/terms/page.tsx` | Static | Terms of Service document. |
| `*` (404) | `src/app/not-found.tsx` | Client | Custom 404 with 20s auto-redirect countdown, search box (`/articles?q=...`), diagnostic terminal, Ask AI button, and **broken** `Open CyberOS (~)` button. |

### API Routes (7)

| Endpoint | Methods | Auth Check | Purpose / External Calls |
| --- | --- | --- | --- |
| `/api/ai-chat` | `POST` | No | Portfolio AI Assistant backed by **`gemini-2.5-flash`** (with `systemInstruction`). Falls back to portfolio info / contact guidance on error. |
| `/api/articles` | `GET`, `POST` | No | Reads articles / updates article interactions (likes/reactions). |
| `/api/contact` | `POST` | Env check | Processes contact form & `BookingModal` requests. Escapes HTML, avoids SMTP `from` spoofing, supports SMTP / Resend / Formspree, returns error status when unconfigured. |
| `/api/cron-news` | `GET` | Yes (`CRON_SECRET`) | Daily Vercel Cron (`0 3 * * *`) to fetch news and generate articles via Gemini. |
| `/api/live-search` | `GET` | No | Live Google News RSS search via `rss-parser`. |
| `/api/projects` | `GET` | No | Returns `projectsList` JSON from `db.ts` / `realData.ts`. |
| `/api/social-sync` | `GET` | Yes (`CRON_SECRET`) | Daily Vercel Cron (`0 4 * * *`) to sync social follower/subscriber counts. |

### SEO / Metadata Endpoints
- `/sitemap.xml` (`src/app/sitemap.ts`) — static routes + 7 project slugs + dynamic article slugs (excludes `/portfolio`).
- `/robots.txt` (`src/app/robots.ts`) — allows `/`, disallows `/api/` and `/_next/`.
- `/manifest.webmanifest` (`src/app/manifest.ts`) — PWA name, `#06b6d4` theme, `#060b16` background, `/favicon.png` icons.
- `/opengraph-image` (`src/app/opengraph-image.tsx`) — dynamic OG image (no longer overridden by Unsplash in `layout.tsx`).

---

## 4. LAYOUT, PAGE BY PAGE

### Global Shell (`src/app/layout.tsx`)
Mounted on **every** page:
1. `<ScrollProgress />` — fixed `2.5px` top gradient bar (`z-[9999]`).
2. `<div class="liquid-backdrop">` — fixed full-screen 3 blurred ambient orbs (`.orb-a`, `.orb-b`, `.orb-c`).
3. `<ConsoleGuard />` — silences third-party console deprecation warnings.
4. `<CommandPalette />` — global `⌘K` / `Ctrl+K` modal overlay + bottom-center toast.
5. `<BookingModal />` — global 1-click call booking modal (`open-booking-modal`).
6. `<AIAssistant />` — fixed bottom-right `Ask AI` pill / responsive drawer.

### Shared Navbar (`src/components/Navbar.tsx`)
Fixed top floating pill (`max-w-6xl mx-auto`, `pt-5` → `pt-3` on scroll > 24px).
- **Left:** `SD` cyan→emerald gradient circle (`32×32`) + `Shouvik Das` text (`hidden sm:inline`).
- **Center (`lg:`+):** 7 pills (`Home`, `Projects`, `About`, `Articles`, `Socials`, `Resume`, `Contact`) with animated `layoutId="liquidNavPill"` active indicator.
- **Right:** Dark/Light `Sun`/`Moon` circle (`32×32`), `ThemeAccentSwitcher` (`hidden sm:block`, duplicated inside mobile drawer), `Search ⌘K` pill, `Hire Me ↗` gradient pill (`hidden sm:inline-flex`), Mobile `Menu`/`X` button (`lg:hidden`).

### Shared Footer (`src/components/Footer.tsx`)
> **Design Drift:** Still uses old cyberpunk dark background (`bg-[#05030c]`) and pink/purple accents (`from-[#0e0822] via-[#090518] to-[#0e0822]`).
1. **Top Action Dock:** Left (`AVAILABLE FOR Q3/Q4 2026 CONTRACTS`, `Have a Vision? Let's Build Together.`), Right (`Schedule 1-on-1 Call`, `Copy Email`, `⌘K`).
2. **4-Column Sitemap (`lg:grid-cols-12`):** Brand + 6 social pills (`col-span-4`), Case Studies (`col-span-3`), Platform & Legal links (`col-span-2`), FAQ accordions + Edge Latency SLA badge (`col-span-3`). Note: Case Studies omits `CodeWA v1.0.1`!
3. **Bottom Bar:** `SYSTEM ONLINE • © 2026 Shouvik Das. All rights reserved.` | `Executive Resume`, `Sitemap`, `heylink.me`, `🚀 TOP` button.

### 4.1 Homepage `/` (`src/app/page.tsx`) — Unified Liquid Glass Cyan→Emerald

**Sections Top to Bottom (`max-w-6xl mx-auto`, `px-4 sm:px-6`):**
1. **Hero (`pt-32 sm:pt-36 pb-16 sm:pb-24`):** 12-col grid.
   - Left (`lg:col-span-7`): Status badge (`Available for projects · India`), H1 (`Hi, I’m Shouvik Das`), description mentioning `CodeWA`, CTAs (`Explore Projects →`, `Resume PDF`), 4 quick social chips + `All socials →`.
   - Right (`lg:col-span-5`): `360px` max glass portrait card (`aspect-[4/4.3]`, `LIVE` badge) + 3-stat strip (`7+ Projects`, `25K+ Audience`, `5 YT Channels`).
2. **Selected Work / Featured Projects (`py-14 sm:py-20`):**
   - Header: `SELECTED WORK` / `Featured Projects` | Right: `View all 7 projects →`.
   - Flagship Card (`CodeWA v1.0.1`): 12-col (`lg:col-span-7` 16:9 image, `lg:col-span-5` badges `★ FLAGSHIP BUILD` + `MIT Open Source`, title, desc, 6 tech pills, `Case Study`, `Live Site`, `GitHub`).
   - 3-Column Bento Grid (`sm:grid-cols-2 lg:grid-cols-3`): Remaining 6 projects with `aspect-[16/10]` image, title, `↗`, 2-line desc, 3 tech pills.
3. **Skills & Tech Stack (`py-14 sm:py-20`):**
   - 3 Pillar Cards (`md:grid-cols-3`): `Frontend & Spatial 3D`, `Backend, APIs & Edge`, `Design, Cloud & Media` (6 pills each).
   - Dual-Row Rolling Liquid Glass Marquee (`mt-10 space-y-3.5`): Row 1 (10 frontend devicons scrolling left), Row 2 (10 backend/cloud devicons scrolling right). Pauses on hover.
4. **YouTube Channels (`py-14 sm:py-20`):** `sm:grid-cols-2 lg:grid-cols-3` — 5 channel cards with 16:9 thumbnail, centered glass play button, channel name, focus, subscriber pill.
5. **Latest Articles (`py-14 sm:py-20`, conditional):** `md:grid-cols-3` — 3 newest articles (category, title, 2-line desc).
6. **Get in Touch (`py-16 sm:py-24`):** Glass panel split `lg:col-span-5` (copy, `shouvikdaswork@gmail.com`, `Download Resume`, `View Full CV →`) + `lg:col-span-7` (`<ContactForm />`).

```text
DESKTOP (/)                                       MOBILE (/)
+-------------------------------------------+     +---------------------+
| [SD] Shouvik Das  [Nav x7]  [☀][🎨][⌘K][Hire]|  | [SD]    [☀][⌘K][≡]  |
+-------------------------------------------+     +---------------------+
| • Available for projects · India          |     | • Available...      |
| Hi, I'm Shouvik Das       +-------------+ |     | Hi, I'm Shouvik Das |
| UI/UX, Full-Stack...      |  Portrait   | |     | [Explore] [Resume]  |
| [Explore] [Resume PDF]    |  LIVE       | |     | [Socials...]        |
| [GH][X][IG][YT] All ->    +-------------+ |     | +-----------------+ |
|                           [7+][25K+][5]   |     | |    Portrait     | |
+-------------------------------------------+     | +-----------------+ |
| Featured Projects            View all ->  |     | [ 7+ ][ 25K+ ][ 5 ] |
| [ CodeWA Image 7col ] [ Flagship 5col ]   |     +---------------------+
| [ Card ]   [ Card ]   [ Card ]            |     | Featured Projects   |
| [ Card ]   [ Card ]   [ Card ]            |     | [ CodeWA stacked ]  |
+-------------------------------------------+     | [ Card stacked ]    |
| Skills & Tech Stack                       |     +---------------------+
| [Frontend]  [Backend]  [Design/Cloud]     |     | Skills (1 col)      |
| <<< [HTML][CSS][JS][TS][React][Next]...   |     | <<< Marquee Row 1   |
| >>> [Node][Nest][Mongo][PG][Supabase]...  |     | >>> Marquee Row 2   |
+-------------------------------------------+     +---------------------+
| YouTube Channels (3-col, 5 cards)         |     | YouTube (1 col)     |
| Latest Articles (3-col, 3 cards)          |     | Articles (1 col)    |
| [ Get in Touch (5c) | ContactForm (7c) ]  |     | Contact stacked     |
| [ Footer (dark purple #05030c - DRIFT!) ] |     | [Ask AI] FAB (BR)   |
+-------------------------------------------+     +---------------------+
```

### 4.2 `/about` (`src/app/about/page.tsx`)
Centered header (`GET TO KNOW ME` / `About Shouvik Das`) → 12-col profile grid (left 5c `TiltCard` grayscale→color portrait with location pill; right 7c bio, 4 hobby cards, 5 animated skill bars, terminal stats block, `VIEW FULL RESUME / CV` + `GET IN TOUCH`) → Vertical Creative Timeline (`2021–2024+`) → `SocialDirectoryServer` (heading still says **`All My 12 Social Channels`**, terminal still says `social_platforms 8`, `projects_shipped 7`, `total_subscribers 1594+`).

### 4.3 `/projects` (`src/app/projects/ProjectsClient.tsx`)
Centered header → Stats bar (`7 Total Projects`, featured count, `8+ Tech Stacks Used`, `100% Production Ready`) → Filter Tabs (`All`, `🌐 Web3D`, `⚛ Frontend`, `🎌 Anime`, `🛠 Tools`) → 3-col `TiltCard` grid with `★ FEATURED` neon pink ribbon, quick launch icon, `View Full Specs` modal trigger, and external launch button. Clicking `View Full Specs` opens a `max-w-4xl` dark purple modal (`#090611/90`) with Overview, Core Features, Tech Stack HUD, Achievements, `Full Case Study` link, and `Launch Live Application`.
> **Stale Filter Logic:** `matchFilter` in `ProjectsClient.tsx:26-27` still checks removed dummy keywords (`downloader`, `aether`, `svk`, `nexus`). Under current 7 projects, the `🛠 Tools` tab yields **0 results**.

### 4.4 `/projects/[slug]` (`src/app/projects/[slug]/page.tsx`)
Breadcrumb (`HOME / PROJECTS / TITLE`) → `← Back to all projects` → Badges + H1 + tagline → Full-width 16:9 showcase image with bottom overlay (`LIVE AT EDGE RUNTIME`, optional `Source Code`, `Launch Live App`) → 4-col quick specs bar → System Overview → Architecture Matrix (`Object.entries`) → Engineered Features (2-col) → Engineering Milestones (emerald box) → Next Project Banner.

### 4.5 `/socials` (`src/app/socials/page.tsx`)
Header + `EXPLORE MY LINKTREE (HEYLINK)` pink/purple gradient CTA → Section 1: 5 YouTube cards (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5`) → Section 2: Social cards (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).
> **Incomplete Badge Branching:** Only checks `Instagram`, `Facebook`, `Twitter/X`. `GitHub Developer Profile` and `Shouvik Das Vlogs (YouTube)` inside `socialLinks` fall through to the dark neutral `Twitter/X` button styling with no badge text or icon.

### 4.6 `/articles` & `/articles/[slug]`
- `/articles`: Large `#0e0820` rounded-3xl magazine hero with `scan-line-fx` (left: title, live badge, stats; right: 5 feature pills) → `<BlogListing />` (category filters + live internet search via `/api/live-search`) → dev-only `<DevSyncButton />`.
- `/articles/[slug]`: Reading progress bar → Back link → category/date/read-time/source chips → H1 → Author bar → Hero image → `<AudioArticlePlayer />` → 12-col layout (8c sticky share + prose body + `<ArticleReactions />` + author bio; 4c sticky `<ArticleTableOfContents />`) → Related Discoveries (2-col).

### 4.7 `/uploads`, `/resume`, `/contact`, `/search`, `/privacy`, `/terms`, `404`
- `/uploads`: Header → platform filter pills (`All`, `YouTube`, `Instagram`, `Facebook`) → CSS `columns` masonry grid (1/2/3 cols).
- `/resume`: Toolbar (`Print / Save as PDF`, `Download PDF`, copy email, share) → Resume paper card (`bg-[#090614]/90`, print-friendly white) → Header, Summary, 4-col Skills, Experience timeline, Top 4 Projects, Technical Focus & Languages → Bottom recruiter CTA.
- `/contact`: Centered header → 3-col info cards (`Email`, `Primary Role`, `Location Hub`) → `<ContactForm />`.
- `/search`: Server omnisearch passed to `<SearchResults />`.
- `/privacy` & `/terms`: Centered header + single `GlassCard` legal doc (still reference WebGL telemetry / Three.js camera scroll pathways).
- `404`: Giant gradient `404` + alert pill + search input + diagnostic terminal (`20s` auto-redirect with pause) + 4 quick-action buttons (`Return Home`, `Explore Projects`, `Read Discoveries`, `Ask AI`).

---

## 5. COMPONENTS AND BUTTONS

| Area | Control / Element | Label / Style | Action / States |
| --- | --- | --- | --- |
| Navbar | Brand Logo | `SD` gradient circle + `Shouvik Das` | Navigates to `/`; hover `scale-105` |
| Navbar | 7 Nav Links | Pill text (`text-xs font-medium`) | Navigates to route; active shows Framer `layoutId="liquidNavPill"` |
| Navbar | Mode Toggle | `Sun`/`Moon` circle (`w-8 h-8`) | Toggles `data-mode="dark"|"light"` & saves to `localStorage('shouvik_color_mode')` |
| Navbar | Accent Switcher | 2-color gradient dot + `Palette` icon | Opens `w-64` dropdown with 8 Liquid Glass accent themes; saves `localStorage('shouvik_cyber_theme')` |
| Navbar | Search Button | `Search` icon + `⌘K` | Dispatches `open-command-palette` |
| Navbar | Hire Me CTA | Cyan→Emerald gradient pill | Navigates to `/contact`; hover lift & glow |
| Navbar | Mobile Menu | `Menu`/`X` circle (`lg:hidden`) | Toggles floating mobile drawer (`fixed inset-x-4 top-20`) |
| Global | `Ask AI` FAB | Fixed bottom-right cyan→emerald pill | Opens `AIAssistant` drawer (`390px` desktop, full-width mobile); active `scale-95` |
| Global | `CommandPalette` | `⌘K` / `Ctrl+K` modal (`max-w-2xl`, `84dvh`) | Searches Quick Actions, Navigation, Projects (`/projects/[slug]`), Socials & YouTube; `↑↓` / `Enter` / `Esc`; in-app toast |
| Global | `BookingModal` | `open-booking-modal` (`max-w-xl`, `90dvh`) | Timezone select, 6 slot chips, topic select, name/email inputs, `POST /api/contact`, confetti on real 200 OK |
| Forms | `ContactForm` | Name, Email, Message + `GlowButton` (`SEND DIRECT MESSAGE`) | `POST /api/contact`; shows real success/error banner; confetti on success (legacy pink/purple colors `#ff007f`, `#8b5cf6`) |
| Resume | Toolbar Buttons | `Print / Save as PDF`, `Download PDF`, Copy, Share | `window.print()`, downloads `/Shouvik_Das_Resume.pdf`, clipboard + confetti, native share or **`alert()`** fallback |
| Footer | Top Action Dock | `Schedule 1-on-1 Call`, `Copy Email`, `⌘K` | Opens booking modal, copies email (check icon 2.5s), opens command palette. Dead `openTerminal()` helper still in file (unwired). |
| Footer | `TOP` Rocket Btn | `🚀 TOP` button | Smooth scrolls to `y=0` with `sfx.playWarp()` & rocket lift animation |
| 404 | `Open CyberOS (~)` | Text button inside diagnostic terminal | **BROKEN/DEAD** — dispatches `open-terminal` with no mounted listener (`DeveloperTerminal` is orphaned) |

---

## 6. FEATURES

| Feature | Where It Appears | Files Running It | Status |
| --- | --- | --- | --- |
| Dark / Light Frosted Glass Mode | Global (all pages) | `layout.tsx` (inline bootstrap), `Navbar.tsx`, `CommandPalette.tsx`, `globals.css` | **Works** (some legacy dark surfaces stay dark until overridden by `!important`) |
| 8 Liquid Glass Accent Themes | Global (Navbar + mobile drawer) | `ThemeAccentSwitcher.tsx`, `globals.css` (`[data-theme="..."]`) | **Works** (changes `--primary`, `--secondary`, `--accent`, and `.liquid-orb` colors) |
| Command Center (`⌘K` / touch) | Global | `CommandPalette.tsx` | **Works** (responsive, `50px+` touch rows, category chips, in-app toast, internal project links) |
| AI Portfolio Assistant | Global (`Ask AI` pill) | `AIAssistant.tsx`, `src/app/api/ai-chat/route.ts` | **Works** (XSS-escaped markdown, `gemini-2.5-flash` w/ `systemInstruction`, quick prompt chips, copy reply) |
| 1-Click Call Booking | Footer + Command Center | `BookingModal.tsx`, `src/app/api/contact/route.ts` | **Works** (checks `res.ok`, displays real error instead of fake success) |
| Direct Contact Form | `/` and `/contact` | `ContactForm.tsx`, `src/app/api/contact/route.ts` | **Works** (depends on SMTP/Resend/Formspree env vars being configured) |
| Dual-Row Tech Stack Marquee | `/` (`#skills`) | `src/app/page.tsx`, `globals.css` | **Works** (pauses on hover, respects `prefers-reduced-motion`) |
| Project Filtering & Specs Modal | `/projects` | `ProjectsClient.tsx`, `/api/projects` | **Partial** (`🛠 Tools` filter returns 0 items due to stale dummy keywords) |
| Static Case Studies | `/projects/[slug]` (7 routes) | `src/app/projects/[slug]/page.tsx`, `realData.ts` | **Works** |
| Live News / Articles & Search | `/articles`, `/articles/[slug]`, `/search` | `BlogListing.tsx`, `db.ts`, `/api/live-search`, `/api/cron-news`, `gemini.ts` | **Works** (with static fallback if DB unset) |
| Article Audio Player / TOC / Reactions / Bookmarks | `/articles/[slug]` | `AudioArticlePlayer`, `ArticleTableOfContents`, `ArticleReactions`, `bookmarkStore.ts` | **Works** |
| Social Stats Sync | `/`, `/socials`, `/about` | `socialSync.ts`, `/api/social-sync`, `db.ts` | **Works** (falls back to `realData.ts`) |
| Uploads Masonry Feed | `/uploads` | `UploadsClient.tsx`, `db.ts` | **Works** |
| Printable Executive Resume | `/resume` (`/portfolio` redirects here) | `ResumeClient.tsx` | **Works** (still uses native `alert()` on non-Share browsers) |
| Sound Effects (Web Audio) | Footer, Projects, Booking, Contact, Resume | `src/lib/soundEffects.ts` | **Works** (no global mute toggle UI mounted) |
| CyberOS Developer Terminal | Nowhere (orphaned) | `DeveloperTerminal.tsx` | **BROKEN / UNMOUNTED** (`not-found.tsx` still links to it) |
| WebGL 3D Background & Core | Nowhere (orphaned) | `Background3D.tsx`, `CosmosScene.tsx`, `HeroInteractive3D.tsx` | **DISABLED** (removed for performance; packages still in `package.json`) |

---

## 7. COLORS AND TYPOGRAPHY

### Theme Collision Notice
The site currently mixes **two competing visual systems**:
- **New (Liquid Glass):** Cyan `#06b6d4` + Emerald `#10b981` on deep navy `#060b16` / `#07111f` (used on `/`, `Navbar`, `AIAssistant`, `CommandPalette`, `BookingModal`, `ThemeAccentSwitcher`, `manifest.ts`).
- **Legacy (Cyberpunk):** Neon Pink `#ff007f` + Purple `#8b5cf6` on near-black `#040209` / `#05030c` / `#090614` / `#0b0814` / `#0e0820` (still hardcoded in `Footer`, `ContactForm` confetti, `ProjectsClient`, `articles/page.tsx`, `globals.css` utilities `.gradient-border-card`, `.project-card-premium`, `.section-divider`, `.scan-line-fx`, `.timeline-node`).

### All 8 `[data-theme]` Accent Token Sets (`src/app/globals.css:113-197`)

| Theme ID | UI Name | `--primary` | `--secondary` | `--accent` |
| --- | --- | --- | --- | --- |
| `cyber-cyan` / `liquid-emerald` (default) | Liquid Emerald | `#06b6d4` | `#10b981` | `#22d3ee` |
| `matrix-emerald` | Mint Glass | `#00e676` | `#10b981` | `#22c55e` |
| `ice-arctic` | Arctic Ice | `#38bdf8` | `#818cf8` | `#c084fc` |
| `hyper-violet` | Violet Mist | `#a855f7` | `#ec4899` | `#6366f1` |
| `neon-pink` | Sakura Rose | `#ff007f` | `#8b5cf6` | `#0ea5e9` |
| `sunset-gold` | Solar Amber | `#f59e0b` | `#f97316` | `#e11d48` |
| `crimson-red` | Crimson Glow | `#ff003c` | `#e11d48` | `#f43f5e` |
| `toxic-lime` | Lime Pulse | `#ccff00` | `#84cc16` | `#10b981` |

*Note:* `ThemeAccentSwitcher.tsx` displays slightly softened swatch hexes for some labels (e.g., Mint Glass shows `#10b981`/`#34d399`, Crimson shows `#f43f5e`/`#e11d48`, Lime shows `#84cc16`/`#10b981`) that don't 100% match the CSS vars above.

### Mode Backgrounds
- **Dark mode (`body`):** 3 radial gradients (`rgba(6,182,212,0.14)`, `rgba(16,185,129,0.10)`, `rgba(14,165,233,0.08)`) over `linear-gradient(180deg, #060b16 0%, #050912 50%, #04070e 100%)`, text `#f8fafc`.
- **Light mode (`html[data-mode="light"]`):** 2 radial gradients (`rgba(6,182,212,0.22)`, `rgba(16,185,129,0.18)`) over `linear-gradient(180deg, #f0f9ff 0%, #ecfdf5 52%, #f8fafc 100%)`, text `#0f172a !important`.

### Typography
- **Sans:** `'Outfit', 'Inter', system-ui, -apple-system, sans-serif` (weights 300–900 loaded via Google Fonts `@import`).
- **Mono:** `'Fira Code', 'JetBrains Mono', monospace` (weights 400, 500, 700).
- **Scale highlights:** Hero H1 `text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight`; Section H2 `text-3xl sm:text-4xl font-extrabold`; Card titles `text-base`–`text-lg font-bold`; Body `text-sm sm:text-lg` (hero) / `text-xs sm:text-sm` (cards); Micro/badges `10px`–`11px font-mono`.

### Light Mode Contrast Weakness
`globals.css:350` globally forces `html[data-mode="light"] .text-white { color: #0f172a !important; }`. While common hardcoded dark surfaces (`.bg-[#07111f]/80`, `.bg-[#0b0814]/50`, etc.) have `!important` overrides to white glass, **some subpage surfaces are NOT listed** (e.g., `bg-[#090611]/90` modal in `ProjectsClient.tsx`, `bg-[#090614]/90` in `ResumeClient.tsx`, `bg-[#0b0814]/70` in `articles/[slug]/page.tsx`, `bg-[#090516]/80` in `projects/[slug]/page.tsx`, `bg-[#05030e]/80` terminal in `about/page.tsx`, `bg-[#0c0820]/90` in `not-found.tsx`, `bg-[#0e0820]/90` gradient in `articles/page.tsx`). In Light Mode, text turns dark `#0f172a` on top of those still-dark backgrounds!

---

## 8. ANIMATIONS

| Element | Trigger | Movement / Effect | Duration & Easing | File |
| --- | --- | --- | --- | --- |
| Ambient Liquid Orbs (`.liquid-orb`) | Load (loop) | `translate3d(38px,-28px,0) scale(1.06)` ↔ `(-26px,24px,0) scale(0.96)` | `22s ease-in-out infinite alternate` (delays `-7s`, `-14s`) | `globals.css:244-258` |
| Dual-Row Tech Marquee (`.tech-marquee-track`) | Load (loop), pauses on hover | `translateX(0)` → `translateX(-50%)` (Row 2 reversed) | `34s` / `38s linear infinite` | `globals.css:288-302` |
| Active Nav Pill (`liquidNavPill`) | Click / route change | Shared-element spring morph | `type: 'spring', stiffness: 400, damping: 32` | `Navbar.tsx:79` |
| Mobile Drawer | Click menu toggle | `y: -12 → 0`, `opacity: 0 → 1` | `0.22s` | `Navbar.tsx:136` |
| Hero CTA Shine Sweep | Hover | Gradient overlay `-translate-x-full → translate-x-full` | `700ms` CSS transition | `page.tsx:149` |
| Card Images & Portrait | Hover | `scale(1) → scale(1.05)` | `700ms` CSS transition | `page.tsx`, `ProjectsClient.tsx` |
| Command Center & Toast | `⌘K` / click / toast | Modal `scale 0.96 → 1, y: -10 → 0`; backdrop fade | `0.18s` / `0.16s` | `CommandPalette.tsx` |
| AI Assistant Drawer | Click `Ask AI` | `y: 16 → 0, scale: 0.96 → 1, opacity: 0 → 1`; typing dots `animate-bounce` | `0.2s` | `AIAssistant.tsx` |
| Project Cards (`ProjectsClient`) | Mount / filter change | `y: 20 → 0, opacity: 0 → 1` + `popLayout` exit `scale: 0.95` | `0.3s`, stagger `idx * 0.06s` | `ProjectsClient.tsx:137` |
| Project Specs Modal | Click `View Full Specs` | `scale: 0.9 → 1, y: 30 → 0` | Spring `damping: 25, stiffness: 180` | `ProjectsClient.tsx:254` |
| Uploads Masonry Cards | Mount / filter | `y: 20 → 0, opacity: 0 → 1` + `layout` reflow | `0.35s`, stagger `idx * 0.04s` | `UploadsClient.tsx:100` |
| Skill Bars (`/about`) | Load | `width: 0% → var(--skill-level)` | `1.4s cubic-bezier(0.4, 0, 0.2, 1)` | `globals.css:101,517` |
| Scan Line (`/articles`) | Load (loop) | Vertical line `translateY(-100%) → translateY(100vh)` | `3s linear infinite` | `globals.css:54,650` |
| Scroll Progress Bar | Scroll | Inline `width: ${pct}%` | `duration-75 ease-out` | `ScrollProgress.tsx` |
| Confetti Bursts | Form/booking submit, copy email | Particle canvas burst | `canvas-confetti` default | `ContactForm`, `BookingModal`, `ResumeClient` |
| Reduced Motion Guard | OS preference | Disables `.liquid-orb`, `.tech-marquee-track`, `.animate-pulse`, `.animate-ping` | `@media (prefers-reduced-motion: reduce)` | `globals.css:331-338` |

---

## 9. GLASS EFFECTS

> **No SVG Refraction / Displacement Filter Used:** There is **zero** `feDisplacementMap` refraction filter anywhere in the codebase. The only SVG filter is a subtle 3%-opacity `feTurbulence` fractal noise grain overlay on `body::before` (`globals.css:379`).

### Exact Glass Styles in Code

1. **Primary `.glass-panel` (`src/app/globals.css:407-429`)**
   - `background: linear-gradient(160deg, rgba(15, 23, 42, 0.56) 0%, rgba(8, 15, 28, 0.68) 100%)`
   - `backdrop-filter: blur(26px) saturate(190%)` (`-webkit-` prefixed)
   - `border: 1px solid rgba(148, 163, 184, 0.16); border-top-color: rgba(255, 255, 255, 0.22); border-radius: 1.35rem;`
   - `box-shadow: 0 18px 48px -12px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(6,182,212,0.08)`
   - Light mode override: `rgba(255,255,255,0.82) → rgba(240,249,255,0.72)`, `border-color: rgba(15,23,42,0.12)`, `border-top-color: rgba(255,255,255,0.98)`.

2. **Marquee Pill `.tech-glass-pill` (`src/app/globals.css:303-328`)**
   - `background: linear-gradient(155deg, rgba(15,23,42,0.62) 0%, rgba(8,15,28,0.72) 100%)`
   - `backdrop-filter: blur(20px) saturate(180%)`
   - `border: 1px solid rgba(148,163,184,0.18); border-top-color: rgba(255,255,255,0.24);`

3. **Navbar Pill (`src/components/Navbar.tsx:53-54`)**
   - Unscrolled: `bg-[#07111f]/55 backdrop-blur-xl border-white/10`
   - Scrolled: `bg-[#07111f]/80 backdrop-blur-2xl border-white/14` + inset top specular line

4. **Overlays (`AIAssistant`, `CommandPalette`, `ThemeAccentSwitcher`)**
   - `bg-[#07111f]/92` or `/95` + `backdrop-blur-2xl` + `border-white/15`

5. **Deep & Input Legacy Classes (`globals.css:431-458`)**
   - `.glass-panel-deep`: `rgba(6,3,14,0.82)`, `blur(36px) saturate(240%)`
   - `.glass-input`: `rgba(8,5,18,0.45)`, `blur(10px)`

### What Sits Behind Glass & Why It May Look Weak
- **Behind the glass:** Only 3 large, heavily blurred CSS radial orbs (`.liquid-orb` at `blur(110px)`, `opacity: 0.42` in dark / `0.34` in light) sitting over a very dark `#060b16` canvas.
- **Why it can look flat/weak in practice:**
  1. **Low-contrast backdrop:** Heavy `blur(110px)` over `#060b16` produces a smooth, nearly uniform gradient — so `backdrop-filter: blur(26px)` has almost no sharp edges or high-frequency color shapes to visibly refract or blur behind cards.
  2. **High surface opacity on modals/drawers:** `bg-[#07111f]/92`–`/95` is almost opaque; very little background bleeds through.
  3. **No edge refraction / caustic specular highlight:** True Apple-style "liquid glass" relies on crisp inner rim gradients, subtle chromatic edge dispersion, or displacement distortion — not just uniform `blur()`.
  4. **Overridden dark backgrounds on subpages:** `ContactForm` (`bg-[#0b0814]/50`), `ProjectsClient` (`bg-[#0b0814]/40`), and `Footer` (`bg-[#05030c]`) override `.glass-panel` transparency with darker hex fills.

---

## 10. RESPONSIVENESS

### Breakpoints Used
Standard Tailwind v4 breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`.

### Behavior Across Viewports
- **Mobile (`< 640px`):** Single-column stacking across hero, projects, skills, YouTube, articles, and contact. Navbar collapses links into floating drawer (`lg:hidden`), hides `Shouvik Das` text, `Hire Me` button, and desktop `ThemeAccentSwitcher` (copy exists inside mobile drawer). `AIAssistant` drawer spans `left-3 right-3`, capped at `max-h-[78dvh]`. `CommandPalette` uses `max-h-[84dvh]` and `min-h-[50px]` touch rows.
- **Tablet (`640px–1023px`):** 2-column grids for projects, YouTube, and socials. Navbar stays in hamburger drawer mode until `lg: 1024px`.
- **Laptop (`1024px–1279px`):** Full desktop pill Navbar appears. Homepage hero switches to `lg:grid-cols-12` (7c/5c). `/socials` YouTube grid uses `lg:grid-cols-3` (avoids the old squeezed 5-column layout).
- **Large (`≥ 1280px`):** Homepage stays cleanly centered at `max-w-6xl` (`1152px`); subpages use `max-w-7xl` (`1280px`). `/socials` YouTube expands to `xl:grid-cols-5`.

### Known Overflow / Layout / UX Issues
1. **`globals.css` declares `overflow-x` twice:** `overflow-x: hidden` on `body` (line 232) and `overflow-x: clip` on `html, body` (line 340). The second wins, which is good for `position: sticky`, though `hidden` should be removed for clarity.
2. **Light Mode dark-surface leaks:** Several subpage cards/modals listed in Section 7 stay pitch dark while `.text-white` flips to `#0f172a !important`, creating unreadable contrast in Light Mode.
3. **`ProjectsClient.tsx` modal height:** Uses `max-h-[90vh]` instead of `90dvh` (mobile browser address bars can clip bottom buttons).
4. **Navbar link crowding around `1024px–1100px`:** 7 links + logo + mode toggle + theme dot + `⌘K` + `Hire Me` sit inside a single pill; tight spacing right at the `lg` threshold.
5. **External devicon marquee images:** Uses hotlinked `cdn.jsdelivr.net` SVGs — if blocked or offline, pills show broken icon alt text.

---

## 11. PERFORMANCE

| Area | Finding | Impact on Low-End Phones / Load Time |
| --- | --- | --- |
| **Unused Heavy Dependencies** | `three` (`^0.184.0`), `@react-three/fiber` (`^9.6.1`), `@react-three/drei` (`^10.7.7`) remain in `package.json` even though all 3D components are orphaned | Bloats `node_modules`, install time, and risk of accidental bundle inclusion |
| **Render-Blocking Font `@import`** | `src/app/globals.css:1` uses CSS `@import url('https://fonts.googleapis.com/...')` for 3 font families (`Outfit`, `Inter`, `Fira Code`) | Delays first paint (FCP/LCP) and causes layout shift vs `next/font/google` |
| **Heavy Full-Viewport `filter: blur(110px)`** | `.liquid-orb` runs 3 massive (`460–520px`) continuously animated `blur(110px)` layers + `body::before` full-screen SVG noise texture | High GPU compositing cost on budget Android devices and older Safari WebKit |
| **Stacked `backdrop-filter: blur(...)`** | 15+ simultaneous `backdrop-blur-xl/2xl` panels + scrolled `Navbar` + `tech-glass-pill` marquee pills (`20` pills × `2` duplicates = `40` blurred pills!) | Very expensive repaint during scrolling on low-end mobile GPUs; reducing marquee pill blur or using translucent borders helps drastically |
| **Unoptimized Images (`images.unoptimized: true`)** | Required for Cloudflare compatibility, so raw `public/assets/` files are served directly | Total `public/assets/` size is **~1.13 MB** across 9 images. Largest files: `otaku-insider-icon.png` (`238 KB`), `codewa.png` (`234 KB`), `amo-logo.png` (`146 KB`), `aniotakumedia.png` (`119 KB`), `shouvik.jpg` (`100 KB`). Convert PNGs to WebP/AVIF to cut 60–80%. |
| **Orphaned / Dead Code Weight** | 17 orphaned/transitive components + 5 unused starter SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) | Maintenance clutter and lint noise |
| **Legacy `ambient-glow` Blobs on Subpages** | Subpages (`/about`, `/projects`, `/articles`, `/socials`, `/resume`, `/contact`, `/uploads`, `/privacy`, `/terms`, `404`) still render extra `700×700` `blur(160px)` `.ambient-glow` divs **on top of** the global `.liquid-backdrop` from `layout.tsx` | Double GPU blur layers on every subpage |
| **External CDN Devicon Requests** | Homepage marquee makes 20 external requests to `cdn.jsdelivr.net/gh/devicons/...` | Extra DNS/TLS round-trips; bundling inline SVGs or local sprites eliminates external dependency |
| **Positive Wins Already in Place** | WebGL removed from active routes; `SafeImage` uses `loading="lazy"` + `decoding="async"` (and `priority` for hero portrait); `prefers-reduced-motion` pauses orb/marquee loops; ISR `revalidate = 60` caches pages | Good baseline responsiveness and fast SSR hydration |

---

*End of Report — All 11 sections completed based strictly on verified repository state.*
