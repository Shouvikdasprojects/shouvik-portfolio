import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import SafeImage from '@/components/ui/SafeImage';
import {
  personalInfo,
  portfolioStats,
  projectsList,
  socialLinks as baseSocials,
  youtubeChannels as baseYoutube,
} from '@/lib/realData';
import { getArticles, getSocialStats } from '@/lib/db';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
  Layers,
  Mail,
  Palette,
  Play,
  Sparkles,
  Tv,
  Zap,
} from 'lucide-react';

export const revalidate = 60;

function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const skillPillars = [
  {
    icon: Code2,
    title: 'Frontend & Spatial 3D',
    desc: 'Fast, responsive interfaces with motion, liquid glass surfaces, and hardware-accelerated visuals.',
    items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Three.js / R3F'],
  },
  {
    icon: Layers,
    title: 'Backend, APIs & Edge',
    desc: 'Low-RAM REST gateways, serverless databases, auth systems, and edge-cached deployments.',
    items: ['NestJS 11', 'Node.js 22', 'PostgreSQL (Neon)', 'Drizzle / TypeORM', 'Baileys API', 'Supabase & MongoDB'],
  },
  {
    icon: Palette,
    title: 'Design, Cloud & Media',
    desc: 'End-to-end product design, zero-cost cloud architectures, and multi-channel anime storytelling.',
    items: ['UI/UX & Figma', 'Cloudflare Workers/Pages', 'Vercel & Render', 'n8n Automation', 'Video Editing / VFX', 'YouTube SEO'],
  },
];

