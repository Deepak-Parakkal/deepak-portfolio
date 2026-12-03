import React, { useState } from 'react';
import { ArrowUpRight, Eye, Lock, Activity, Terminal, Check } from 'lucide-react';
import { PORTFOLIO_DATA, type Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { GithubIcon } from './SocialIcons';

export const ProjectsSection: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'crypto' | 'tools' | 'ctf'>('all');

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);

  const featuredProject = filteredProjects.find((p) => p.isFeatured);
  const otherProjects = filteredProjects.filter((p) => p.id !== featuredProject?.id);

  const filterTabs: { id: 'all' | 'tools' | 'crypto' | 'ctf'; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'tools', label: 'Security Tools' },
    { id: 'crypto', label: 'Cryptography' },
    { id: 'ctf', label: 'CTF & Labs' },
  ];

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-white/10 light:border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold">
              03 — Security Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white light:text-zinc-950 tracking-tight">
              Selected Engineering &amp; Tooling
            </h2>
            <p className="text-base text-slate-400 light:text-zinc-600">
              Network traffic analysis, cryptographic utilities, and challenge repositories.
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-1.5 p-1 rounded-xl bg-[#0b0f17] light:bg-slate-100 border border-white/10 light:border-slate-200 w-fit">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 light:text-zinc-600 hover:text-white light:hover:text-zinc-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Project Case Study */}
        {featuredProject && (
          <div className="ed-card ed-card-hover rounded-2xl p-6 sm:p-8 mb-6 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-600 via-blue-400 to-white"></div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/35 text-blue-300 light:text-blue-700 text-[11px] font-mono font-semibold">
                    FEATURED PROJECT
                  </span>
                  <span className="text-xs font-mono text-slate-400 light:text-zinc-500">
                    College Group Project
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white light:text-zinc-950">
                  {featuredProject.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 light:text-zinc-600 leading-relaxed">
                  {featuredProject.fullDescription}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {featuredProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 text-xs font-mono text-blue-400 light:text-blue-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setSelectedProject(featuredProject)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect Project</span>
                  </button>

                  {featuredProject.githubUrl && (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#05070b] light:bg-slate-100 border border-white/15 light:border-slate-200 hover:border-blue-400 text-white light:text-zinc-900 text-xs font-medium transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#05070b] light:bg-slate-50 border border-white/10 light:border-slate-200 p-5 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 light:border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-white light:text-zinc-900">
                    <Activity className="w-4 h-4 text-blue-400 light:text-blue-600" />
                    <span>PCAP Extraction Scope</span>
                  </div>
                  <span className="text-[11px] font-mono text-blue-400 light:text-blue-600">Scapy + Flask</span>
                </div>

                <div className="space-y-2.5">
                  {featuredProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300 light:text-zinc-700">
                      <Check className="w-3.5 h-3.5 text-blue-400 light:text-blue-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {otherProjects.map((project) => (
            <div key={project.id} className="ed-card ed-card-hover rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 flex items-center justify-center text-blue-400 light:text-blue-600">
                    {project.id === 'caesar-cipher-web-app' ? (
                      <Lock className="w-4 h-4" />
                    ) : (
                      <Terminal className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 light:text-zinc-500">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold text-white light:text-zinc-900 mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-400 light:text-zinc-600 leading-relaxed mb-4">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 text-[11px] font-mono text-slate-200 light:text-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 light:border-slate-200 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 light:text-blue-600 hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>
                    {project.id === 'caesar-cipher-web-app' ? 'Details & Solver' : 'View Details'}
                  </span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Repository"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 light:hover:text-blue-600 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
