import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { StudentProfile } from '../data/profile';

interface ContactSectionProps {
  contact: StudentProfile['contact'];
  studentName: string;
}

function isPlaceholderValue(value: string): boolean {
  return value.includes('[');
}

export function ContactSection({ contact, studentName }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [linkNotice, setLinkNotice] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setLinkNotice(`Copy this email address: ${contact.email}`);
    }
  };

  const handleExternalClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string
  ) => {
    if (isPlaceholderValue(url)) {
      event.preventDefault();
      setLinkNotice(
        `Placeholder ${label} URL — replace ${url} in src/data/profile.ts with your real profile link.`
      );
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setFormError('Please include a brief message (at least 10 characters).');
      return;
    }

    setFormError(null);
    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });
    setFormState({ name: '', email: '', message: '' });
  };

  const mailtoHref = submittedData
    ? `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${submittedData.name}`
      )}&body=${encodeURIComponent(
        `${submittedData.message}\n\nReply to: ${submittedData.name} (${submittedData.email})`
      )}`
    : '#';

  return (
    <section id="contact" className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Links */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl [text-wrap:balance]">
              Get in Touch
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Reach out for student project collaborations, internship conversations, or coursework discussions.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#2563EB]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B]">Email</p>
                    <p className="truncate text-sm font-semibold text-[#0F172A]">
                      {contact.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleExternalClick(e, 'LinkedIn', contact.linkedinUrl)}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#2563EB]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B]">LinkedIn</p>
                    <p className="truncate text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                      {contact.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
                  aria-hidden="true"
                />
              </a>

              {/* GitHub */}
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleExternalClick(e, 'GitHub', contact.githubUrl)}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#64748B]">GitHub</p>
                    <p className="truncate text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                      {contact.githubLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
                  aria-hidden="true"
                />
              </a>
            </div>

            {linkNotice && (
              <p
                role="status"
                className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-[#475569]"
              >
                {linkNotice}
              </p>
            )}
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Drop a quick note directly to {studentName}.
              </p>

              {submittedData ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Message Ready</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-950/80">
                    Thank you, <strong>{submittedData.name}</strong>. Because this portfolio runs without a backend server, you can launch your email client with this draft pre-filled or wire the form to a static form endpoint.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Write your message here..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="mt-1.5 block w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-sm font-medium text-red-600">
                      {formError}
                    </p>
                  )}

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
