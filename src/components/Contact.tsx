import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact({ onOpenResume }: { onOpenResume: () => void }) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus(PROFILE.email);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setStatus('Enter your name, email, and message first.');
      return;
    }
    const subject = encodeURIComponent(`Hello Shafi — from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email client...');
  };

  return (
    <section id="contact" className="relative bg-[#040406] py-28 sm:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D6BFF]">
              06 / Initiate Contact
            </span>

            <h2 className="mt-4 font-syne text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-7xl">
              LET&apos;S BUILD
              <span className="platinum-heading block">SOMETHING REAL.</span>
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 bg-white px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#040406] transition hover:bg-[#2D6BFF] hover:text-white"
              >
                Email Directly
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.02] px-5 py-4 font-mono text-xs text-white transition hover:border-white/55"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#2D6BFF]" />
                ) : (
                  <Copy className="h-4 w-4 text-white/50" />
                )}
                {copied ? 'COPIED TO CLIPBOARD' : PROFILE.email}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.16em] text-white/55">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-white"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-white"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1 transition hover:text-white"
              >
                Resume / PDF <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="border border-white/12 bg-[#07090D] p-7 sm:p-9 lg:col-span-5">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="c-name"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/50"
                >
                  Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#2D6BFF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="c-email"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/50"
                >
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#2D6BFF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="c-msg"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/50"
                >
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Role, project, or collaboration..."
                  className="w-full resize-none border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#2D6BFF] focus:outline-none"
                />
              </div>

              {status && (
                <p role="status" aria-live="polite" className="font-mono text-xs text-[#60A5FA]">
                  {status}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#2D6BFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#437bff]"
              >
                <Send className="h-3.5 w-3.5" />
                Dispatch Message
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </footer>
      </div>
    </section>
  );
}
