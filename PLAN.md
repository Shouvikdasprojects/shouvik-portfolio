# Liquid Glass Redesign Plan (`PLAN.md`)

**Branch:** `glass-redesign` (created from `main`, uncommitted baseline changes preserved; will NOT push to or merge into `main` without explicit approval).
**Constraints:** One phase at a time with build check + approval gate after each phase. Zero API logic or route changes. Zero invented numbers, clients, achievements, or testimonials.

---

## Verified Discrepancies Found Against `SITE_REPORT.md`

Quick check against real source code confirmed every item in `SITE_REPORT.md`, plus exact locations:
- **Stats mismatch (`25K+` vs `1594+`, `12` vs `10`/`9`, `8` platforms):**
  - `src/lib/realData.ts:48` & `src/lib/socialSync.ts:119` list `Anime Nation India (Insta)` as `"25K+"`.
  - `src/app/page.tsx:217`, `src/app/layout.tsx`, `src/app/opengraph-image.tsx:97`, `src/app/about/page.tsx:91`, `src/app/resume/ResumeClient.tsx`, `src/components/Footer.tsx` say `25K+` / `25,000+`.
  - `src/app/about/page.tsx:157,160,253` hardcodes `social_platforms 8`, `total_subscribers 1594+`, and heading `All My 12 Social Channels` (actual `realData.ts`: `10` entries in `socialLinks`, `5` in `youtubeChannels`).
- **Availability:** `src/components/Footer.tsx:70` says `AVAILABLE FOR Q3/Q4 2026 CONTRACTS`.
- **Dead / Broken Items:**
  - `src/app/projects/ProjectsClient.tsx:26-27` checks removed dummy keywords (`downloader`, `aether`, `svk`, `nexus`); `🛠 Tools` returns **0** results.
  - `src/app/not-found.tsx:44` still dispatches `open-terminal` (`Open CyberOS (~)` button). `src/components/Footer.tsx:47` still has unused `openTerminal()` helper.
  - `src/components/Footer.tsx:163-185` Case Studies list omits `CodeWA v1.0.1`.
  - `src/app/socials/page.tsx` only has badge/icon branches for `Instagram`, `Facebook`, `Twitter/X` — `GitHub` and `YouTube` entries fall through.
- **Double background blur:** `.ambient-glow` (`700×700`, `blur(160px)`) appears **28 times** across 11 pages + `Footer.tsx` (and in 3 orphaned components) on top of `.liquid-backdrop` in `layout.tsx`.
- **Baseline working tree note:** `git status` shows pre-existing uncommitted changes from earlier work on `main`. They were carried onto `glass-redesign` intact.

---

## Phase-by-Phase File Plan

### PHASE 1: Fix Errors & Data Consistency
No visual redesign yet — fix broken logic, missing links, stale stats, and Light Mode contrast bugs.

- **Files to change:**
  - `src/lib/realData.ts` — single exported stats source (only after user confirms real numbers).
  - `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/layout.tsx`, `src/app/opengraph-image.tsx`, `src/app/resume/ResumeClient.tsx` — consume unified stats & clear labels (never modify API route logic).
  - `src/components/Footer.tsx` — update availability text, add `CodeWA v1.0.1` to Case Studies, remove unused `openTerminal()`.
  - `src/app/projects/ProjectsClient.tsx` — update filter tabs/matcher to match real 7 projects; remove empty `Tools` tab.
  - `src/app/not-found.tsx` — remove dead `Open CyberOS (~)` button & `openTerminal()` helper.
  - `src/app/socials/page.tsx` — add proper `GitHub` and `YouTube` badges & icons.
  - `src/app/globals.css` (and missing surface classes across `ProjectsClient.tsx`, `ResumeClient.tsx`, `articles/page.tsx`, `articles/[slug]/page.tsx`, `projects/[slug]/page.tsx`, `about/page.tsx`, `not-found.tsx`) — fix unreadable dark-text-on-dark-bg in Light Mode.
