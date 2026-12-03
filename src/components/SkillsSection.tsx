import React from 'react';
import { Shield, Terminal, Code, Cpu } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  Terminal: <Terminal className="w-4 h-4 text-white light:text-blue-600" />,
  Code: <Code className="w-4 h-4 text-blue-400 light:text-blue-600" />
};

export const SkillsSection: React.FC = () => {
  const { skillCategories } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-white/10 light:border-slate-200 bg-[#0b0f17]/40 light:bg-slate-50/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Left-Aligned Header */}
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold">
            02 — Technical Skillset
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white light:text-zinc-950 tracking-tight">
            Capabilities &amp; Security Tooling
          </h2>
          <p className="text-base text-slate-400 light:text-zinc-600">
            Hands-on experience across security operations, penetration testing methodologies, and scripting.
          </p>
        </div>

        {/* 3-Column Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="ed-card ed-card-hover rounded-2xl p-6 flex flex-col">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-white/10 light:border-slate-200">
                <div className="w-9 h-9 rounded-lg bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 flex items-center justify-center shrink-0">
                  {iconMap[category.iconName] || <Cpu className="w-4 h-4 text-blue-400" />}
                </div>
                <div>
                  <h3 className="text-base font-display font-bold text-white light:text-zinc-900">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400 light:text-zinc-600">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-white/[0.06] light:divide-slate-200/80">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center justify-between gap-2 py-2.5">
                    <span className="text-sm font-medium text-slate-200 light:text-zinc-800">
                      {skill.name}
                    </span>
                    {skill.tag && (
                      <span className="text-[11px] font-mono text-blue-400 light:text-blue-600 bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 px-2 py-0.5 rounded-md shrink-0">
                        {skill.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
