import React from 'react';
import { Shield, ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const { name, title, github, linkedin, email } = PORTFOLIO_DATA.personalInfo;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070b]/85 light:bg-white/90 backdrop-blur-md text-slate-400 light:text-zinc-600 border-t border-white/10 light:border-slate-200 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10 light:border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0b0f17] light:bg-zinc-950 border border-blue-500/45 flex items-center justify-center text-blue-400">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-white light:text-zinc-900 text-sm block">
                {name}
              </span>
              <span className="text-xs font-mono text-blue-400 light:text-blue-600 block">{title}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium">
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
            <a href="#resume" className="hover:text-blue-400 transition-colors">Resume</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#0b0f17] light:bg-slate-100 border border-white/10 light:border-slate-200 text-slate-300 light:text-zinc-700 hover:text-blue-400 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#0b0f17] light:bg-slate-100 border border-white/10 light:border-slate-200 text-slate-300 light:text-zinc-700 hover:text-blue-400 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${email}`}
              className="p-2 rounded-lg bg-[#0b0f17] light:bg-slate-100 border border-white/10 light:border-slate-200 text-slate-300 light:text-zinc-700 hover:text-blue-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="ml-1 px-3 py-2 rounded-lg bg-[#0b0f17] light:bg-slate-100 hover:bg-slate-900 light:hover:bg-slate-200 border border-white/10 light:border-slate-200 text-white light:text-zinc-800 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
            </button>
          </div>
        </div>

        <div className="pt-6 text-center text-xs font-mono text-slate-500">
          © 2026 {name}. All rights reserved.
        </div>

      </div>
    </footer>
  );
};