- **Risks:** Changing stats in `layout.tsx` / `opengraph-image.tsx` changes SEO/OG descriptions; keep accurate. Do NOT modify `src/app/api/ai-chat/route.ts` logic (only flag if its text mentions `25K+` separately).
- **Check:** `npm run build` passes; test Light Mode on every page + modal; verify every `/projects` filter returns ≥ 1 project.

### PHASE 2: Liquid Glass Design System
Establish one cohesive design language (`#06b6d4` cyan → `#10b981` emerald on `#060b16` navy) while keeping the 8-theme accent switcher working.

- **Files to change:**
  - `src/app/globals.css` — shared tokens (color, 8px spacing scale, radius, shadow, type scale, motion curves), replace all hardcoded `#ff007f` / `#8b5cf6` / `#05030c` / `#0b0814` / `#0e0820` tokens, remove `.ambient-glow` rules, keep `[data-theme="..."]` accent overrides + clean `[data-mode="light"]` token overrides.
  - `src/components/ui/LiquidBackground.tsx` (new) + `src/app/layout.tsx` — 4–5 clearly visible, slowly moving gradient shapes (`blur(30-50px)`), fewer layers on mobile.
  - `src/components/ui/GlassCard.tsx` (upgrade) — `rgba(255,255,255,0.06)` fill, `backdrop-filter: blur(16px) saturate(180%)` (`-webkit-` prefixed), brighter top-left gradient rim, inset highlight, soft shadow, desktop-only mouse-following reflection (`@media (hover: hover)`), Light Mode variant.
  - `src/components/ui/GlassButton.tsx` (or upgraded `GlowButton.tsx`), shared input/chip/modal styles — consistent `hover`, `active`, `focus-visible`, `disabled`, `loading` states.
  - `src/components/Navbar.tsx` — SVG displacement refraction filter **on navbar only**, with normal glass fallback for browsers without SVG backdrop-filter support (e.g., Firefox/Safari fallback).
  - `src/components/ThemeAccentSwitcher.tsx` — align preview swatch hexes with actual CSS variables.
- **Risks:** SVG `feDisplacementMap` inside `backdrop-filter` is Chromium-only and can glitch on Safari/Firefox; must use progressive enhancement (`@supports` / feature fallback) to plain frosted glass.
- **Check:** `npm run build`; verify Dark + Light modes and all 8 accent themes; verify navbar fallback & smooth mouse reflection only on desktop.

### PHASE 3: Apply System Page by Page (pausing after each group)
- **3a — Global Chrome:** `src/components/Navbar.tsx` (desktop pill + mobile drawer), `src/components/Footer.tsx`.
- **3b — Homepage:** `src/app/page.tsx` — stronger hero hierarchy, clear CTAs, featured `CodeWA v1.0.1` first, even bento grid.
- **3c — Projects:** `src/app/projects/ProjectsClient.tsx`, `src/app/projects/[slug]/page.tsx` (remove extra `.ambient-glow` divs, unify specs modal to Liquid Glass).
- **3d — Core Profile & Hiring:** `src/app/about/page.tsx`, `src/app/about/SocialDirectoryServer.tsx`, `src/app/resume/ResumeClient.tsx` (replace `alert()` with glass toast), `src/app/contact/page.tsx`, `src/components/ContactForm.tsx`.
- **3e — Content & Legal:** `src/app/articles/page.tsx`, `src/app/articles/[slug]/page.tsx`, `src/components/BlogListing.tsx`, `src/app/socials/page.tsx`, `src/app/uploads/page.tsx`, `src/app/uploads/UploadsClient.tsx`, `src/app/search/page.tsx`, `src/components/SearchResults.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/not-found.tsx`.
- **Risks:** `Footer.tsx`, `ProjectsClient.tsx`, `ResumeClient.tsx` are large files — keep print styles intact on `/resume` and preserve all existing links/actions.

