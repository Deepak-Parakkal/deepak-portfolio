import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { BackgroundVisualizer } from './components/BackgroundVisualizer';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CtfActivitiesSection } from './components/CtfActivitiesSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#05070b] text-white light:bg-white light:text-zinc-950 transition-colors duration-200 selection:bg-blue-500/30 selection:text-blue-200">
        <BackgroundVisualizer />
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsSection />
          <ExperienceSection />
          <CtfActivitiesSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
