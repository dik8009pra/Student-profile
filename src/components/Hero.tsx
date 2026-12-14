import { ArrowDownRight, FileText, RotateCcw, Upload, User } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';
import { StudentProfile } from '../data/profile';

interface HeroProps {
  profile: StudentProfile;
  onOpenResume: () => void;
}

export function Hero({ profile, onOpenResume }: HeroProps) {
  const [previewPhotoUrl, setPreviewPhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearPhoto = () => {
    setPreviewPhotoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section id="top" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Identity, Role, Bio & Primary CTAs */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#475569]">
            <span>{profile.year}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{profile.degreeBranch}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{profile.university}</span>
          </div>

          <h1
            className="mt-4 max-w-2xl font-display font-bold tracking-tight text-[#0F172A] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', lineHeight: 1.08 }}
          >
            {profile.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-[#2563EB] sm:text-xl">
            {profile.headlineRole}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {profile.shortBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Download Resume
            </button>
          </div>
        </div>

        {/* Right Column: Clean Interactive Photo Placeholder */}
        <div className="flex items-center lg:col-span-5">
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC]">
              {previewPhotoUrl ? (
                <>
                  <img
                    src={previewPhotoUrl}
                    alt={`Portrait of ${profile.name}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleClearPhoto}
                    className="absolute right-3 bottom-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-3 py-2 text-xs font-medium text-[#0F172A] backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset Placeholder
                  </button>
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400">
                    <User className="h-9 w-9 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-sm font-semibold text-[#0F172A]">
                    [Your Portrait Photo]
                  </p>
                  <p className="mt-1.5 max-w-[24ch] text-xs leading-relaxed text-[#64748B]">
                    Placeholder frame for your headshot (4:5 or 1:1 ratio recommended).
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                    id="hero-photo-upload"
                  />
                  <label
                    htmlFor="hero-photo-upload"
                    className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#2563EB]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview Local Photo
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
