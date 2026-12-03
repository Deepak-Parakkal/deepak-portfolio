import React from 'react';
import { Award, Calendar, ExternalLink, ShieldCheck, Flag, BookOpen, Clock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const badgeColors: Record<string, string> = {
  internship: 'bg-blue-500/15 text-blue-300 light:text-blue-700 border-blue-500/30',
  ctf: 'bg-white/10 light:bg-slate-100 text-white light:text-zinc-900 border-white/25 light:border-slate-300',
  course: 'bg-blue-500/15 text-blue-300 light:text-blue-700 border-blue-500/30',
  cert: 'bg-white/10 light:bg-slate-100 text-white light:text-zinc-900 border-white/25 light:border-slate-300'
};

const categoryIcons: Record<string, React.ReactNode> = {
  internship: <ShieldCheck className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  ctf: <Flag className="w-4 h-4 text-white light:text-blue-600" />,
  course: <BookOpen className="w-4 h-4 text-blue-400 light:text-blue-600" />,
  cert: <Award className="w-4 h-4 text-white light:text-blue-600" />
};

export const CertificationsSection: React.FC = () => {
  const { certifications } = PORTFOLIO_DATA;

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 border-t border-white/10 light:border-slate-200 bg-[#0b0f17]/40 light:bg-slate-50/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-12 space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold">
            04 — Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white light:text-zinc-950 tracking-tight">
            Certifications &amp; Milestones
          </h2>
          <p className="text-base text-slate-400 light:text-zinc-600">
            Verified coursework, professional certifications, and security competitions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((cert) => {
            const isInProgress = cert.date.toLowerCase().includes('progress');
            return (
              <div key={cert.id} className="ed-card ed-card-hover rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#05070b] light:bg-slate-100 border border-white/10 light:border-slate-200 flex items-center justify-center shrink-0">
                        {categoryIcons[cert.category] || <Award className="w-4 h-4 text-blue-400" />}
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${
                          badgeColors[cert.category] || badgeColors.cert
                        }`}
                      >
                        {cert.badge || 'Certificate'}
                      </span>
                    </div>

                    <span className="text-xs font-mono text-slate-400 light:text-zinc-600 flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-3.5 h-3.5" /> {cert.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-bold text-white light:text-zinc-900">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-mono text-blue-400 light:text-blue-600 mt-1 mb-3">
                    {cert.organization}
                  </div>

                  <p className="text-sm text-slate-400 light:text-zinc-600 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 light:border-slate-200 flex items-center justify-between">
                  <span
                    className={`text-xs font-mono flex items-center gap-1.5 ${
                      isInProgress
                        ? 'text-white light:text-zinc-900'
                        : 'text-blue-400 light:text-blue-600'
                    }`}
                  >
                    {isInProgress ? (
                      <>
                        <Clock className="w-3.5 h-3.5 text-blue-400" /> In Progress
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" /> Completed
                      </>
                    )}
                  </span>

                  {cert.link && cert.link !== '#' && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 light:text-blue-600 hover:underline"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
