import React, { useState } from 'react';
import { Download, Eye, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ResumeModal } from './ResumeModal';

export const ResumeSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { resumeUrl } = PORTFOLIO_DATA.personalInfo;

  const highlights = [
    'BCA in Cyber Forensics & IBM (7.41 CGPA)',
    'DigitDefense & Offenso Hackers Academy',
    'Net-Probe PCAP Traffic Analyzer',
    'Splunk, Wazuh, Wireshark, Nmap & Burp',
  ];

  return (
    <section id="resume" className="py-20 sm:py-24 border-t border-white/10 light:border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="ed-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-600 via-blue-400 to-white"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold block">
                07 — Curriculum Vitae
              </span>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white light:text-zinc-950 tracking-tight">
                Ready for SOC Analyst &amp; Security Roles
              </h2>

              <p className="text-base text-slate-300 light:text-zinc-600 leading-relaxed max-w-2xl">
                Download a clean PDF copy of my resume or view it online — summarizing my education, internship experience, security projects, and technical toolkit.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-mono text-slate-200 light:text-zinc-700">
                    <Check className="w-4 h-4 text-blue-400 light:text-blue-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center items-stretch">
              <a
                href={resumeUrl}
                download="Deepak_P_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all active:scale-[0.98]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>

              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#05070b] light:bg-slate-100 hover:bg-[#0e1420] light:hover:bg-slate-200 border border-white/15 light:border-slate-300 text-white light:text-zinc-900 font-semibold text-sm transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4 text-blue-400 light:text-blue-600" />
                <span>View Resume Online</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      <ResumeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
