import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { projectsList } from '@/lib/realData';
import { 
  ArrowLeft, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Database, 
  Globe, 
  Terminal, 
  ShieldCheck, 
  Zap,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getProjectBySlug(slug: string) {
  return projectsList.find((p) => generateSlug(p.title) === slug || p.title.toLowerCase().replace(/\s+/g, '-') === slug);
}

export async function generateStaticParams() {
  return projectsList.map((p) => ({
    slug: generateSlug(p.title),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Case Study Not Found',
    };
  }

  const title = `${project.title} — Architectural Case Study & System Specs`;
  const description = project.details?.tagline || project.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://shouvikdasportfolio.qzz.io/projects/${slug}`,
      siteName: 'Shouvik Das Portfolio',
      type: 'article',
      images: [
        {
          url: project.imageUrl.startsWith('http') ? project.imageUrl : `https://shouvikdasportfolio.qzz.io${project.imageUrl}`,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [project.imageUrl.startsWith('http') ? project.imageUrl : `https://shouvikdasportfolio.qzz.io${project.imageUrl}`],
    },
    alternates: {
      canonical: `https://shouvikdasportfolio.qzz.io/projects/${slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Find index for next/prev project navigation
  const currentIndex = projectsList.findIndex((p) => generateSlug(p.title) === slug || p.title.toLowerCase().replace(/\s+/g, '-') === slug);
  const nextProject = projectsList[(currentIndex + 1) % projectsList.length];

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">

          {/* Breadcrumb navigation */}
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-8">
            <Link href="/" className="hover:text-primary transition-colors">HOME</Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-primary transition-colors">PROJECTS</Link>
            <span>/</span>
            <span className="text-primary font-bold">{project.title.toUpperCase()}</span>
          </div>

          {/* Back button */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white mb-8 group transition-colors"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform text-primary" /> Back to all projects
          </Link>

          {/* Header & Hero Title */}
          <div className="flex flex-col gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-3">
              {project.featured && (
                <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary uppercase tracking-widest flex items-center gap-1">
                  <Sparkles size={11} /> FEATURED BUILD
                </span>
              )}
              <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400">
                🟢 PRODUCTION ACTIVE
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
              {project.title}
            </h1>

            <p className="text-xl md:text-2xl text-primary font-semibold leading-relaxed">
              {project.details?.tagline || project.description}
            </p>
          </div>

          {/* Main Showcase Hero Image */}
          <GlassCard className="!p-3 mb-10">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040914]/80 via-transparent to-transparent pointer-events-none" />

              {/* Launch Banner Overlay */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#07111f]/70 backdrop-blur-md border border-white/20">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 availability-ring" />
                  <span className="text-xs font-mono font-bold text-white">Live Build</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {'githubUrl' in project && project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="lg-btn-glass !min-h-[40px] !py-2 !text-xs"
                    >
                      Source Code <ExternalLink size={13} />
                    </a>
                  )}
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="lg-btn-primary !min-h-[40px] !py-2 !text-xs"
                  >
                    Launch Live App <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Quick Technical Specs Summary Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {[
              { label: 'Role & Scope', value: 'Architecture & Lead Dev', cls: 'text-white' },
              { label: 'Primary Runtime', value: project.techStack[0] || 'Next.js 16', cls: 'text-cyan-300' },
              { label: 'Featured Stack', value: project.techStack[1] || 'React 19', cls: 'text-emerald-300' },
              { label: 'Status', value: 'Shipped', cls: 'text-emerald-400' },
            ].map((item) => (
              <GlassCard key={item.label} className="!p-4 !rounded-2xl">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  {item.label}
                </span>
                <span className={`font-bold text-xs md:text-sm ${item.cls}`}>{item.value}</span>
              </GlassCard>
            ))}
          </div>

          {/* Deep-Dive Overview */}
          <div className="flex flex-col gap-5 mb-14">
            <div className="flex items-center gap-2">
              <Terminal size={18} className="text-cyan-300" />
              <h2 className="text-2xl font-bold text-white">System Overview</h2>
            </div>
            <GlassCard className="!p-6 sm:!p-8 text-slate-200 text-sm md:text-base leading-relaxed">
              <p>{project.details?.overview || project.description}</p>
            </GlassCard>
          </div>

          {/* Architecture Matrix Breakdown */}
          {project.details?.techStack && (
            <div className="flex flex-col gap-5 mb-14">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-emerald-300" />
                <h2 className="text-2xl font-bold text-white">Architecture &amp; Stack</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                {Object.entries(project.details.techStack).map(([layer, techs]) => (
                  <GlassCard key={layer} className="!p-5 !rounded-2xl h-full flex flex-col gap-3">
                    <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-1.5">
                      <Cpu size={12} /> {layer}
                    </span>
                    <ul className="space-y-1.5">
                      {(techs as string[]).map((t) => (
                        <li key={t} className="text-xs text-slate-200 flex items-center gap-1.5">
                          <CheckCircle2 size={11} className="text-emerald-400 shrink-0" /> {t}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {/* Key Features Grid */}
          {project.details?.features && (
            <div className="flex flex-col gap-5 mb-14">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-cyan-300" />
                <h2 className="text-2xl font-bold text-white">Engineered Features</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {project.details.features.map((feat) => (
                  <GlassCard key={feat.title} className="!p-5 !rounded-2xl h-full flex flex-col gap-2">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" /> {feat.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{feat.desc}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {/* Key Engineering Achievements */}
          {project.details?.achievements && (
            <div className="flex flex-col gap-5 mb-14">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-emerald-400" />
                <h2 className="text-2xl font-bold text-white">Engineering Milestones</h2>
              </div>

              <GlassCard className="!p-6 sm:!p-8 space-y-4">
                {project.details.achievements.map((ach, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-emerald-400 font-mono font-bold text-xs mt-0.5">[{i + 1}]</span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{ach}</p>
                  </div>
                ))}
              </GlassCard>
            </div>
          )}

          {/* Bottom Action / Next Project Banner */}
          <GlassCard className="!p-6 sm:!p-8 mt-14">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1 text-center sm:text-left">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Next Project</span>
                <h3 className="text-xl font-black text-white">{nextProject.title}</h3>
                <p className="text-xs text-slate-300 max-w-sm">{nextProject.description.slice(0, 90)}...</p>
              </div>

              <Link
                href={`/projects/${generateSlug(nextProject.title)}`}
                className="lg-btn-primary text-xs shrink-0"
              >
                Next Case Study <ArrowRight size={14} />
              </Link>
            </div>
          </GlassCard>

        </div>
      </main>

      <Footer />
    </>
  );
}
