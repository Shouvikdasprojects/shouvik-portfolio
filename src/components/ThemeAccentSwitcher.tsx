'use client';

import { useState, useEffect, useRef } from 'react';
import { Palette, Check } from 'lucide-react';

export type AccentTheme =
  | 'cyber-cyan'
  | 'matrix-emerald'
  | 'ice-arctic'
  | 'hyper-violet'
  | 'neon-pink'
  | 'sunset-gold'
  | 'crimson-red'
  | 'toxic-lime'
  | 'obsidian-black'
  | 'midnight-slate'
  | 'silver-frost'
  | 'cobalt-night';

const THEMES: { id: AccentTheme; name: string; color: string; color2: string; desc: string }[] = [
  { id: 'obsidian-black', name: 'Obsidian Black', color: '#09090b', color2: '#52525b', desc: 'Pure monochrome dark (Default)' },
  { id: 'cyber-cyan', name: 'Liquid Emerald', color: '#06b6d4', color2: '#10b981', desc: 'Cyan → Emerald glass' },
  { id: 'midnight-slate', name: 'Midnight Slate', color: '#1e293b', color2: '#64748b', desc: 'Deep graphite steel' },
  { id: 'silver-frost', name: 'Silver Frost', color: '#cbd5e1', color2: '#64748b', desc: 'Minimal platinum glass' },
  { id: 'cobalt-night', name: 'Cobalt Night', color: '#2563eb', color2: '#06b6d4', desc: 'Deep royal blue' },
  { id: 'matrix-emerald', name: 'Mint Glass', color: '#00e676', color2: '#10b981', desc: 'Fresh emerald mist' },
  { id: 'ice-arctic', name: 'Arctic Ice', color: '#38bdf8', color2: '#818cf8', desc: 'Frosted sky blue' },
  { id: 'hyper-violet', name: 'Violet Mist', color: '#a855f7', color2: '#ec4899', desc: 'Soft violet glow' },
  { id: 'neon-pink', name: 'Sakura Rose', color: '#ff007f', color2: '#8b5cf6', desc: 'Rose quartz accent' },
  { id: 'sunset-gold', name: 'Solar Amber', color: '#f59e0b', color2: '#f97316', desc: 'Warm amber glass' },
  { id: 'crimson-red', name: 'Crimson Glow', color: '#ff003c', color2: '#e11d48', desc: 'Ruby red accent' },
  { id: 'toxic-lime', name: 'Lime Pulse', color: '#ccff00', color2: '#84cc16', desc: 'Fresh citrus tint' },
];

export default function ThemeAccentSwitcher({ direction = 'down' }: { direction?: 'down' | 'up' }) {
  const [currentTheme, setCurrentTheme] = useState<AccentTheme>('obsidian-black');
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('shouvik_cyber_theme') as AccentTheme | null;
      if (saved && THEMES.some((t) => t.id === saved)) {
        setCurrentTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
      } else {
        document.documentElement.setAttribute('data-theme', 'obsidian-black');
      }
    } catch {}
  }, []);

  const changeTheme = (theme: AccentTheme) => {
    setCurrentTheme(theme);
    try { localStorage.setItem('shouvik_cyber_theme', theme); } catch {}
    document.documentElement.setAttribute('data-theme', theme);
    window.dispatchEvent(new CustomEvent('theme-changed', { detail: theme }));
    setIsOpen(false);
  };

  const active = THEMES.find((t) => t.id === currentTheme) || THEMES[0];

  return (
    <div ref={wrapRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Switch accent theme"
        aria-expanded={isOpen}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/15 hover:border-primary/50 text-xs font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
        title={`Accent: ${active.name}`}
      >
        <span
          className="w-3 h-3 rounded-full shadow-sm"
          style={{ background: `linear-gradient(135deg, ${active.color}, ${active.color2})` }}
        />
        <Palette size={13} className="text-slate-400" />
      </button>

      {isOpen && (
          <div
            className={`absolute right-0 w-64 rounded-2xl bg-[#07111f]/95 backdrop-blur-2xl border border-white/15 p-2 shadow-[0_18px_48px_rgba(0,0,0,0.55)] z-[70] ${
              direction === 'up' ? 'bottom-full mb-2.5' : 'top-full mt-2.5'
            }`}
          >
            <div className="px-3 py-1.5 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 mb-1.5">
              Liquid Glass Accents ({THEMES.length})
            </div>

            <div className="grid grid-cols-1 gap-0.5 max-h-60 overflow-y-auto overscroll-contain">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => changeTheme(theme.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all cursor-pointer ${
                    currentTheme === theme.id
                      ? 'bg-white/12 text-white font-semibold'
                      : 'text-slate-300 hover:bg-white/6 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-4 h-4 rounded-full shadow-sm shrink-0 border border-white/25"
                      style={{ background: `linear-gradient(135deg, ${theme.color}, ${theme.color2})` }}
                    />
                    <div className="text-left">
                      <div className="leading-tight">{theme.name}</div>
                      <div className="text-[10px] text-slate-400">{theme.desc}</div>
                    </div>
                  </div>
                  {currentTheme === theme.id && <Check size={14} className="text-emerald-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
      )}
    </div>
  );
}
