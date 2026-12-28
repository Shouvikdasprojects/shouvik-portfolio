import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { Scale, Calendar } from 'lucide-react';
import { personalInfo } from '@/lib/realData';

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for using Shouvik Das portfolio website, case studies, and interactive features.',
};

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <section className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col items-center text-center mb-12 gap-3">
            <span className="text-xs font-bold text-cyan-300 font-mono tracking-[0.2em] uppercase">
              Legal
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Terms of <span className="gradient-text-primary">Service</span>
            </h1>
            <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full mt-2" />
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5 mt-2">
              <Calendar size={12} /> Last Updated: December 28, 2026
            </span>
          </div>

          <GlassCard className="!p-6 sm:!p-10 text-left leading-relaxed text-slate-200 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <Scale className="text-cyan-300" size={24} />
              <h2 className="text-lg md:text-xl font-bold text-white">Terms of Use</h2>
            </div>

            <p className="text-sm md:text-base text-slate-200">
              By browsing or using this portfolio website operated by <strong>{personalInfo.name}</strong>, you agree to the terms below.
            </p>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">1. Portfolio Content &amp; Open Source</h3>
              <p className="text-xs md:text-sm text-slate-300">
                Original branding, written case studies, photography, and custom UI design on this site belong to <strong>{personalInfo.name}</strong> unless credited otherwise. Linked open-source repositories (such as CodeWA) are governed by their own repository licenses (for example, MIT).
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">2. Acceptable Use</h3>
              <p className="text-xs md:text-sm text-slate-300">
                Do not abuse the contact form, AI assistant, or search API endpoints with automated spam, scraping, or malicious payloads.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">3. AI Responses &amp; Aggregated News</h3>
              <p className="text-xs md:text-sm text-slate-300">
                The Ask AI assistant provides informational replies based on portfolio data and may occasionally make mistakes. Live search results and curated articles summarize third-party public feeds; credit remains with the original publishers linked in each article.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">4. Availability &amp; Disclaimer</h3>
              <p className="text-xs md:text-sm text-slate-300">
                This site and its interactive features are provided &ldquo;as is&rdquo; without warranty of uninterrupted availability. External links open third-party platforms outside my control.
              </p>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">5. Contact</h3>
              <p className="text-xs md:text-sm text-slate-300">
                Questions about these terms? Email{' '}
                <a href={`mailto:${personalInfo.email}`} className="text-cyan-300 hover:underline">
                  {personalInfo.email}
                </a>
                .
              </p>
            </div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </>
  );
}
