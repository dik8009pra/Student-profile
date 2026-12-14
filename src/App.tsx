import { ArrowUp } from 'lucide-react';
import { useState } from 'react';
import { AboutEducation } from './components/AboutEducation';
import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { STUDENT_PROFILE } from './data/profile';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar name={STUDENT_PROFILE.name} onOpenResume={() => setIsResumeOpen(true)} />

      <main className={isResumeOpen ? 'no-print' : undefined}>
        <Hero profile={STUDENT_PROFILE} onOpenResume={() => setIsResumeOpen(true)} />

        <AboutEducation profile={STUDENT_PROFILE} />

        <SkillsSection
          skills={STUDENT_PROFILE.skills}
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />

        <ProjectsSection
          projects={STUDENT_PROFILE.projects}
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />

        <ContactSection
          contact={STUDENT_PROFILE.contact}
          studentName={STUDENT_PROFILE.name}
        />
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-[#64748B] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STUDENT_PROFILE.name} · {STUDENT_PROFILE.university}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[#0F172A] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <ResumeModal
        profile={STUDENT_PROFILE}
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
