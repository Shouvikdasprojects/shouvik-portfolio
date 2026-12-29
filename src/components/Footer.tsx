'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  Calendar,
  Check,
  ChevronDown,
  Code2,
  Command,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { personalInfo, portfolioStats } from '@/lib/realData';
export default function Footer() {
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <footer className="relative z-20 pt-10 pb-12 px-4 sm:px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* 1. Liquid Glass Action Dock */}
        <div className="glass-panel p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 availability-ring" />
              {portfolioStats.availability}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Have a vision?{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                Let&rsquo;s build together.
              </span>
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
              Full-stack Next.js &amp; NestJS builds, backend API automation, and clean Liquid Glass UI/UX design.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <button type="button" onClick={openBooking} className="lg-btn-primary text-xs">
              <Calendar size={14} /> Schedule 1-on-1 Call
            </button>

            <button
              type="button"
              onClick={copyEmail}
              className="lg-btn-glass text-xs"
              title="Copy email to clipboard"
            >
              {copied ? (
                <Check size={14} className="text-emerald-400" />
              ) : (
                <Copy size={14} className="text-cyan-300" />
              )}
              <span>{copied ? 'Copied!' : 'Copy Email'}</span>
            </button>

            <button
              type="button"
              onClick={openCommandPalette}
              className="lg-btn-glass text-xs font-mono"
              title="Command Center (Cmd+K)"
            >
              <Command size={14} className="text-cyan-300" />
              <span>⌘K</span>
            </button>
          </div>
        </div>

        {/* 2. 4-Column Liquid Glass Sitemap */}
        <div className="glass-panel p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand & Quick Links */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div>
              <span className="text-xl font-black tracking-tight text-white block">
                Shouvik{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                  Das
                </span>
              </span>
              <span className="text-xs font-medium text-cyan-300 mt-0.5 block">
                UI/UX Architect &amp; Full-Stack Builder
              </span>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
              Building scalable APIs, fast Next.js web apps, and digital content with{' '}
              {portfolioStats.instagramAnimeNationFollowers} Instagram followers (Anime Nation India) and{' '}
              {portfolioStats.youtubeSubscribersFormatted} YouTube subscribers ({portfolioStats.youtubeChannelCount}{' '}
              channels).
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { name: 'GitHub', href: personalInfo.github },
                { name: 'YouTube', href: personalInfo.youtube },
                { name: 'Instagram', href: 'https://www.instagram.com/shouvik_das_official' },
                { name: 'X', href: 'https://x.com/shouvikdas155' },
                { name: 'HeyLink', href: personalInfo.heylink },
                { name: 'Email', href: `mailto:${personalInfo.email}` },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={s.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  className="lg-chip"
                >
                  {s.name === 'Email' && <Mail size={12} className="text-cyan-300" />}
                  {s.name === 'HeyLink' && <Globe size={12} className="text-emerald-300" />}
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Case Studies */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <span className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Code2 size={14} className="text-cyan-300" /> Case Studies
            </span>
            <ul className="flex flex-col gap-2 text-xs text-slate-300">
              <li>
                <Link href="/projects/codewa-v101" className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
                  <span className="text-cyan-300">›</span> CodeWA v1.0.1 (API Gateway)
                </Link>
              </li>
              <li>
                <Link href="/projects/7media" className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
                  <span className="text-cyan-300">›</span> 7MEDIA (Next.js 15)
                </Link>
              </li>
              <li>
                <Link href="/projects/otaku-insider" className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
                  <span className="text-cyan-300">›</span> Otaku Insider
                </Link>
              </li>
              <li>
                <Link href="/projects/anispectra" className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
                  <span className="text-cyan-300">›</span> AniSpectra
                </Link>
              </li>
              <li>
                <Link href="/projects/ani-media-online" className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
                  <span className="text-cyan-300">›</span> ANI Media Online
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-cyan-300 hover:underline inline-flex items-center gap-1 pt-1 font-semibold">
                  View all {portfolioStats.projectCount} projects <ExternalLink size={11} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <span className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Zap size={14} className="text-emerald-300" /> Platform
            </span>
            <ul className="flex flex-col gap-2 text-xs text-slate-300">
              <li><Link href="/" className="hover:text-cyan-300 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-cyan-300 transition-colors">About</Link></li>
              <li><Link href="/resume" className="hover:text-cyan-300 transition-colors">Resume</Link></li>
              <li><Link href="/socials" className="hover:text-cyan-300 transition-colors">Socials</Link></li>
              <li><Link href="/articles" className="hover:text-cyan-300 transition-colors">Articles</Link></li>
              <li><Link href="/contact" className="hover:text-cyan-300 transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">Privacy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-white transition-colors">Terms</Link></li>
            </ul>
          </div>

          {/* Column 4: Quick FAQ */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <span className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-300" /> Quick FAQ
            </span>

            <div className="space-y-2.5">
              <details className="group border-b border-white/10 pb-2.5">
                <summary className="text-xs font-semibold text-white hover:text-cyan-300 flex justify-between items-center list-none cursor-pointer py-0.5">
                  <span>What is your tech stack?</span>
                  <ChevronDown size={14} className="text-cyan-300 group-open:rotate-180 transition-transform duration-200" />
                </summary>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                  Next.js 16, React 19, TypeScript, NestJS 11, Tailwind CSS v4, PostgreSQL, Supabase, and Cloudflare Workers.
                </p>
              </details>

              <details className="group border-b border-white/10 pb-2.5">
                <summary className="text-xs font-semibold text-white hover:text-cyan-300 flex justify-between items-center list-none cursor-pointer py-0.5">
                  <span>Average response time?</span>
                  <ChevronDown size={14} className="text-cyan-300 group-open:rotate-180 transition-transform duration-200" />
                </summary>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                  Typically within 12 hours via email or the 1-on-1 call scheduler.
                </p>
              </details>
            </div>
          </div>
        </div>

        {/* 3. Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-2 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} Shouvik Das. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/resume" className="hover:text-cyan-300 transition-colors">
              Resume
            </Link>
            <Link href="/sitemap.xml" className="hover:text-cyan-300 transition-colors">
              Sitemap
            </Link>
            <a
              href={personalInfo.heylink}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
            >
              <Globe size={12} /> heylink.me
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="lg-btn-glass !min-h-[38px] !px-3.5 !py-1.5 text-xs"
              aria-label="Back to top"
            >
              <ArrowUp size={13} className="text-cyan-300" /> Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
