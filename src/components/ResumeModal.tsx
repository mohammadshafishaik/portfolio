import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type ResumeTrack = 'data' | 'fullstack';

const RESUME_TRACKS: Record<
  ResumeTrack,
  {
    index: string;
    label: string;
    subtitle: string;
    pdfUrl: string;
    filename: string;
  }
> = {
  data: {
    index: '01',
    label: 'Data & Analytics Resume',
    subtitle: 'Spark · Kafka · Azure · PostgreSQL · Tableau · Time-Series ML',
    pdfUrl: './resumes/Shaik_Mohammad_Shafi_Data_Resume.pdf',
    filename: 'Shaik_Mohammad_Shafi_Data_Resume.pdf',
  },
  fullstack: {
    index: '02',
    label: 'Full-Stack Resume',
    subtitle: 'React Native · TypeScript · Node.js · PostgreSQL · Socket.io · Docker',
    pdfUrl: './resumes/Shaik_Mohammad_Shafi_FullStack_Resume.pdf',
    filename: 'Shaik_Mohammad_Shafi_FullStack_Resume.pdf',
  },
};

export function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [activeTrack, setActiveTrack] = useState<ResumeTrack>('data');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const current = RESUME_TRACKS[activeTrack];

  return (
    <div
      className="fixed inset-0 z-[190] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[92vh] w-full max-w-5xl flex-col border border-white/15 bg-[#07090D] text-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2D6BFF]">
              Select Specialization Resume
            </span>
            <h2 id="resume-modal-title" className="font-syne text-lg font-extrabold uppercase sm:text-xl">
              {PROFILE.name} — Resumes
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume viewer"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-[#040406]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dual Resume Switcher + Actions */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-[#040406] px-5 py-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="tablist" aria-label="Resume specialization">
            {(['data', 'fullstack'] as ResumeTrack[]).map((key) => {
              const item = RESUME_TRACKS[key];
              const isSelected = activeTrack === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTrack(key)}
                  className={`border px-4 py-2.5 text-left transition ${
                    isSelected
                      ? 'border-white bg-white text-[#040406]'
                      : 'border-white/15 bg-white/[0.02] text-white/70 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider">
                    <span className="mr-2 opacity-60">{item.index}</span>
                    {item.label}
                  </div>
                  <div
                    className={`mt-0.5 truncate font-mono text-[10px] ${
                      isSelected ? 'text-[#040406]/70' : 'text-white/45'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={current.pdfUrl}
              download={current.filename}
              className="inline-flex items-center gap-2 bg-[#2D6BFF] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#437bff]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href={current.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white transition hover:border-white/55"
            >
              Open Full Tab
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Live Embedded PDF Preview */}
        <div className="relative flex-1 bg-[#0B0D13]">
          <iframe
            key={current.pdfUrl}
            src={current.pdfUrl}
            title={current.label}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
