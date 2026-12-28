'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, Home, Layers, Bot, Compass, AlertTriangle } from 'lucide-react';
import { sfx } from '@/lib/soundEffects';

export default function NotFound() {
  const [searchQuery, setSearchQuery] = useState('');
  const [countdown, setCountdown] = useState(20);
  const [isPaused, setIsPaused] = useState(false);
  const router = useRouter();

  // Automatic gentle countdown to return home (can be paused)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, router]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    sfx.playClick();
    router.push(`/articles?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const openAIChat = () => {
    sfx.playWarp();
    window.dispatchEvent(new CustomEvent('open-ai-chat'));
  };

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen pt-28 pb-20 flex flex-col items-center justify-center overflow-hidden bg-transparent px-4 sm:px-6">
        <div className="relative z-10 text-center flex flex-col items-center gap-6 max-w-2xl">
          
          {/* Big 404 Headline */}
          <div className="relative">
            <span className="text-[8rem] sm:text-[12rem] md:text-[14rem] font-black leading-none select-none tracking-tighter gradient-text-primary block">
              404
            </span>
          </div>

          {/* Alert Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest">
            <AlertTriangle size={13} />
            <span>Page Not Found</span>
          </div>

          {/* Heading & Context */}
          <div className="flex flex-col gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Lost in <span className="gradient-text-glow">Deep Space</span>?
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
              The galaxy or route you requested does not exist or has been relocated. Search our real-time index or return to the mothership.
            </p>
          </div>

          {/* Interactive Search Bar on 404 */}
          <form
            onSubmit={handleSearch}
            className="w-full max-w-md relative flex items-center"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, projects, topics..."
              className="w-full bg-[#0c0820]/90 border border-white/10 focus:border-primary px-4 py-3 pl-11 rounded-2xl text-xs sm:text-sm text-white placeholder:text-gray-500 focus:outline-none transition-all shadow-xl"
            />
            <Search size={16} className="absolute left-4 text-gray-500 pointer-events-none" />
            <button
              type="submit"
              className="absolute right-2 px-3.5 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-xs transition-all shadow-[0_0_12px_rgba(255,0,127,0.3)] cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Auto-redirect notice (terminal box removed) */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
            <span>Returning to Home in <strong className="text-white">{countdown}s</strong> ({isPaused ? 'Paused' : 'Active'})</span>
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className="text-cyan-300 hover:text-emerald-300 underline underline-offset-2 cursor-pointer"
            >
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          </div>

          {/* Quick Action Navigation Grid */}
          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <Link href="/" onClick={() => sfx.playClick()} className="lg-btn-primary text-xs">
              <Home size={14} /> Return Home
            </Link>

            <Link href="/projects" onClick={() => sfx.playClick()} className="lg-btn-glass text-xs">
              <Layers size={14} className="text-cyan-300" /> Explore Projects
            </Link>

            <Link href="/articles" onClick={() => sfx.playClick()} className="lg-btn-glass text-xs">
              <Compass size={14} className="text-emerald-300" /> Read Articles
            </Link>

            <button type="button" onClick={openAIChat} className="lg-btn-glass text-xs">
              <Bot size={14} className="text-cyan-300" /> Ask AI
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
