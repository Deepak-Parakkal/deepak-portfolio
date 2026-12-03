import React from 'react';
import { Flag, Search, ShieldAlert, Cpu, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const typeIcons: Record<string, React.ReactNode> = {
  'SOC Practice': <Terminal className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  'CTF Competition': <Flag className="w-4 h-4 text-white light:text-blue-600" />,
  'OSINT CTF': <Search className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  'Security Practice': <Search className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  'Hands-on Practice': <ShieldAlert className="w-4 h-4 text-white light:text-blue-600" />,
  'Research & Development': <Cpu className="w-4 h-4 text-blue-400 light:text-blue-600" />
};

export const CtfActivitiesSection: React.FC = () => {
  const { securityActivities } = PORTFOLIO_DATA;

  return (
    <section
      id="ctf"
      className="py-20 sm:py-24 border-t border-white/10 light:border-slate-200 bg-[#0b0f17]/40 light:bg-slate-50/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-12 space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold">
            06 — CTF &amp; Events
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white light:text-zinc-950 tracking-tight">
            Capture The Flag &amp; OSINT Competitions
          </h2>
          <p className="text-base text-slate-400 light:text-zinc-600">
            Hands-on security competitions, overnight team CTFs, and open-source intelligence events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {securityActivities.map((act) => (
            <div key={act.id} className="ed-card ed-card-hover rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 flex items-center justify-center shrink-0">
                    {typeIcons[act.type] || <Flag className="w-4 h-4 text-blue-400" />}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/30 text-[11px] font-mono text-blue-300 light:text-blue-700">
                    {act.type}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-display font-bold text-white light:text-zinc-900 leading-snug">
                  {act.title}
                </h3>

                <div className="text-xs font-mono text-blue-400 light:text-blue-600 mt-1 mb-3">
                  {act.date}
                </div>

                <p className="text-sm text-slate-400 light:text-zinc-600 leading-relaxed mb-5">
                  {act.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-white/10 light:border-slate-200 flex flex-wrap gap-1.5">
                {act.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 text-[11px] font-mono text-slate-300 light:text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
