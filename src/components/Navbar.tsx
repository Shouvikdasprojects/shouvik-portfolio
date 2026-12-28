'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ArrowUpRight, Sun, Moon } from 'lucide-react';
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
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    const cur = document.documentElement.getAttribute('data-mode');
    if (cur === 'light' || cur === 'dark') setMode(cur);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.setAttribute('data-mode', next);
    try { localStorage.setItem('shouvik_color_mode', next); } catch {}
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
        <div className={`max-w-6xl mx-auto px-4 sm:px-6 transition-all duration-300 ${scrolled ? 'pt-3' : 'pt-5'}`}>
          <nav
            className={`flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-full transition-all duration-300 ${
              scrolled
                ? 'bg-[#07111f]/80 backdrop-blur-2xl border border-white/14 shadow-[0_14px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)]'
                : 'bg-[#07111f]/55 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
            }`}
          >
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 text-[#04111c] font-black text-xs flex items-center justify-center shadow-[0_0_18px_rgba(6,182,212,0.45)] group-hover:scale-105 transition-transform">
                SD
              </span>
              <span className="font-bold tracking-tight text-white text-sm hidden sm:inline">
                Shouvik <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">Das</span>
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="liquidNavPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/10 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMode}
                aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 flex items-center justify-center text-cyan-300 transition-all cursor-pointer"
                title={mode === 'dark' ? 'Light Glass Mode' : 'Dark Glass Mode'}
              >
                {mode === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </button>
              <div className="hidden sm:block">
                <ThemeAccentSwitcher />
              </div>
              <button
                type="button"
                onClick={openCommandPalette}
                aria-label="Search (Cmd+K)"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/6 hover:bg-white/12 border border-white/10 text-slate-300 hover:text-white text-xs transition-all cursor-pointer"
              >
                <Search size={13} className="text-cyan-300" />
                <span className="hidden md:inline font-mono text-[10px] text-slate-400">⌘K</span>
              </button>
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] font-bold text-xs shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_28px_rgba(6,182,212,0.55)] hover:-translate-y-0.5 transition-all"
              >
                Hire Me <ArrowUpRight size={13} />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden w-9 h-9 rounded-full bg-white/6 hover:bg-white/12 border border-white/10 flex items-center justify-center text-white cursor-pointer"
              >
                {isOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Liquid Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-50 lg:hidden rounded-3xl bg-[#07111f]/92 backdrop-blur-2xl border border-white/15 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="grid gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 text-cyan-200 border border-cyan-400/25'
                        : 'text-slate-300 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="flex items-center justify-between px-4 py-2 mt-1 border-t border-white/10">
                <span className="text-xs text-slate-400 font-medium">Accent Theme</span>
                <ThemeAccentSwitcher />
              </div>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-1 px-4 py-2.5 rounded-2xl text-center text-sm font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c]"
              >
                Hire Me →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