### PHASE 4: Responsive & Accessibility Pass
- Test viewports: `320`, `375`, `430`, `768`, `1024`, `1280`, `1440`, `1920px`.
- Verify zero horizontal scroll, zero overlap, no clipped modals (`dvh` + `env(safe-area-inset-*)`).
- Ensure touch targets ≥ `44px`, uncrowded navbar at `1024–1100px`, full keyboard nav, visible `:focus-visible`, accurate `alt` text, and `≥ 4.5:1` contrast in both Dark & Light modes.
- **Files likely touched:** `Navbar.tsx`, `CommandPalette.tsx`, `AIAssistant.tsx`, `BookingModal.tsx`, `ProjectsClient.tsx`, `Footer.tsx`, `globals.css`.

### PHASE 5: Motion & Performance
- Subtle scroll reveals, hover lift, smooth `200–500ms` transitions, strict `prefers-reduced-motion` support.
- Remove `backdrop-filter` from marquee pills (use translucent glass borders/fills instead); reduce moving background layers on mobile.
- Switch Google Fonts from render-blocking `@import` in `globals.css` to `next/font/google` in `src/app/layout.tsx`.
- Compress `public/assets/*` PNG/JPG images to WebP (keep fallbacks/paths updated).
- Replace external `cdn.jsdelivr.net` marquee icons with local SVGs.
- **List only (delete after approval):**
  - Unused packages: `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`.
  - Orphaned components (15 + 2 transitive): `Background3D`, `CosmosScene`, `HeroInteractive3D`, `AmbientAudioPlayer`, `DeveloperTerminal`, `FloatingActionDock`, `GitHubActivity`, `HireWidget`, `LiveTrafficIndicator`, `ScrollReveal`, `SpotlightCursor`, `TechStack`, `Testimonials`, `HeroText`, `Magnetic`, `ProfileTiltCard`, `ModernDigitalClock`.
  - Unused starter SVGs in `public/`: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`.
- Run mobile Lighthouse and report **real scores** (or explicitly state if Lighthouse CLI isn't available in the environment).

---

## Questions for You (Need Answers Before Starting Phase 1)

1. **Real Audience / Channel Stats:** What are the exact true numbers you want shown everywhere (single source of truth)?
   - Total combined followers/audience across all platforms (is `25K+` accurate for Anime Nation India / total, or should we show a different verified number)?
   - Total YouTube subscribers across your 5 channels (code currently says `1594+` in `/about`).
   - Exact count & label for social platforms/channels (`realData.ts` has `5` YouTube channels and `10` entries in `socialLinks`, incl. GitHub, HeyLink, and 1 duplicate YT link — should we say `5 YouTube Channels` & `9 Social Profiles`, or another exact count?).
2. **Current Availability:** Footer currently says `AVAILABLE FOR Q3/Q4 2026 CONTRACTS`. What exact status should we display? (e.g., `Available for Freelance & Full-Time — 2027`, `Available Now`, `Open for Selected Projects`, etc.)
3. **Cluttered / "System / Terminal" Decoration:** Should we **remove or simplify** these cyberpunk/terminal-style decorative blocks?
   - `shouvik@portfolio ~ stats` terminal box on `/about`
   - `telemetry_diagnostic.log` terminal box on `404`
   - `SYSTEM ONLINE` / `Build Engine: Turbopack v16.2.6` / `Edge Latency < 50ms` SLA box in `Footer`
   - `scan-line-fx` animation on `/articles` hero
4. **Projects Filter Tabs:** For the 7 real projects (`CodeWA v1.0.1`, `7MEDIA`, `Otaku Insider`, `AniSpectra`, `ANI Media Online`, `Anime Nation India`, `AniOtakuMedia`), would you like tabs `All`, `Full-Stack / API`, `Frontend / Web`, `Anime & Media` (removing empty `Tools` & stale dummy keywords)?
5. **Legal Copy (`/privacy`, `/terms`):** Both pages still mention WebGL telemetry / Three.js shaders. Should we update that copy to match the current Liquid Glass / non-WebGL site in Phase 3e?

Reply with your answers + `"approved"` to start **Phase 1**.
