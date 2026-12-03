import React from 'react';
import { Shield, Globe, ShieldAlert, Network, Search, Code, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  ShieldAlert: <ShieldAlert className="w-4 h-4 text-white light:text-blue-600" />,
  Network: <Network className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  Search: <Search className="w-4 h-4 text-blue-300 light:text-blue-600" />,
  Code: <Code className="w-4 h-4 text-white light:text-blue-600" />
};

export const AboutSection: React.FC = () => {
  const { fullBio } = PORTFOLIO_DATA.personalInfo;
  const { interests, quickStats } = PORTFOLIO_DATA.aboutMe;
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative z-10 -mt-[45vh] py-20 sm:py-24 border-t border-white/10 light:border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Left-Aligned Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-start">
          <div className="lg:col-span-5 space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold">
              01 — About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white light:text-zinc-950 tracking-tight leading-tight">
              Focused on SOC Operations
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base text-slate-300 light:text-zinc-600 leading-relaxed">
              {fullBio}
            </p>
          </div>
        </div>

        {/* Education Card */}
        {education.length > 0 && (
          <div className="mb-6">
            {education.map((edu, idx) => (
              <div key={idx} className="ed-card ed-card-hover rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-white light:to-blue-700"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pl-2">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-500/35 text-blue-400 light:text-blue-600 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-blue-400 light:text-blue-600 font-semibold">
                          Education
                        </span>
                        <span className="text-slate-600 light:text-zinc-300">•</span>
                        <span className="text-xs font-mono text-slate-400 light:text-zinc-600">
                          {edu.period}
                        </span>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white light:text-zinc-900">
                        {edu.degree} — {edu.specialization}
                      </h3>
                      <p className="text-sm text-slate-400 light:text-zinc-600">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2 shrink-0">
                    <span className="inline-flex items-center px-3 py-1 rounded-md bg-blue-500/15 border border-blue-500/35 text-blue-300 light:text-blue-700 text-xs font-mono font-bold w-fit">
                      CGPA: {edu.cgpa}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2.5 py-1 rounded-md bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 text-[11px] font-mono text-slate-200 light:text-zinc-700"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3-Column Training & Internship Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {quickStats.map((stat, idx) => (
            <div key={idx} className="ed-card ed-card-hover rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">
                  <span>0{idx + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                </div>
                <div className="text-lg font-display font-bold text-white light:text-zinc-900">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-blue-400 light:text-blue-600 mt-1">
                  {stat.label}
                </div>
              </div>
              <div className="text-xs font-mono text-slate-400 light:text-zinc-600 mt-4 pt-3 border-t border-white/[0.08] light:border-slate-200">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Core Focus Areas */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 light:text-zinc-600 mb-5">
            Primary Areas of Focus
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {interests.map((item, index) => (
              <div key={index} className="ed-card ed-card-hover rounded-2xl p-5 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 flex items-center justify-center shrink-0">
                    {iconMap[item.icon] || <Shield className="w-4 h-4 text-blue-400" />}
                  </div>
                  <h4 className="text-sm sm:text-base font-display font-bold text-white light:text-zinc-900">
                    {item.title}
                  </h4>
                </div>
                <p className="text-sm text-slate-400 light:text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