const rollingRow1 = [
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'React 19', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js 16', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Framer Motion', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg' },
  { name: 'Three.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg' },
  { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
];

const rollingRow2 = [
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'NestJS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
  { name: 'Socket.IO', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg' },
  { name: 'Cloudflare', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg' },
  { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
];

export default async function Portfolio() {
  const allArticles = await getArticles();
  const dbStats = await getSocialStats();

  const dynamicYoutube =
    dbStats.length > 0
      ? baseYoutube.map((ch) => {
          const chId = ch.name.includes('Vlogs')
            ? 'youtube_vlogs'
            : ch.name.includes('Manga')
              ? 'youtube_manga'
              : ch.name.includes('X Anime')
                ? 'youtube_xanime'
                : ch.name.includes('Senpai')
                  ? 'youtube_senpai'
                  : 'youtube_animenation';
          const match = dbStats.find((s) => s.id === chId);
          return match?.followers ? { ...ch, subscribers: match.followers } : ch;
        })
      : baseYoutube;

  const [flagship, ...otherProjects] = projectsList;
  const featuredGrid = otherProjects.slice(0, 6);
  const latestArticles = allArticles.slice(0, 3);
  const quickSocials = baseSocials.filter((s) =>
    ['GitHub Developer Profile', 'Twitter / X Profile', 'Personal Instagram', 'Shouvik Das Vlogs (YouTube)'].includes(
      s.name,
    ),
  );

  return (
    <div className="min-h-screen relative overflow-x-clip">
      <Navbar />

      {/* Global Liquid Glass backdrop is rendered in layout.tsx */}

      <main className="relative z-10">
        {/* ==================== 1. CLEAN LIQUID GLASS HERO ==================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 sm:pt-36 pb-16 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/6 backdrop-blur-xl border border-cyan-400/25 text-xs font-medium text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse" />
                Available for projects · India
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-white">
                Hi, I&rsquo;m{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300">
                  {personalInfo.name}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                UI/UX Architect, Full-Stack &amp; API Builder, and Anime Content Creator. I craft fast,
                self-hosted products like <strong className="text-white">CodeWA</strong>{' '}and cinematic web
                experiences powered by Next.js, NestJS &amp; Edge Cloud.
              </p>

              {/* Liquid Glass Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  href="#projects"
                  className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] font-bold text-sm shadow-[0_10px_30px_rgba(6,182,212,0.32)] hover:shadow-[0_14px_38px_rgba(16,185,129,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all overflow-hidden"
                >
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Projects <ArrowRight size={16} />
                  </span>
                </Link>

                <a
                  href={personalInfo.resumeUrl}
                  download="Shouvik_Das_Resume.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/7 hover:bg-white/12 backdrop-blur-xl border border-white/15 hover:border-cyan-300/40 text-white font-semibold text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  <Download size={15} className="text-cyan-300" /> Resume PDF
                </a>
              </div>

              {/* Quick Social Links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
                {quickSocials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/35 text-xs text-slate-300 hover:text-white transition-all"
                  >
                    {s.name.replace(' Developer Profile', '').replace(' Profile', '').replace(' (YouTube)', '')}
                    <ArrowUpRight size={12} className="text-cyan-300" />
                  </a>
                ))}
                <Link
                  href="/socials"
                  className="text-xs text-cyan-300 hover:text-emerald-300 font-medium px-2 transition-colors"
                >
                  All socials →
                </Link>
              </div>
            </div>

            {/* Right Liquid Glass Portrait Card */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4">
              <div className="relative w-full max-w-[360px] rounded-[2rem] p-3 glass-panel group">
                <div className="relative aspect-[4/4.3] rounded-[1.45rem] overflow-hidden bg-slate-900">
                  <SafeImage
                    src={personalInfo.avatarUrl}
                    fallbackSrc="/assets/shouvik.jpg"
                    alt={personalInfo.name}
                    priority
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04111c]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[#07111f]/75 backdrop-blur-xl border border-white/15">
                    <div>
                      <p className="text-xs font-bold text-white leading-tight">{personalInfo.name}</p>
                      <p className="text-[11px] text-cyan-200 leading-tight">Builder · Creator</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-mono font-bold text-emerald-300">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean 3-Stat Glass Strip (Single Source of Truth) */}
              <div className="grid grid-cols-3 gap-2.5 w-full max-w-[360px]">
                {[
                  { val: `${portfolioStats.projectCount}`, label: 'Projects' },
                  { val: portfolioStats.instagramAnimeNationFollowers, label: 'IG Followers' },
                  { val: portfolioStats.youtubeSubscribersFormatted, label: `YT Subs (${portfolioStats.youtubeChannelCount} ch)` },
                ].map((st) => (
                  <div
                    key={st.label}
                    className="glass-panel !rounded-2xl py-3 px-2 text-center hover:!transform-none"
                  >
                    <p className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                      {st.val}
                    </p>
                    <p className="text-[10px] font-medium text-slate-400 mt-0.5 leading-tight">{st.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 text-center max-w-[360px]">
                {portfolioStats.instagramAnimeNationFollowers} Instagram followers (Anime Nation India) · {portfolioStats.youtubeSubscribersFormatted} YouTube subscribers ({portfolioStats.youtubeChannelCount} channels)
              </p>
            </div>
          </div>
        </section>

        {/* ==================== 2. FLAGSHIP & PROJECTS BENTO ==================== */}
        <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-cyan-300 mb-2">
                <Sparkles size={13} /> Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-emerald-300 transition-colors"
            >
              View all {projectsList.length} projects <ArrowRight size={15} />
            </Link>
          </div>

          {/* Flagship Hero Card (CodeWA v1.0.1) */}
          {flagship && (
            <div className="glass-panel p-4 sm:p-6 mb-6 group">
              <div className="grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                  <SafeImage
                    src={flagship.imageUrl}
                    fallbackSrc="/assets/codewa.png"
                    alt={flagship.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-400/30 text-[11px] font-mono font-bold text-cyan-200">
                      ★ FLAGSHIP BUILD
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/6 border border-white/10 text-[11px] font-mono text-emerald-300">
                      MIT Open Source
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{flagship.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{flagship.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {flagship.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-white/6 border border-white/10 text-[11px] font-mono text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      href={`/projects/${toSlug(flagship.title)}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] font-bold text-xs shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:-translate-y-0.5 transition-all"
                    >
                      Case Study <ArrowRight size={14} />
                    </Link>
                    <a
                      href={flagship.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/15 text-white font-semibold text-xs transition-all"
                    >
                      Live Site <ExternalLink size={13} />
                    </a>
                    {'githubUrl' in flagship && flagship.githubUrl && (
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/15 text-white font-semibold text-xs transition-all"
                      >
                        GitHub <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Clean 3-Column Bento Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredGrid.map((proj) => (
              <Link
                key={proj.title}
                href={`/projects/${toSlug(proj.title)}`}
                className="glass-panel p-4 flex flex-col gap-3 group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-white/10">
                  <SafeImage
                    src={proj.imageUrl}
                    fallbackSrc="/assets/7media.jpg"
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {proj.title}
                  </h3>
                  <ArrowUpRight size={16} className="text-slate-400 group-hover:text-emerald-300 shrink-0 mt-1 transition-colors" />
                </div>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{proj.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                  {proj.techStack.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full bg-white/6 border border-white/10 text-[10px] font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ==================== 3. SKILLS & STACK ==================== */}
        <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-emerald-300 mb-2">
              <Zap size={13} /> Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Skills &amp; Tech Stack
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {skillPillars.map(({ icon: Icon, title, desc, items }) => (
              <div key={title} className="glass-panel p-6 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1.5">{title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full bg-white/6 border border-white/10 text-[11px] font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Rolling Liquid Glass Tech Stack Marquee */}
          <div className="mt-10 space-y-3.5">
            <div className="tech-marquee-wrap py-1">
              <div className="tech-marquee-track">
                {[...rollingRow1, ...rollingRow1].map((tech, i) => (
                  <div key={`r1-${tech.name}-${i}`} className="tech-glass-pill">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tech.icon} alt={tech.name} width={20} height={20} loading="lazy" decoding="async" className="w-5 h-5 object-contain shrink-0" />
                    <span className="text-xs font-semibold text-white">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="tech-marquee-wrap py-1">
              <div className="tech-marquee-track reverse">
                {[...rollingRow2, ...rollingRow2].map((tech, i) => (
                  <div key={`r2-${tech.name}-${i}`} className="tech-glass-pill">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tech.icon} alt={tech.name} width={20} height={20} loading="lazy" decoding="async" className="w-5 h-5 object-contain shrink-0" />
                    <span className="text-xs font-semibold text-white">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 4. CREATOR NETWORK (5 YT CHANNELS) ==================== */}
        <section id="channels" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-cyan-300 mb-2">
                <Tv size={13} /> Content Network
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                YouTube Channels
              </h2>
            </div>
            <Link
              href="/socials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-emerald-300 transition-colors"
            >
              View full directory <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {dynamicYoutube.map((ch) => (
              <a
                key={ch.name}
                href={ch.url}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-4 flex flex-col gap-3 group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-white/10">
                  <SafeImage
                    src={ch.recentVideo?.thumbnail || ch.avatar}
                    fallbackSrc={ch.avatar}
                    alt={ch.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/35 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <Play size={16} fill="currentColor" />
                    </span>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white truncate group-hover:text-cyan-300 transition-colors">
                      {ch.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{ch.focus}</p>
                  </div>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-mono font-bold text-emerald-300">
                    {ch.subscribers}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ==================== 5. LATEST ARTICLES ==================== */}
        {latestArticles.length > 0 && (
          <section id="articles" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-emerald-300 mb-2">
                  <Sparkles size={13} /> Writing &amp; News
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Latest Articles
                </h2>
              </div>
              <Link
                href="/articles"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-emerald-300 transition-colors"
              >
                All articles <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {latestArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/articles/${art.slug}`}
                  className="glass-panel p-5 flex flex-col gap-3 group hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300">
                    {art.category || 'Tech'}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 mt-auto leading-relaxed">
                    {art.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ==================== 6. CLEAN CONTACT SECTION ==================== */}
        <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="glass-panel p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-cyan-300">
                <Mail size={13} /> Get in Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Let&rsquo;s build something clean.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Need a custom Next.js app, WhatsApp API automation with CodeWA, or UI/UX redesign?
                Send a message directly or email{' '}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-cyan-300 hover:text-emerald-300 underline underline-offset-4"
                >
                  {personalInfo.email}
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={personalInfo.resumeUrl}
                  download="Shouvik_Das_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/15 text-xs font-semibold text-white transition-all"
                >
                  <Download size={14} className="text-cyan-300" /> Download Resume
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-all"
                >
                  View Full CV →
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
