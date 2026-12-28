import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import GlassCard from '@/components/ui/GlassCard';
import SafeImage from '@/components/ui/SafeImage';
import {
  personalInfo,
  portfolioStats,
  projectsList,
  uniqueSocialLinks,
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
    desc: 'Responsive, high-contrast interfaces with Liquid Glass surfaces and smooth motion.',
    items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Three.js / R3F'],
  },
  {
    icon: Layers,
    title: 'Backend, APIs & Edge',
    desc: 'Low-RAM REST gateways, serverless databases, auth flows, and edge-cached deploys.',
    items: ['NestJS 11', 'Node.js 22', 'PostgreSQL (Neon)', 'Drizzle / TypeORM', 'Baileys API', 'Supabase & MongoDB'],
  },
  {
    icon: Palette,
    title: 'Design, Cloud & Media',
    desc: 'Product design, free-tier cloud architectures, and multi-channel anime storytelling.',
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
  const quickSocials = uniqueSocialLinks.filter((s) =>
    ['GitHub Developer Profile', 'Twitter / X Profile', 'Personal Instagram', 'Anime Nation India (Insta)'].includes(
      s.name,
    ),
  );

  return (
    <div className="min-h-screen relative overflow-x-clip">
      <Navbar />

      <main className="relative z-10">
        {/* ==================== 1. HERO ==================== */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-32 sm:pt-40 pb-16 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/8 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 availability-ring" />
                {portfolioStats.availability}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-black tracking-[-0.03em] leading-[1.04] text-white">
                Hi, I&rsquo;m{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300">
                  {personalInfo.name}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                UI/UX Architect, Full-Stack &amp; API Builder, and Anime Content Creator from India.
                Building fast, self-hosted products like <strong className="text-white">CodeWA</strong>{' '}
                and modern web experiences with Next.js, NestJS &amp; Edge Cloud.
              </p>

              {/* Clear Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <Link href="#projects" className="lg-btn-primary">
                  Explore Projects <ArrowRight size={16} />
                </Link>

                <a
                  href={personalInfo.resumeUrl}
                  download="Shouvik_Das_Resume.pdf"
                  className="lg-btn-glass"
                >
                  <Download size={15} className="text-cyan-300" /> Resume PDF
                </a>

                <Link href="/contact" className="lg-btn-glass">
                  <Mail size={15} className="text-emerald-300" /> Contact
                </Link>
              </div>

              {/* Quick Social Links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
                {quickSocials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="lg-chip"
                  >
                    {s.name.replace(' Developer Profile', '').replace(' Profile', '')}
                    <ArrowUpRight size={12} className="text-cyan-300" />
                  </a>
                ))}
                <Link
                  href="/socials"
                  className="inline-flex items-center min-h-[44px] md:min-h-[36px] text-xs text-cyan-300 hover:underline font-semibold px-3 py-2 transition-colors"
                >
                  All socials →
                </Link>
              </div>
            </div>

            {/* Right Liquid Glass Portrait & Verified Stats */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4">
              <GlassCard className="w-full max-w-[368px] !p-3 !rounded-[2rem]">
                <div className="relative aspect-[4/4.2] rounded-[1.5rem] overflow-hidden bg-slate-900">
                  <SafeImage
                    src={personalInfo.avatarUrl}
                    fallbackSrc="/assets/shouvik.jpg"
                    alt={`${personalInfo.name} portrait`}
                    priority
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040b18]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[#07111f]/65 backdrop-blur-md border border-white/20">
                    <div>
                      <p className="text-xs font-bold text-white leading-tight">{personalInfo.name}</p>
                      <p className="text-[11px] text-cyan-200 leading-tight">
                        {personalInfo.aboutDetails.location}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-[10px] font-mono font-bold text-emerald-300">
                      OPEN
                    </span>
                  </div>
                </div>
              </GlassCard>

              {/* Verified 3-Stat Glass Strip (Single Source of Truth) */}
              <div className="grid grid-cols-3 gap-2.5 w-full max-w-[368px]">
                {[
                  { val: `${portfolioStats.projectCount}`, label: 'Projects' },
                  { val: portfolioStats.instagramAnimeNationFollowers, label: 'IG Followers' },
                  {
                    val: portfolioStats.youtubeSubscribersFormatted,
                    label: `YT Subs (${portfolioStats.youtubeChannelCount} ch)`,
                  },
                ].map((st) => (
                  <GlassCard key={st.label} className="!rounded-2xl !p-3 text-center">
                    <p className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                      {st.val}
                    </p>
                    <p className="text-[10px] font-medium text-slate-300 mt-0.5 leading-tight">
                      {st.label}
                    </p>
                  </GlassCard>
                ))}
              </div>
              <p className="text-[11px] text-slate-300 text-center max-w-[368px] leading-snug">
                {portfolioStats.instagramAnimeNationFollowers} Instagram followers (Anime Nation India) ·{' '}
                {portfolioStats.youtubeSubscribersFormatted} YouTube subscribers ({portfolioStats.youtubeChannelCount} channels)
              </p>
            </div>
          </div>
        </section>

        {/* ==================== 2. FEATURED PROJECT + EVEN BENTO GRID ==================== */}
        <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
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
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:underline transition-colors"
            >
              View all {portfolioStats.projectCount} projects <ArrowRight size={15} />
            </Link>
          </div>

          {/* Flagship Hero Card (CodeWA v1.0.1) */}
          {flagship && (
            <GlassCard className="!p-5 sm:!p-7 mb-6 group">
              <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-7 relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/15">
                  <SafeImage
                    src={flagship.imageUrl}
                    fallbackSrc="/assets/codewa.png"
                    alt={flagship.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-[11px] font-mono font-bold text-cyan-200">
                      ★ FLAGSHIP BUILD
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-mono text-emerald-300">
                      MIT Open Source
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {flagship.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{flagship.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {flagship.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-white/8 border border-white/12 text-[11px] font-mono text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      href={`/projects/${toSlug(flagship.title)}`}
                      className="lg-btn-primary text-xs"
                    >
                      Case Study <ArrowRight size={14} />
                    </Link>
                    <a
                      href={flagship.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="lg-btn-glass text-xs"
                    >
                      Live Site <ExternalLink size={13} />
                    </a>
                    {'githubUrl' in flagship && flagship.githubUrl && (
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="lg-btn-glass text-xs"
                      >
                        GitHub <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>
          )}

          {/* Even 3x2 Bento Grid (6 Remaining Real Projects) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {featuredGrid.map((proj) => (
              <Link
                key={proj.title}
                href={`/projects/${toSlug(proj.title)}`}
                className="block h-full group focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-[1.375rem]"
              >
                <GlassCard className="!p-4 h-full flex flex-col gap-3 group-hover:-translate-y-1 transition-transform duration-300">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-white/12">
                    <SafeImage
                      src={proj.imageUrl}
                      fallbackSrc="/assets/7media.jpg"
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2 pt-0.5">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      {proj.title}
                    </h3>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-300 group-hover:text-emerald-300 shrink-0 mt-1 transition-colors"
                    />
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {proj.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-full bg-white/8 border border-white/12 text-[10px] font-mono text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>

        {/* ==================== 3. SKILLS & STACK ==================== */}
        <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-emerald-300 mb-2">
              <Zap size={13} /> Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Skills &amp; Tech Stack
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {skillPillars.map(({ icon: Icon, title, desc, items }) => (
              <GlassCard key={title} className="!p-6 h-full flex flex-col gap-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-400/35 flex items-center justify-center text-cyan-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1.5">{title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full bg-white/8 border border-white/12 text-[11px] font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Rolling Translucent Tech Stack Marquee (zero backdrop-filter for performance) */}
          <div className="mt-10 space-y-3.5">
            <div className="tech-marquee-wrap py-1">
              <div className="tech-marquee-track">
                {[...rollingRow1, ...rollingRow1].map((tech, i) => (
                  <div key={`r1-${tech.name}-${i}`} className="tech-glass-pill">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      width={20}
                      height={20}
                      loading="lazy"
                      decoding="async"
                      className="w-5 h-5 object-contain shrink-0"
                    />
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
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      width={20}
                      height={20}
                      loading="lazy"
                      decoding="async"
                      className="w-5 h-5 object-contain shrink-0"
                    />
                    <span className="text-xs font-semibold text-white">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 4. CREATOR NETWORK (5 YT CHANNELS) ==================== */}
        <section id="channels" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-cyan-300 mb-2">
                <Tv size={13} /> Content Network · {portfolioStats.youtubeSubscribersFormatted} YT Subs
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                YouTube Channels ({portfolioStats.youtubeChannelCount})
              </h2>
            </div>
            <Link
              href="/socials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:underline transition-colors"
            >
              View full directory <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {dynamicYoutube.map((ch) => (
              <a
                key={ch.name}
                href={ch.url}
                target="_blank"
                rel="noreferrer"
                className="block h-full group focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-[1.375rem]"
              >
                <GlassCard className="!p-4 h-full flex flex-col gap-3 group-hover:-translate-y-1 transition-transform duration-300">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-white/12">
                    <SafeImage
                      src={ch.recentVideo?.thumbnail || ch.avatar}
                      fallbackSrc={ch.avatar}
                      alt={ch.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <Play size={16} fill="currentColor" />
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-2 mt-auto">
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white truncate group-hover:text-cyan-300 transition-colors">
                        {ch.name}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{ch.focus}</p>
                    </div>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[10px] font-mono font-bold text-emerald-300">
                      {ch.subscribers}
                    </span>
                  </div>
                </GlassCard>
              </a>
            ))}
          </div>
        </section>

        {/* ==================== 5. LATEST ARTICLES ==================== */}
        {latestArticles.length > 0 && (
          <section id="articles" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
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
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:underline transition-colors"
              >
                All articles <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-5 items-stretch">
              {latestArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/articles/${art.slug}`}
                  className="block h-full group focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-[1.375rem]"
                >
                  <GlassCard className="!p-5 h-full flex flex-col gap-3 group-hover:-translate-y-1 transition-transform duration-300">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300">
                      {art.category || 'Tech'}
                    </span>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2 mt-auto leading-relaxed">
                      {art.description}
                    </p>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ==================== 6. CONTACT ==================== */}
        <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <GlassCard className="!p-6 sm:!p-10">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-cyan-300">
                  <Mail size={13} /> Get in Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Let&rsquo;s build something clean.
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Need a custom Next.js app, WhatsApp API automation with CodeWA, or a UI/UX redesign?
                  Send a message directly or email{' '}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-cyan-300 hover:underline underline-offset-4"
                  >
                    {personalInfo.email}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={personalInfo.resumeUrl}
                    download="Shouvik_Das_Resume.pdf"
                    className="lg-btn-glass text-xs"
                  >
                    <Download size={14} className="text-cyan-300" /> Download Resume
                  </a>
                  <Link href="/resume" className="lg-btn-glass text-xs">
                    View Full CV →
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </GlassCard>
        </section>
      </main>

      <Footer />
    </div>
  );
}
