import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { Discipline } from '../data/portfolio';

interface InquiryModalProps {
  isOpen: boolean;
  initialDiscipline?: Discipline | 'Full Studio Retainer';
  referenceProject?: string;
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'UI/UX',
  'Graphic Design',
  'Web Solutions',
  'Full Studio Retainer',
] as const;

const TIMELINE_OPTIONS = [
  '2–4 Weeks',
  '1–2 Months',
  'Ongoing Partnership',
] as const;

export function InquiryModal({
  isOpen,
  initialDiscipline = 'UI/UX',
  referenceProject,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<string>(initialDiscipline);
  const [timeline, setTimeline] = useState<string>('1–2 Months');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setScope(initialDiscipline);
    if (referenceProject) {
      setBrief(
        `Hi Ragim, I would like to discuss a project similar in craft to "${referenceProject}".`
      );
    }
  }, [initialDiscipline, referenceProject]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ragimmaskey@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !brief.trim()) {
      setError('Please enter your name, a valid email address, and a brief overview of your project.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:ragimmaskey@gmail.com?subject=${encodeURIComponent(
    `Studio Inquiry: ${scope} — ${name || 'New Project'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nScope: ${scope}\nTimeline: ${timeline}\n\nProject Brief:\n${brief}`
  )}`;

  const resetAndClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <button
        type="button"
        aria-label="Close inquiry modal"
        onClick={resetAndClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#242429] bg-[#0D0D10] p-6 text-[#F4F4F5] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#242429] pb-5">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">
              Studio Inquiry · Kathmandu &amp; Remote
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]"
            >
              Start a Project with Ragim
            </h2>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#242429] bg-[#121216] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 space-y-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#242429] bg-[#121216] text-[#F2B705]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-[#F4F4F5]">
                Brief Prepared for {name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Your inquiry details for <strong className="text-[#F4F4F5]">{scope}</strong> ({timeline}) are ready. Send directly via your mail client or copy the studio email address below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={mailtoHref}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#F2B705] px-5 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#FACC15]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email App</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#242429] bg-[#121216] px-4 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-[#3F3F46] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                    <span>ragimmaskey@gmail.com</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA]">
                Primary Discipline
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {SCOPE_OPTIONS.map((option) => {
                  const active = scope === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setScope(option)}
                      className={`h-10 rounded-lg border px-3 text-left text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer ${
                        active
                          ? 'border-[#F2B705] bg-[#161510] text-[#F2B705]'
                          : 'border-[#242429] bg-[#121216] text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Shrestha"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#242429] bg-[#070709] px-3.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#F2B705] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs font-medium text-[#A1A1AA]"
                >
                  Email Address
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#242429] bg-[#070709] px-3.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#F2B705] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#A1A1AA]">
                Target Timeline
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {TIMELINE_OPTIONS.map((option) => {
                  const active = timeline === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTimeline(option)}
                      className={`h-9 rounded-lg border px-3 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer ${
                        active
                          ? 'border-[#F2B705] bg-[#161510] text-[#F2B705]'
                          : 'border-[#242429] bg-[#121216] text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-brief"
                className="block text-xs font-medium text-[#A1A1AA]"
              >
                Project Brief &amp; Goals
              </label>
              <textarea
                id="inquiry-brief"
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share your product stage, scope, or website goals..."
                className="mt-1.5 w-full rounded-lg border border-[#242429] bg-[#070709] p-3.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#F2B705] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-rose-400">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#242429] pt-5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-xs text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
                    <span className="text-[#F2B705]">Copied ragimmaskey@gmail.com</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy ragimmaskey@gmail.com</span>
                  </>
                )}
              </button>

              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#F2B705] px-5 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
              >
                Prepare Project Brief
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
