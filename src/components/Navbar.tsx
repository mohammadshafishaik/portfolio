import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: '01 Work', href: '#projects' },
  { label: '02 Orbit', href: '#tech' },
  { label: '03 Story', href: '#about' },
  { label: '04 Index', href: '#github' },
];

export function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#040406]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          className="flex items-center gap-3 font-syne text-sm font-extrabold uppercase tracking-[0.18em] text-white"
        >
          <span className="inline-block h-2 w-2 bg-[#2D6BFF]" />
          <span>SHAIK SHAFI</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={onOpenResume}
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition hover:text-white"
          >
            Resume
          </button>
          <a
            href="#contact"
            className="border border-white/20 bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#040406] transition hover:bg-[#2D6BFF] hover:border-[#2D6BFF] hover:text-white"
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#040406]/95 px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.18em] text-white/80 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex-1 border border-white/20 py-2.5 font-mono text-xs uppercase tracking-widest text-white"
              >
                Resume
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 bg-white py-2.5 text-center font-mono text-xs font-semibold uppercase tracking-widest text-[#040406]"
              >
                Contact
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
