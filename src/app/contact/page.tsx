import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import GlassCard from '@/components/ui/GlassCard';
import { Mail, Sparkles, MapPin } from 'lucide-react';
import { personalInfo } from '@/lib/realData';

export const metadata: Metadata = {
  title: 'Contact & Hire Me | Shouvik Das',
  description: 'Get in touch with Shouvik Das for Web3D development contracts, UI/UX design collaborations, and digital content creation inquiries.',
  openGraph: {
    title: 'Contact & Hire Me | Shouvik Das',
    description: 'Get in touch with Shouvik Das for Web3D development contracts, UI/UX design collaborations, and digital content creation inquiries.',
    url: 'https://shouvikdasportfolio.qzz.io/contact',
    siteName: 'Shouvik Das Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & Hire Me | Shouvik Das',
    description: 'Get in touch with Shouvik Das for Web3D development contracts, UI/UX design collaborations, and digital content creation inquiries.',
  },
  alternates: {
    canonical: 'https://shouvikdasportfolio.qzz.io/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
      <section className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          
          {/* Header */}
          <div className="flex flex-col items-center mb-12 gap-3">
            <span className="text-xs font-bold text-cyan-300 font-mono tracking-widest uppercase">
              GET IN TOUCH
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Let&rsquo;s Build <span className="gradient-text-glow">Something Clean</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-xl mt-2 leading-relaxed">
              Have a project in mind, want to collaborate, or need a custom Next.js / CodeWA solution? Drop a message below.
            </p>
            <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-left">
            <GlassCard className="!p-5 !rounded-2xl">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center text-cyan-300 shrink-0">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="text-white hover:text-cyan-300 font-semibold text-xs md:text-sm transition-colors block truncate">{personalInfo.email}</a>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="!p-5 !rounded-2xl">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0">
                  <Sparkles size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">Primary Role</span>
                  <span className="text-white font-semibold text-xs md:text-sm block truncate">UI/UX &amp; Full-Stack</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="!p-5 !rounded-2xl">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center text-cyan-300 shrink-0">
                  <MapPin size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">Location</span>
                  <span className="text-white font-semibold text-xs md:text-sm block truncate">{personalInfo.aboutDetails.location}</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Form Container */}
          <ContactForm />

        </div>
      </section>
      </main>

      <Footer />
    </>
  );
}
