'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { projectsList as staticProjects } from '@/lib/realData';
import { ExternalLink, Sparkles, X, CheckCircle2, Layers, Cpu, Database, Terminal, Globe, ChevronRight, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sfx } from '@/lib/soundEffects';

const FILTER_TABS = [
  { label: 'All', key: 'all' },
  { label: 'Full-Stack / API', key: 'fullstack' },
  { label: 'Frontend / Web', key: 'frontend' },
  { label: 'Anime & Media', key: 'anime' },
];

function matchFilter(project: typeof staticProjects[number], key: string): boolean {
  if (key === 'all') return true;
  const titleLower = project.title.toLowerCase();
  const descLower = project.description.toLowerCase();
  const stackLower = project.techStack.join(' ').toLowerCase();
  if (key === 'fullstack') {
    return (
      stackLower.includes('nestjs') ||
      stackLower.includes('postgresql') ||
      stackLower.includes('drizzle') ||
      stackLower.includes('supabase') ||
      stackLower.includes('api') ||
      stackLower.includes('baileys')
    );
  }
  if (key === 'frontend') {
    return stackLower.includes('next') || stackLower.includes('react') || stackLower.includes('typescript');
  }
  if (key === 'anime') {
    return (
      titleLower.includes('ani') ||
      titleLower.includes('otaku') ||
      titleLower.includes('7media') ||
      descLower.includes('anime') ||
      descLower.includes('manga')
    );
  }
  return true;
}

