import { Code2, Cpu, Wrench } from 'lucide-react';
import { SkillGroup } from '../data/profile';

interface SkillsSectionProps {
  skills: SkillGroup[];
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

const GROUP_ICONS: Record<SkillGroup['id'], typeof Code2> = {
  languages: Code2,
  tools: Wrench,
  core: Cpu,
};

export function SkillsSection({ skills, selectedSkill, onSelectSkill }: SkillsSectionProps) {
  return (
    <section id="skills" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl [text-wrap:balance]">
              Technical Skills &amp; Core Foundations
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">
              Organized by programming languages, engineering tools, and computer science coursework. Select any skill to highlight related projects below.
            </p>
          </div>

          {selectedSkill && (
            <button
              type="button"
              onClick={() => onSelectSkill(null)}
              className="self-start cursor-pointer rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 sm:self-auto"
            >
              Clear filter: {selectedSkill}
            </button>
          )}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = GROUP_ICONS[group.id];
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-slate-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#2563EB]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">{group.title}</h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => onSelectSkill(isSelected ? null : skill)}
                        aria-pressed={isSelected}
                        className={`min-h-[36px] cursor-pointer rounded-md border px-3 py-1.5 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#2563EB] text-white'
                            : 'border-slate-200 bg-[#F8FAFC] text-[#334155] hover:border-[#2563EB]/50 hover:bg-white hover:text-[#0F172A]'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
