import { BookOpen, GraduationCap } from 'lucide-react';
import { StudentProfile } from '../data/profile';

interface AboutEducationProps {
  profile: StudentProfile;
}

export function AboutEducation({ profile }: AboutEducationProps) {
  const { education } = profile;

  return (
    <section id="about" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: About Bio */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl [text-wrap:balance]">
              About &amp; Academic Focus
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6">
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Location</dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F172A]">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Expected Graduation</dt>
                <dd className="mt-1 text-sm font-semibold tabular-nums text-[#0F172A]">
                  {education.expectedGraduation}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Education & Key Coursework */}
          <div id="education" className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#334155]">
                    {education.university}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200 pt-5 text-sm text-[#475569]">
                <span className="font-medium text-[#0F172A]">{education.yearAndSemester}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="tabular-nums">{education.academicStanding}</span>
              </div>

              {/* Key Coursework Table/List */}
              <div className="mt-8">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <BookOpen className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <h4>Key Coursework</h4>
                </div>

                <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                  {education.coursework.map((course, idx) => (
                    <li
                      key={`${course.code}-${idx}`}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium tabular-nums text-[#64748B]">
                          {course.code}
                        </span>
                        <span className="text-sm font-medium text-[#0F172A]">{course.name}</span>
                      </div>
                      <span className="text-xs font-medium text-[#64748B] sm:text-right">
                        {course.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