export default function ProjectsClient() {
  const [projects, setProjects] = useState<typeof staticProjects>(staticProjects);
  const [selectedProject, setSelectedProject] = useState<typeof staticProjects[number] | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  // Fetch dynamic projects from API
  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        if (data && data.success && data.projects) {
          setProjects(data.projects);
        }
      })
      .catch(err => console.error("Error fetching projects from API:", err));
  }, []);

  // Prevent background scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredProjects = projects.filter(p => matchFilter(p, activeFilter));

  return (
    <>
      <Navbar />

      <main>
      <section className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-transparent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-10 gap-3">
            <span className="text-xs font-bold text-cyan-300 font-mono tracking-widest uppercase">
              Creative Builds &amp; Systems
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              My Featured <span className="gradient-text-primary">Applications</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mt-1 leading-relaxed">
              Production API gateways, streaming &amp; entertainment platforms, and modern anime web apps built with Next.js, NestJS, and Edge Cloud.
            </p>
            <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full mt-2" />
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            {[
              { value: `${projects.length}`, label: 'Total Projects' },
              { value: `${projects.filter(p => p.featured).length}`, label: 'Featured' },
              { value: '100%', label: 'Shipped' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2 text-xs font-mono">
                <span className="text-cyan-300 font-black text-base">{stat.value}</span>
                <span className="text-slate-300">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            <Filter size={13} className="text-slate-400 mr-1" />
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                data-active={activeFilter === tab.key}
                onClick={() => { sfx.playClick(); setActiveFilter(tab.key); }}
                onMouseEnter={() => sfx.playHover()}
                className="lg-chip !min-h-[40px] !px-4 cursor-pointer"
              >
                {tab.label}
              </button>
            ))}
            <span className="text-xs text-slate-400 font-mono ml-2">{filteredProjects.length} shown</span>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="h-full"
              >
              <GlassCard className="h-full flex flex-col !p-5 group">
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-slate-900 border border-white/12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 pointer-events-none" />

                  {project.featured && (
                    <div className="neon-ribbon">★ FEATURED</div>
                  )}

                  <a
                    href={project.demoUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur border border-white/20 hover:border-cyan-300 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-300"
                    aria-label={`Open ${project.title} live app`}
                  >
                    <ExternalLink size={13} className="text-white" />
                  </a>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2 group-hover:text-cyan-300 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-slate-300 text-xs md:text-sm mb-5 leading-relaxed line-clamp-3 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span 
                      key={tech} 
                      className="text-[10px] font-semibold font-mono bg-white/8 text-slate-200 border border-white/12 px-2 py-0.5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action row */}
                <div className="flex gap-2.5 border-t border-white/10 pt-4 mt-auto">
                  {project.details ? (
                    <>
                      <button 
                        type="button"
                        onClick={() => {
                          sfx.playWarp();
                          setSelectedProject(project);
                        }}
                        onMouseEnter={() => sfx.playHover()}
                        className="lg-btn-glass flex-grow !min-h-[42px] !py-2 !text-xs"
                      >
                        Specs <Sparkles size={12} className="text-cyan-300" />
                      </button>
                      <a 
                        href={project.demoUrl || '#'} 
                        target="_blank" 
                        rel="noreferrer" 
                        onClick={() => sfx.playClick()}
                        onMouseEnter={() => sfx.playHover()}
                        className="lg-btn-primary !min-h-[42px] !px-4 !py-2 !text-xs"
                        aria-label={`Launch ${project.title}`}
                      >
                        <ExternalLink size={14} />
                      </a>
                    </>
                  ) : (
                    <a 
                      href={project.demoUrl || '#'} 
                      target="_blank" 
                      rel="noreferrer" 
                      onClick={() => sfx.playClick()}
                      onMouseEnter={() => sfx.playHover()}
                      className="lg-btn-primary w-full !min-h-[42px] !text-xs"
                    >
                      Explore Application <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </GlassCard>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>

        </div>
      </section>
      </main>

      {/* Liquid Glass Project Specs Modal */}
      <AnimatePresence>
        {selectedProject && selectedProject.details && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} specifications`}
              initial={{ scale: 0.94, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg-modal relative w-full max-w-4xl p-5 sm:p-8 my-auto overflow-hidden max-h-[90dvh] overflow-y-auto overscroll-contain"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/8 border border-white/15 hover:border-cyan-300 hover:bg-white/14 text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer z-20 group"
                aria-label="Close modal"
              >
                <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {/* Header section */}
              <div className="relative z-10 mb-6 pb-5 pr-12 border-b border-white/10">
                <span className="text-[10px] font-bold font-mono tracking-widest text-cyan-300 bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-1 rounded-full uppercase mb-3 inline-block">
                  System Architecture &amp; Overview
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2 mb-2">
                  {selectedProject.title}
                </h2>
                <p className="text-cyan-300 font-medium text-xs sm:text-sm leading-relaxed">
                  &ldquo;{selectedProject.details.tagline}&rdquo;
                </p>
              </div>

              {/* Body Content */}
              <div className="relative z-10 space-y-7 text-left">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                    <ChevronRight size={14} className="text-cyan-300" /> Project Overview
                  </h3>
                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5">
                    {selectedProject.details.overview}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                    <ChevronRight size={14} className="text-cyan-300" /> Core Features
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {selectedProject.details.features.map((feature, fIdx) => (
                      <div key={fIdx} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                        <h4 className="font-bold text-white text-xs sm:text-sm mb-1 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                          {feature.title}
                        </h4>
                        <p className="text-slate-300 text-[11px] sm:text-xs leading-relaxed">
                          {feature.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                    <ChevronRight size={14} className="text-cyan-300" /> Tech Stack Integrations
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5">
                    {selectedProject.details.techStack.frontend && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold font-mono text-slate-300 uppercase flex items-center gap-1.5">
                          <Layers size={11} className="text-cyan-300" /> Frontend Core
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.details.techStack.frontend.map((tech) => (
                            <span key={tech} className="text-[10px] font-mono bg-white/8 border border-white/12 px-2 py-0.5 rounded-full text-slate-200">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {selectedProject.details.techStack.styling && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold font-mono text-slate-300 uppercase flex items-center gap-1.5">
                          <Terminal size={11} className="text-emerald-300" /> Styling &amp; 3D
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.details.techStack.styling.map((tech) => (
                            <span key={tech} className="text-[10px] font-mono bg-white/8 border border-white/12 px-2 py-0.5 rounded-full text-slate-200">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {selectedProject.details.techStack.backend && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold font-mono text-slate-300 uppercase flex items-center gap-1.5">
                          <Database size={11} className="text-cyan-300" /> Backend &amp; DB
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.details.techStack.backend.map((tech) => (
                            <span key={tech} className="text-[10px] font-mono bg-white/8 border border-white/12 px-2 py-0.5 rounded-full text-slate-200">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {selectedProject.details.techStack.apis && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold font-mono text-slate-300 uppercase flex items-center gap-1.5">
                          <Cpu size={11} className="text-emerald-300" /> External APIs
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.details.techStack.apis.map((tech) => (
                            <span key={tech} className="text-[10px] font-mono bg-white/8 border border-white/12 px-2 py-0.5 rounded-full text-slate-200">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {selectedProject.details.techStack.deployment && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold font-mono text-slate-300 uppercase flex items-center gap-1.5">
                          <Globe size={11} className="text-cyan-300" /> Infrastructure
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.details.techStack.deployment.map((tech) => (
                            <span key={tech} className="text-[10px] font-mono bg-white/8 border border-white/12 px-2 py-0.5 rounded-full text-slate-200">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                    <ChevronRight size={14} className="text-emerald-300" /> Key Technical Achievements
                  </h3>
                  <ul className="space-y-2.5 bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5">
                    {selectedProject.details.achievements.map((achievement, aIdx) => (
                      <li key={aIdx} className="flex gap-3 items-start">
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-slate-200 text-xs sm:text-sm leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="relative z-10 flex flex-col sm:flex-row gap-3 border-t border-white/10 pt-5 mt-7">
                <button 
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="lg-btn-glass sm:w-28 text-xs"
                >
                  Close
                </button>
                <a 
                  href={`/projects/${selectedProject.title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '')}`}
                  onClick={() => setSelectedProject(null)}
                  className="lg-btn-glass text-xs"
                >
                  Full Case Study <Sparkles size={13} className="text-cyan-300" />
                </a>
                <a 
                  href={selectedProject.demoUrl || "#"} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="lg-btn-primary flex-1 text-xs"
                >
                  Launch Live Application <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
