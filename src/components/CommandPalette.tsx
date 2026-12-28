'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  Compass,
  Layers,
  Tv,
  Sparkles,
  FileText,
  Download,
  Mail,
  Copy,
  Check,
  Calendar,
  Bot,
  Sun,
  Moon,
  ChevronRight,
  ExternalLink,
  Command,
} from 'lucide-react';
import { projectsList, socialLinks, youtubeChannels, personalInfo } from '@/lib/realData';

interface CommandItem {
  id: string;
  title: string;
  subtitle?: string;
  category: 'Quick Actions' | 'Navigation' | 'Projects' | 'Socials & YouTube';
  icon: React.ReactNode;
  action: () => void;
  badge?: string;
}

function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const CATEGORIES: CommandItem['category'][] = [
  'Quick Actions',
  'Navigation',
  'Projects',
  'Socials & YouTube',
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | CommandItem['category']>('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    const onCustomOpen = () => setIsOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    document.body.style.overflow = '';
    setQuery('');
    setActiveCategory('All');
    setSelectedIndex(0);
  }, [isOpen]);

  const closeAndRun = (fn: () => void) => {
    setIsOpen(false);
    fn();
  };

  const allItems: CommandItem[] = useMemo(() => {
    const actions: CommandItem[] = [
      {
        id: 'act-ai',
        title: 'Ask AI Portfolio Assistant',
        subtitle: 'Instant answers about projects, skills & hiring',
        category: 'Quick Actions',
        icon: <Bot size={16} className="text-cyan-300" />,
        badge: 'AI',
        action: () => closeAndRun(() => window.dispatchEvent(new CustomEvent('open-ai-chat'))),
      },
      {
        id: 'act-book',
        title: 'Book a Discovery Call',
        subtitle: 'Schedule a 1-on-1 meeting with Shouvik',
        category: 'Quick Actions',
        icon: <Calendar size={16} className="text-emerald-300" />,
        action: () => closeAndRun(() => window.dispatchEvent(new CustomEvent('open-booking-modal'))),
      },
      {
        id: 'act-email',
        title: 'Copy Contact Email',
        subtitle: personalInfo.email,
        category: 'Quick Actions',
        icon: <Copy size={16} className="text-cyan-300" />,
        action: () => {
          navigator.clipboard?.writeText(personalInfo.email).catch(() => {});
          showToast(`Copied ${personalInfo.email}`);
        },
      },
      {
        id: 'act-mode',
        title: 'Toggle Dark / Light Glass Mode',
        subtitle: 'Switch between dark & frosted light glass',
        category: 'Quick Actions',
        icon: <Sun size={16} className="text-amber-300" />,
        action: () => {
          const cur = document.documentElement.getAttribute('data-mode') === 'light' ? 'light' : 'dark';
          const next = cur === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-mode', next);
          try { localStorage.setItem('shouvik_color_mode', next); } catch {}
          showToast(`Switched to ${next === 'light' ? 'Light' : 'Dark'} Glass`);
        },
      },
      {
        id: 'act-resume',
        title: 'Download Resume PDF',
        subtitle: 'Shouvik_Das_Resume.pdf',
        category: 'Quick Actions',
        icon: <Download size={16} className="text-emerald-300" />,
        action: () =>
          closeAndRun(() => {
            const a = document.createElement('a');
            a.href = personalInfo.resumeUrl;
            a.download = 'Shouvik_Das_Resume.pdf';
            a.click();
          }),
      },
    ];

    const nav: CommandItem[] = [
      { id: 'nav-home', title: 'Home', subtitle: 'Overview & flagship work', category: 'Navigation', icon: <Compass size={16} className="text-cyan-300" />, action: () => closeAndRun(() => router.push('/')) },
      { id: 'nav-projects', title: 'Projects', subtitle: `${projectsList.length} shipped apps & case studies`, category: 'Navigation', icon: <Layers size={16} className="text-cyan-300" />, action: () => closeAndRun(() => router.push('/projects')) },
      { id: 'nav-about', title: 'About', subtitle: 'Bio, experience & capabilities', category: 'Navigation', icon: <Sparkles size={16} className="text-emerald-300" />, action: () => closeAndRun(() => router.push('/about')) },
      { id: 'nav-articles', title: 'Articles & News', subtitle: 'Tech writing & latest updates', category: 'Navigation', icon: <FileText size={16} className="text-cyan-300" />, action: () => closeAndRun(() => router.push('/articles')) },
      { id: 'nav-socials', title: 'Socials Directory', subtitle: 'All channels & creator links', category: 'Navigation', icon: <Tv size={16} className="text-emerald-300" />, action: () => closeAndRun(() => router.push('/socials')) },
      { id: 'nav-resume', title: 'Executive Resume', subtitle: 'Interactive CV & print view', category: 'Navigation', icon: <FileText size={16} className="text-cyan-300" />, action: () => closeAndRun(() => router.push('/resume')) },
      { id: 'nav-contact', title: 'Contact', subtitle: 'Send a direct message', category: 'Navigation', icon: <Mail size={16} className="text-emerald-300" />, action: () => closeAndRun(() => router.push('/contact')) },
    ];

    const projects: CommandItem[] = projectsList.map((p, i) => ({
      id: `proj-${i}`,
      title: p.title,
      subtitle: p.techStack.slice(0, 4).join(' · '),
      category: 'Projects',
      badge: i === 0 ? 'FLAGSHIP' : 'CASE STUDY',
      icon: <Layers size={16} className="text-cyan-300" />,
      action: () => closeAndRun(() => router.push(`/projects/${toSlug(p.title)}`)),
    }));

    const socials: CommandItem[] = [
      ...youtubeChannels.map((ch, i) => ({
        id: `yt-${i}`,
        title: ch.name,
        subtitle: ch.focus,
        category: 'Socials & YouTube' as const,
        badge: 'YT',
        icon: <Tv size={16} className="text-emerald-300" />,
        action: () => closeAndRun(() => window.open(ch.url, '_blank', 'noreferrer')),
      })),
      ...socialLinks.slice(0, 8).map((s, i) => ({
        id: `soc-${i}`,
        title: s.name,
        subtitle: s.username || s.url,
        category: 'Socials & YouTube' as const,
        icon: <ExternalLink size={15} className="text-cyan-300" />,
        action: () => closeAndRun(() => window.open(s.url, '_blank', 'noreferrer')),
      })),
    ];

    return [...actions, ...nav, ...projects, ...socials];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.subtitle || '').toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [allItems, query, activeCategory]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeCategory]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[selectedIndex]?.action();
    }
  };

  return (
    <>
      {/* In-app Liquid Glass Toast (replaces native alert) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-2.5 rounded-full bg-[#07111f]/92 backdrop-blur-2xl border border-emerald-400/40 text-xs font-semibold text-white flex items-center gap-2 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          >
            <Check size={14} className="text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[100] flex items-start justify-center p-3 sm:p-6 pt-[8vh] sm:pt-[12vh] bg-black/65 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command Center"
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[84dvh] flex flex-col rounded-3xl overflow-hidden bg-[#07111f]/92 backdrop-blur-2xl border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.18)]"
            >
              {/* Search Header */}
              <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10">
                <Search size={18} className="text-cyan-300 shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleListKeyDown}
                  placeholder="Search projects, pages, actions, channels…"
                  className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Command Center"
                  className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/16 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white shrink-0 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Touch-friendly Category Chips */}
              <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2.5 border-b border-white/10 overflow-x-auto no-scrollbar">
                {(['All', ...CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer touch-manipulation ${
                      activeCategory === cat
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] font-bold shadow-[0_0_14px_rgba(6,182,212,0.3)]'
                        : 'bg-white/6 hover:bg-white/12 border border-white/10 text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Scrollable Results (Touch-Friendly 48px+ rows) */}
              <div ref={listRef} className="flex-1 overflow-y-auto p-2.5 sm:p-3 space-y-1 overscroll-contain">
                {filtered.length === 0 ? (
                  <div className="py-12 text-center text-sm text-slate-400">
                    No matches for &ldquo;{query}&rdquo;. Try searching <strong>CodeWA</strong>, <strong>Resume</strong>, or <strong>Email</strong>.
                  </div>
                ) : (
                  filtered.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.action}
                        className={`w-full min-h-[50px] flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-all cursor-pointer touch-manipulation ${
                          isSelected
                            ? 'bg-gradient-to-r from-cyan-500/18 to-emerald-500/16 border border-cyan-400/30'
                            : 'border border-transparent hover:bg-white/6 active:bg-white/12'
                        }`}
                      >
                        <span className="w-9 h-9 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                          {item.icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-white truncate">{item.title}</span>
                            {item.badge && (
                              <span className="shrink-0 px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[10px] font-mono font-bold text-cyan-200">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          {item.subtitle && (
                            <p className="text-xs text-slate-400 truncate mt-0.5">{item.subtitle}</p>
                          )}
                        </div>
                        <ChevronRight size={15} className="text-slate-400 shrink-0" />
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer Hints */}
              <div className="hidden sm:flex items-center justify-between px-5 py-2.5 border-t border-white/10 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Command size={12} className="text-cyan-300" /> Command Center · {filtered.length} items
                </span>
                <span className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Select</span>
                  <span>Esc Close</span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
