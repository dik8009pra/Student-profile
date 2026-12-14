import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { StudentProfile } from '../data/profile';

interface ResumeModalProps {
  profile: StudentProfile;
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ profile, isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadText = () => {
    const lines = [
      profile.name,
      `${profile.year} ${profile.degreeBranch} · ${profile.university}`,
      `${profile.contact.email} | ${profile.contact.linkedinLabel} | ${profile.contact.githubLabel}`,
      '',
      'EDUCATION',
      `${profile.education.degree} — ${profile.education.university}`,
      `${profile.education.yearAndSemester} | Expected Graduation: ${profile.education.expectedGraduation}`,
      `Coursework: ${profile.education.coursework.map((c) => c.name).join(', ')}`,
      '',
      'TECHNICAL SKILLS',
      ...profile.skills.map((group) => `${group.title}: ${group.items.join(', ')}`),
      '',
      'PROJECTS',
      ...profile.projects.flatMap((project) => [
        `${project.title} (${project.role} · ${project.timeframe})`,
        `Problem Solved: ${project.problemSolved}`,
        `Tech Stack: ${project.techStack.join(', ')}`,
        `GitHub: ${project.githubUrl}`,
        '',
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Student_Resume_Template.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="no-print sticky top-0 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
          <h2 id="resume-modal-title" className="font-display text-base font-bold text-[#0F172A]">
            Resume Preview &amp; Export
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download .txt
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="space-y-6 p-6 sm:p-8">
          <div className="border-b border-slate-200 pb-5">
            <h3 className="font-display text-2xl font-bold text-[#0F172A]">{profile.name}</h3>
            <p className="mt-1 text-sm font-medium text-[#2563EB]">{profile.headlineRole}</p>
            <p className="mt-2 text-xs text-[#64748B]">
              {profile.contact.email} · {profile.contact.linkedinLabel} ·{' '}
              {profile.contact.githubLabel}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0F172A]">Education</h4>
            <p className="mt-2 text-sm font-semibold text-[#0F172A]">
              {profile.education.degree}
            </p>
            <p className="text-xs text-[#475569]">
              {profile.education.university} · {profile.education.yearAndSemester} ·{' '}
              {profile.education.expectedGraduation}
            </p>
            <p className="mt-1.5 text-xs text-[#64748B]">
              Key Coursework: {profile.education.coursework.map((c) => c.name).join(', ')}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0F172A]">Technical Skills</h4>
            <div className="mt-2 space-y-1.5 text-xs text-[#334155]">
              {profile.skills.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-[#0F172A]">{group.title}:</span>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0F172A]">Projects</h4>
            <div className="mt-2 space-y-4">
              {profile.projects.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-[#0F172A]">{project.title}</p>
                    <p className="text-xs text-[#64748B]">
                      {project.role} · {project.timeframe}
                    </p>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {project.problemSolved}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#64748B]">
                    Stack: {project.techStack.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
