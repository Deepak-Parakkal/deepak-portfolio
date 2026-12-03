import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Mail, MapPin, ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const HeroSection: React.FC = () => {
  const { name, title, shortBio, email, github, linkedin, resumeUrl, availability, location } =
    PORTFOLIO_DATA.personalInfo;

  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const travel = Math.max(240, window.innerHeight * 0.45);
      const next = Math.min(1, Math.max(0, window.scrollY / travel));
      setProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleOpenScroll = () => {
    const target = Math.max(300, Math.round(window.innerHeight * 0.48));
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  const eased = 1 - Math.pow(1 - progress, 2.2);
  const panelOpacity = Math.max(0, 1 - progress * 1.25);
  const isOpened = progress > 0.85;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative h-[145vh] z-20 ${isOpened ? 'pointer-events-none' : ''}`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-stretch pt-16 bg-ed-lines">
        {/* Full-Width Split Layout: Left Edge-to-Middle Portrait + Right Middle-Onward Text */}
        <div className="w-full h-full relative z-10 flex flex-col lg:flex-row items-stretch">

          {/* LEFT HALF: Big Portrait Touching Left & Bottom Corners Up to Middle */}
          <div
            className="w-full lg:w-1/2 h-[44vh] lg:h-full relative flex items-end justify-start overflow-visible will-change-transform"
            style={{
              transform: `translate3d(${-eased * 65}vw, 0, 0) scale(${1 - eased * 0.06})`,
              opacity: panelOpacity,
            }}
          >
            <img
              src="/deepak-portrait.png"
              alt="Deepak P"
              className="relative z-10 h-full w-auto lg:w-full max-w-none lg:max-h-[94vh] object-contain object-left-bottom lg:scale-[1.08] lg:origin-bottom-left select-none drop-shadow-[0_18px_40px_rgba(0,0,0,0.7)]"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
              }}
            />
          </div>

          {/* RIGHT HALF: Intro Text Anchored Near the Middle Edge Beside the Photo */}
          <div
            className="w-full lg:w-1/2 flex items-center justify-start px-5 sm:px-8 lg:pl-2 lg:pr-12 xl:pr-20 pb-14 lg:pb-0 will-change-transform"
            style={{
              transform: `translate3d(${eased * 65}vw, 0, 0) scale(${1 - eased * 0.06})`,
              opacity: panelOpacity,
            }}
          >
            <div className="w-full max-w-2xl space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0b0f17] light:bg-white border border-blue-500/35 light:border-blue-200 text-xs font-medium text-white light:text-zinc-900">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span>{availability}</span>
              </div>

              <div className="space-y-2">
                <h1 className="leading-[0.95]">
                  <span className="relative inline-block">
                    <span className="font-hero-name hero-name-spark block text-5xl sm:text-7xl lg:text-[6.25rem] font-extrabold">
                      {name}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="hero-glint pointer-events-none absolute -top-2 right-2 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 text-blue-200 light:text-blue-500 drop-shadow-[0_0_8px_rgba(147,197,253,0.95)]"
                      fill="currentColor"
                    >
                      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                    </svg>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="hero-glint-delayed pointer-events-none absolute top-3 left-1/3 w-3.5 h-3.5 text-white light:text-blue-400 drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]"
                      fill="currentColor"
                    >
                      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                    </svg>
                  </span>
                  <span className="block text-xl sm:text-2xl lg:text-3xl font-semibold text-blue-400 light:text-blue-600 mt-2.5 tracking-tight">
                    {title}
                  </span>
                </h1>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-300 light:text-zinc-600 pt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 light:text-blue-600" />
                  <span>{location}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base lg:text-lg text-slate-300 light:text-zinc-600 leading-relaxed">
                {shortBio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm transition-all active:scale-[0.98]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={resumeUrl}
                  download="Deepak_P_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-lg bg-[#0b0f17] light:bg-white border border-white/15 light:border-slate-300 hover:border-blue-400 text-white light:text-zinc-900 font-semibold text-xs sm:text-sm transition-all"
                >
                  <Download className="w-4 h-4 text-blue-400 light:text-blue-600" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-slate-300 light:text-zinc-700 hover:text-white light:hover:text-blue-600 font-medium text-xs sm:text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-400 light:text-blue-600" />
                  <span>Contact</span>
                </a>
              </div>

              <div className="pt-3 border-t border-white/10 light:border-slate-200 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 light:text-zinc-600">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-400 light:hover:text-blue-600 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-slate-700 light:text-zinc-300">•</span>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-400 light:hover:text-blue-600 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-slate-700 light:text-zinc-300">•</span>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 hover:text-blue-400 light:hover:text-blue-600 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{email}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Trigger Button */}
        <button
          type="button"
          onClick={handleOpenScroll}
          aria-label="Scroll to explore portfolio"
          style={{ opacity: Math.max(0, 1 - progress * 3) }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex flex-col items-center gap-1 text-[11px] font-mono uppercase tracking-widest text-slate-400 light:text-zinc-600 hover:text-blue-400 transition-colors cursor-pointer"
        >
          <span>Scroll to Explore</span>
          <ChevronDown className="w-4 h-4 text-blue-400 animate-bounce" />
        </button>
      </div>
    </section>
  );
};
