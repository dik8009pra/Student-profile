import { ArrowUpRight, FolderGit2, Info, X } from 'lucide-react';
import { useState } from 'react';
import { ProjectCategory, ProjectItem } from '../data/profile';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  selectedSkill: string | null;
  onClearSkill: () => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web App', 'Coursework', 'Systems & CLI'];

function isPlaceholderUrl(url: string): boolean {
  return url.includes('[') || url.includes('example.com');
}

function matchesSkill(project: ProjectItem, skill: string): boolean {
  const normalizedSkill = skill.toLowerCase();
  return project.techStack.some((tech) => {
    const t = tech.toLowerCase();
    if (t.includes(normalizedSkill) || normalizedSkill.includes(t)) return true;
    if (normalizedSkill === 'c / c++' && (t === 'c' || t === 'c++')) return true;
    if (normalizedSkill === 'html & css' && (t.includes('html') || t.includes('css'))) return true;
    if (normalizedSkill === 'git & github' && t.includes('git')) return true;
    if (normalizedSkill === 'postgresql' && t === 'sql') return true;
    return false;
  });
}

export function ProjectsSection({
  projects,
  selectedSkill,
  onClearSkill,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [placeholderNotice, setPlaceholderNotice] = useState<{
    label: string;
    url: string;
  } | null>(null);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesSelectedSkill = !selectedSkill || matchesSkill(project, selectedSkill);
    return matchesCategory && matchesSelectedSkill;
  });

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string
  ) => {
    if (isPlaceholderUrl(url)) {
      event.preventDefault();
      setPlaceholderNotice({ label, url });
    }
  };

  return (
    <section id="projects" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl [text-wrap:balance]">
              Selected Projects
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">
              Academic and self-directed software projects highlighting the problem solved, your specific role, and the technologies used.
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-slate-200 bg-[#F8FAFC] p-1 lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Filter Banner */}
        {selectedSkill && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-3 text-sm text-[#1E3A8A]">
            <span>
              Filtering projects matching skill: <strong>{selectedSkill}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Show all projects
            </button>
          </div>
        )}

        {/* Placeholder Link Notice */}
        {placeholderNotice && (
          <div
            role="status"
            className="mt-6 flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-[#334155]"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#0F172A]">
                  Placeholder {placeholderNotice.label} URL
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  Replace <code className="font-mono text-[#0F172A]">{placeholderNotice.url}</code> in{' '}
                  <code className="font-mono text-[#0F172A]">src/data/profile.ts</code> with your real link when customizing this template.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPlaceholderNotice(null)}
              aria-label="Dismiss placeholder link notice"
              className="cursor-pointer rounded-md p-1 text-[#64748B] hover:bg-slate-200/60 hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
              >
                <div>
                  {/* Card leads directly with title */}
                  <h3 className="font-display text-lg font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                    {project.title}
                  </h3>

                  {/* Clean unboxed metadata */}
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64748B]">
                    <span className="text-[#334155]">{project.role}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="tabular-nums">{project.timeframe}</span>
                  </div>

                  {/* Problem Solved */}
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {project.problemSolved}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 font-mono text-xs text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-5 flex items-center gap-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleLinkClick(e, 'GitHub Repository', project.githubUrl)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </a>

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => handleLinkClick(e, 'Live Demo', project.liveDemoUrl)}
                        className="inline-flex min-h-[36px] items-center gap-1 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0"
                      >
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-[#94A3B8]">
                        CLI / Source Only
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-10 text-center">
            <p className="text-base font-semibold text-[#0F172A]">
              No placeholder projects currently list that exact combination.
            </p>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Reset the active filter or add this skill to a project in your profile data.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                onClearSkill();
              }}
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E293B]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
