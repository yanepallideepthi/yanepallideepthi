import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProgramsSection from './components/ProgramsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#09080F] text-[#F6F4FC]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ProgramsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <footer className="border-t border-[#1D192E] bg-[#09080F] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#948EAD]">
          <p className="font-medium text-[#E5E0F5]">
            {PROFILE.firstName} {PROFILE.lastName} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-[#C4B5FD] transition-colors">
              Overview
            </a>
            <a href="#programs" className="hover:text-[#C4B5FD] transition-colors">
              Programs
            </a>
            <a href="#experience" className="hover:text-[#C4B5FD] transition-colors">
              Experience
            </a>
            <a href="#skills" className="hover:text-[#C4B5FD] transition-colors">
              Capabilities
            </a>
            <a href="#contact" className="hover:text-[#C4B5FD] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
