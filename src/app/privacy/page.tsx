import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { ShieldCheck, Calendar } from 'lucide-react';
import { personalInfo } from '@/lib/realData';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy describing how Shouvik Das portfolio handles contact inquiries, local browser preferences, AI chat messages, and live search requests.',
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <section className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col items-center text-center mb-12 gap-3">
            <span className="text-xs font-bold text-cyan-300 font-mono tracking-[0.2em] uppercase">
              Privacy
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Privacy <span className="gradient-text-primary">Policy</span>
            </h1>
            <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full mt-2" />
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5 mt-2">
              <Calendar size={12} /> Last Updated: December 28, 2026
            </span>
          </div>

          <GlassCard className="!p-6 sm:!p-10 text-left leading-relaxed text-slate-200 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <ShieldCheck className="text-cyan-300" size={24} />
              <h2 className="text-lg md:text-xl font-bold text-white">How Your Data Is Handled</h2>
            </div>

            <p className="text-sm md:text-base text-slate-200">
              This portfolio website belongs to <strong>{personalInfo.name}</strong>. It is designed to collect only the information needed to respond to your messages and power optional interactive features.
            </p>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">1. Contact &amp; Booking Submissions</h3>
              <p className="text-xs md:text-sm text-slate-300">
                When you submit the contact form or call booking modal, the name, email, and message you enter are sent via <code className="font-mono text-cyan-300">/api/contact</code> strictly to deliver your inquiry to Shouvik Das. Form data is not sold or shared with advertisers.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">2. Local Browser Storage</h3>
              <p className="text-xs md:text-sm text-slate-300">
                Your browser&rsquo;s <code className="font-mono text-cyan-300">localStorage</code> is used only to remember your UI preferences locally: Dark/Light glass mode (<code className="font-mono">shouvik_color_mode</code>), selected accent theme (<code className="font-mono">shouvik_cyber_theme</code>), and saved article bookmarks. These stay on your device.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">3. AI Assistant &amp; Live News Search</h3>
              <p className="text-xs md:text-sm text-slate-300">
                Messages typed into the optional Ask AI drawer are sent to <code className="font-mono text-cyan-300">/api/ai-chat</code> (and forwarded to Google Gemini only when configured on the server) to generate a reply. Live article search queries use <code className="font-mono text-cyan-300">/api/live-search</code> to fetch public Google News RSS results. Do not submit sensitive personal data or passwords into these tools.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">4. External Links &amp; Hosting</h3>
              <p className="text-xs md:text-sm text-slate-300">
                This site links to external services (GitHub, YouTube, Instagram, Facebook, X, HeyLink, and live project demos). Standard server/CDN access logs may be processed by the hosting provider (Vercel or Cloudflare) to serve pages reliably and prevent abuse.
              </p>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">5. Contact</h3>
              <p className="text-xs md:text-sm text-slate-300">
                For privacy questions or removal requests, email{' '}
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
