'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ArrowUpRight, Sun, Moon, Droplets } from 'lucide-react';
import ThemeAccentSwitcher from '@/components/ThemeAccentSwitcher';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Articles', href: '/articles' },
  { name: 'Socials', href: '/socials' },
  { name: 'Resume', href: '/resume' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mode, setMode] = useState<'dark' | 'light'>('dark');
  const [bubblesOn, setBubblesOn] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    const cur = document.documentElement.getAttribute('data-mode');
    if (cur === 'light' || cur === 'dark') setMode(cur);
    const curBubbles = document.documentElement.getAttribute('data-bubbles');
    if (curBubbles === 'off') setBubblesOn(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.setAttribute('data-mode', next);
    try {
      localStorage.setItem('shouvik_color_mode', next);
    } catch {}
  };

  const toggleBubbles = () => {
    const next = !bubblesOn;
    setBubblesOn(next);
    document.documentElement.setAttribute('data-bubbles', next ? 'on' : 'off');
    try {
      localStorage.setItem('shouvik_bubbles', next ? 'on' : 'off');
    } catch {}
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <>
      {/* Hidden SVG displacement filter scoped strictly to the Navbar pill (Chromium progressive enhancement) */}
      <svg className="fixed w-0 h-0 pointer-events-none" aria-hidden="true" focusable="false">
        <defs>
          <filter id="liquid-navbar-refract" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.045"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2.2" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <header
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div
          className={`max-w-6xl mx-auto px-3 sm:px-6 transition-all duration-300 ${
            scrolled ? 'pt-2.5' : 'pt-4 sm:pt-5'
          }`}
        >
          <nav
            aria-label="Primary"
            className={`navbar-glass flex items-center justify-between gap-2 px-3 sm:px-4 xl:px-5 py-2 rounded-full transition-all duration-300 ${
              scrolled ? 'navbar-glass-scrolled' : ''
            }`}
          >
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-2.5 min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 justify-center sm:justify-start shrink-0 group rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/favicon.png?v=2"
                alt="Shouvik Das logo"
                width={32}
                height={32}
                className="w-8 h-8 rounded-lg object-cover border border-white/20 shadow-sm group-hover:scale-105 transition-transform"
              />
              <span className="font-bold tracking-tight text-white text-sm hidden sm:inline whitespace-nowrap">
                Shouvik{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                  Das
                </span>
              </span>
            </Link>

            {/* Desktop Links (tuned spacing for 1024–1100px) */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative px-2.5 xl:px-3.5 py-2 rounded-full text-[11px] xl:text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="liquidNavPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/12 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleMode}
                aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-white/8 hover:bg-white/16 border border-white/15 flex items-center justify-center text-cyan-300 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400"
                title={mode === 'dark' ? 'Light Glass Mode' : 'Dark Glass Mode'}
              >
                {mode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <button
                type="button"
                onClick={toggleBubbles}
                aria-pressed={bubblesOn}
                aria-label={bubblesOn ? 'Hide background bubbles' : 'Show background bubbles'}
                title={bubblesOn ? 'Bubbles: ON (click to hide)' : 'Bubbles: OFF (click to show)'}
                className={`w-11 h-11 lg:w-9 lg:h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  bubblesOn
                    ? 'bg-white/12 hover:bg-white/18 border-cyan-400/45 text-cyan-300'
                    : 'bg-white/5 hover:bg-white/12 border-white/15 text-slate-400 opacity-70'
                }`}
              >
                <Droplets size={15} />
              </button>

              <div className="hidden sm:block">
                <ThemeAccentSwitcher />
              </div>

              <button
                type="button"
                onClick={openCommandPalette}
                aria-label="Search (Command+K)"
                className="flex items-center justify-center gap-1.5 min-w-[44px] h-11 lg:min-w-[36px] lg:h-9 px-2.5 rounded-full bg-white/8 hover:bg-white/16 border border-white/15 text-slate-200 hover:text-white text-xs transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <Search size={14} className="text-cyan-300" />
                <span className="hidden xl:inline font-mono text-[10px] text-slate-300">⌘K</span>
              </button>

              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-1 h-9 px-3.5 xl:px-4 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] font-bold text-xs whitespace-nowrap shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_28px_rgba(6,182,212,0.55)] hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                Hire Me <ArrowUpRight size={13} />
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-nav-drawer"
                className="lg:hidden w-11 h-11 rounded-full bg-white/8 hover:bg-white/16 border border-white/15 flex items-center justify-center text-white cursor-pointer transition-all"
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Liquid Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 lg:hidden bg-black/40 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-3 sm:inset-x-6 z-50 lg:hidden rounded-3xl glass-panel p-4 max-h-[calc(100dvh-6rem)] overflow-y-auto"
              style={{
                position: 'fixed',
                top: 'calc(env(safe-area-inset-top) + 4.75rem)',
              }}
            >
              <div className="grid gap-1">
                {navLinks.map((link) => {
                  const isActive =
                    pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 text-white border border-cyan-400/35'
                          : 'text-slate-200 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                <div className="flex items-center justify-between min-h-[48px] px-4 py-2 mt-2 border-t border-white/10">
                  <span className="text-xs text-slate-300 font-medium">Accent Theme</span>
                  <ThemeAccentSwitcher direction="up" />
                </div>

                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="lg-btn-primary mt-2 w-full justify-center"
                >
                  Hire Me <ArrowUpRight size={15} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
