import { ArrowUpRight } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="relative border-b border-white/[0.07] bg-[#040406] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky Left Editorial Header */}
          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D6BFF]">
                04 / Trajectory
              </span>
              <h2 className="mt-2 font-syne text-2xl font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-4xl lg:text-[2.25rem]">
                Experience
                <span className="block">&amp; Proofs</span>
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
                Industry internship, national hackathon podium, and vendor-verified engineering
                credentials.
              </p>
            </div>
          </div>

          {/* Right Unboxed Architectural Ledger */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {TIMELINE.map((item) => (
              <article
                key={item.id}
                className="group py-8 transition-colors hover:bg-white/[0.015] sm:px-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#60A5FA]">
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-white/45">{item.year}</span>
                </div>

                <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
                  <h3 className="font-syne text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-white/60">{item.organization}</span>
                </div>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                  {item.summary}
                </p>

                {item.verifyUrl && (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white transition hover:border-[#2D6BFF] hover:bg-[#2D6BFF]"
                  >
                    Verify Credential
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
