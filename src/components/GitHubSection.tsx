import { ArrowUpRight, Github } from 'lucide-react';
import { CURATED_REPOS, PROFILE } from '../data/portfolioData';

export function GitHubSection() {
  return (
    <section
      id="github"
      className="relative border-b border-white/[0.07] bg-[#040406] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D6BFF]">
              05 / Source Archive
            </span>
            <h2 className="mt-2 font-syne text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              GitHub Index
            </h2>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition hover:border-white hover:bg-white hover:text-[#040406] sm:self-auto"
          >
            <Github className="h-4 w-4" />@{PROFILE.githubHandle}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Awwwards Editorial Hover-Slide Index */}
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {CURATED_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="group flex flex-col justify-between gap-3 py-6 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-4"
            >
              <div className="flex items-baseline gap-6">
                <span className="font-mono text-xs text-white/35 group-hover:text-[#2D6BFF]">
                  {repo.index}
                </span>
                <h3 className="font-syne text-xl font-bold text-white transition-transform duration-300 group-hover:translate-x-3 sm:text-3xl">
                  {repo.title}
                </h3>
              </div>

              <div className="flex items-center justify-between gap-6 pl-10 sm:pl-0">
                <span className="font-mono text-xs text-white/50">{repo.stack}</span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/35 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
