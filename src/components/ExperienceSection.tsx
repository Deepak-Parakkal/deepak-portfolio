import React from 'react';
import { Calendar, MapPin, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const { experiences } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-20 sm:py-24 border-t border-white/10 light:border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-12 space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold">
            05 — Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white light:text-zinc-950 tracking-tight">
            Training &amp; Industry Exposure
          </h2>
          <p className="text-base text-slate-400 light:text-zinc-600">
            Practical cybersecurity training, security utility development, and challenge-driven learning.
          </p>
        </div>

        <div className="space-y-5">
          {experiences.map((exp) => (
            <div key={exp.id} className="ed-card ed-card-hover rounded-2xl p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Left Metadata */}
                <div className="lg:col-span-4 space-y-2 lg:border-r lg:border-white/10 light:lg:border-slate-200 lg:pr-6">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/30 text-blue-300 light:text-blue-700 text-[11px] font-mono font-semibold">
                    {exp.badge || 'EXPERIENCE'}
                  </span>
                  <div className="text-base font-display font-bold text-white light:text-zinc-900 pt-1">
                    {exp.company}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-blue-400 light:text-blue-600">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 light:text-zinc-500">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Right Details */}
                <div className="lg:col-span-8 space-y-4">
                  <div>
                    <h3 className="text-xl font-display font-bold text-white light:text-zinc-950">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-slate-400 light:text-zinc-600 leading-relaxed mt-1.5">
                      {exp.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {exp.bulletPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-200 light:text-zinc-700">
                        <Check className="w-4 h-4 text-blue-400 light:text-blue-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.skillsUsed.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 text-xs font-mono text-slate-200 light:text-zinc-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
