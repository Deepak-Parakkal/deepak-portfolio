import React, { useState, useEffect } from 'react';
import { Shield, Sun, Moon, Menu, X, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const sections = ['hero', 'about', 'skills', 'projects', 'certifications', 'experience', 'ctf', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 140;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'CTFs', href: '#ctf', id: 'ctf' },
    { name: 'Resume', href: '#resume', id: 'resume' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#05070b]/90 light:bg-white/90 backdrop-blur-xl border-b border-white/10 light:border-slate-200 py-3 shadow-lg shadow-black/40 light:shadow-slate-900/5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-lg bg-[#0b0f17] light:bg-white border border-blue-500/45 flex items-center justify-center text-blue-400 light:text-blue-600 group-hover:border-white/50 transition-colors">
              <Shield className="w-4 h-4" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-sm sm:text-base text-white light:text-zinc-950 tracking-tight flex items-center gap-1.5">
                <span>{PORTFOLIO_DATA.personalInfo.name}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-blue-400 light:text-blue-600">
                Security Portfolio
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 text-xs font-medium transition-all relative ${
                    isActive
                      ? 'text-white light:text-blue-600 font-semibold'
                      : 'text-slate-400 light:text-zinc-600 hover:text-white light:hover:text-zinc-950'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-white light:to-blue-600"></span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg bg-[#0b0f17] light:bg-white border border-white/10 light:border-slate-200 text-white light:text-zinc-800 hover:border-blue-500/50 transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-blue-400" /> : <Moon className="w-4 h-4 text-zinc-900" />}
            </button>

            <a
              href={PORTFOLIO_DATA.personalInfo.resumeUrl}
              download="Deepak_P_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg bg-[#0b0f17] light:bg-white border border-white/10 light:border-slate-200 text-white light:text-zinc-800"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-blue-400" /> : <Moon className="w-4 h-4 text-zinc-900" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-lg bg-[#0b0f17] light:bg-white border border-white/10 light:border-slate-200 text-white light:text-zinc-800"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-blue-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#05070b]/95 light:bg-white/95 backdrop-blur-xl border-b border-white/10 light:border-slate-200 px-4 pt-3 pb-5 shadow-2xl">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'text-white light:text-blue-600 bg-blue-500/15 border border-blue-500/35'
                      : 'text-slate-300 light:text-zinc-700 hover:bg-white/5 light:hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href={PORTFOLIO_DATA.personalInfo.resumeUrl}
              download="Deepak_P_Resume.pdf"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg bg-blue-600 text-white"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
