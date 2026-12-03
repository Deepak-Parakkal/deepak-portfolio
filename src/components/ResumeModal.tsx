import React from 'react';
import { X, Download, FileText, MapPin, Phone, Mail, Globe } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const {
    personalInfo,
    resumeTechnicalSkills,
    resumeTools,
    experiences,
    education,
    certifications,
  } = PORTFOLIO_DATA;

  const netProbe = PORTFOLIO_DATA.projects.find((p) => p.id === 'net-probe');
  const resumeCerts = certifications.filter(
    (c) => c.id === 'ocsp-offenso' || c.id === 'ibm-cybersecurity-advanced'
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl glass-panel rounded-2xl p-6 sm:p-8 my-8">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-[#05070b] light:bg-slate-100 hover:bg-slate-800 light:hover:bg-slate-200 text-slate-400 hover:text-white light:hover:text-zinc-900 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pr-10 border-b border-white/10 light:border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400 light:text-blue-600 border border-blue-500/35">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-white light:text-zinc-900">
                {personalInfo.name} — Curriculum Vitae
              </h3>
              <p className="text-xs font-mono text-blue-400 light:text-blue-600">
                {personalInfo.title}
              </p>
            </div>
          </div>

          <a
            href={personalInfo.resumeUrl}
            download="Deepak_P_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>

        {/* Resume Body */}
        <div className="space-y-6 max-h-[68vh] overflow-y-auto pr-2 p-6 rounded-xl bg-[#05070b] light:bg-slate-50 border border-white/10 light:border-slate-200">
          <div className="text-center pb-4 border-b border-white/10 light:border-slate-200 space-y-1.5">
            <h2 className="text-2xl font-display font-extrabold text-white light:text-zinc-900">
              {personalInfo.name}
            </h2>
            <p className="text-xs font-mono text-blue-400 light:text-blue-600 font-semibold">
              {personalInfo.title}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-300 light:text-zinc-700 pt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-400 light:text-blue-600" /> {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-blue-400 light:text-blue-600" /> {personalInfo.phone}
              </span>
              <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-1 hover:text-blue-400">
                <Mail className="w-3.5 h-3.5 text-blue-400 light:text-blue-600" /> {personalInfo.email}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-blue-400"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400 light:text-blue-600" /> {personalInfo.linkedinDisplay}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold text-blue-400 light:text-blue-600 uppercase tracking-wider mb-2 border-b border-white/10 light:border-slate-200 pb-1">
              Professional Summary
            </h4>
            <p className="text-xs text-slate-300 light:text-zinc-700 leading-relaxed">
              {personalInfo.resumeSummary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold text-blue-400 light:text-blue-600 uppercase tracking-wider mb-2 border-b border-white/10 light:border-slate-200 pb-1">
              Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs text-slate-300 light:text-zinc-700">
              {resumeTechnicalSkills.map((skill) => (
                <div key={skill} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"></span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold text-blue-400 light:text-blue-600 uppercase tracking-wider mb-2 border-b border-white/10 light:border-slate-200 pb-1">
              Tools
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs text-slate-300 light:text-zinc-700">
              {resumeTools.map((tool) => (
                <div key={tool} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white light:bg-blue-600 shrink-0"></span>
                  <span>{tool}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold text-blue-400 light:text-blue-600 uppercase tracking-wider mb-3 border-b border-white/10 light:border-slate-200 pb-1">
              Professional Experience
            </h4>
            <div className="space-y-4 text-xs text-slate-300 light:text-zinc-700">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 font-semibold text-white light:text-zinc-900">
                    <span>{exp.role}</span>
                    <span className="font-mono text-blue-400 light:text-blue-600 text-[11px]">{exp.period}</span>
                  </div>
                  <div className="text-slate-400 light:text-zinc-600 font-medium">
                    {exp.company}, {exp.location}
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-300 light:text-zinc-600 pt-0.5">
                    {exp.bulletPoints.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {netProbe && (
            <div>
              <h4 className="text-xs font-mono font-bold text-blue-400 light:text-blue-600 uppercase tracking-wider mb-2 border-b border-white/10 light:border-slate-200 pb-1">
                Projects
              </h4>
              <div className="space-y-1.5 text-xs text-slate-300 light:text-zinc-700">
                <div className="font-semibold text-white light:text-zinc-900">
                  Net-Probe – Network Traffic Analyzer (College Group Project)
                </div>
                <ul className="list-disc pl-4 space-y-1 text-slate-300 light:text-zinc-600">
                  <li>
                    Built a tool that analyzes PCAP files and extracts credentials, DNS queries, HTTP traffic, SSL/TLS sessions, and open ports.
                  </li>
                  <li>
                    <span className="font-semibold text-white light:text-zinc-800">Tech:</span>{' '}
                    {netProbe.technologies.join(', ')}
                  </li>
                </ul>
              </div>
            </div>
          )}

          <div>
            <h4 className="text-xs font-mono font-bold text-blue-400 light:text-blue-600 uppercase tracking-wider mb-2 border-b border-white/10 light:border-slate-200 pb-1">
              Education
            </h4>
            {education.map((edu, idx) => (
              <div key={idx} className="space-y-1 text-xs text-slate-300 light:text-zinc-700">
                <div className="flex flex-wrap justify-between items-baseline gap-2 font-semibold text-white light:text-zinc-900">
                  <span>{edu.degree}</span>
                  <span className="font-mono text-blue-400 light:text-blue-600 text-[11px]">{edu.period}</span>
                </div>
                <div>{edu.specialization}</div>
                <div className="text-slate-400 light:text-zinc-600">
                  {edu.institution} | CGPA: {edu.cgpa}
                </div>
                <div className="italic text-slate-400 light:text-zinc-600">
                  Relevant coursework: {edu.coursework.join(', ')}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold text-blue-400 light:text-blue-600 uppercase tracking-wider mb-2 border-b border-white/10 light:border-slate-200 pb-1">
              Certifications
            </h4>
            <div className="space-y-2 text-xs text-slate-300 light:text-zinc-700">
              {resumeCerts.map((cert) => (
                <div key={cert.id} className="flex flex-wrap justify-between items-baseline gap-2">
                  <span>
                    • <span className="font-semibold text-white light:text-zinc-900">{cert.title}</span> – {cert.organization}
                  </span>
                  <span className="font-mono text-blue-400 light:text-blue-600 text-[11px]">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10 light:border-slate-200">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#05070b] light:bg-slate-200 hover:bg-slate-800 light:hover:bg-slate-300 text-xs font-semibold text-slate-300 light:text-zinc-800 cursor-pointer"
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
};
