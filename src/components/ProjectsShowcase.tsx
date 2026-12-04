import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { usePrefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

function SpatialProjectSlide({ project }: { project: ProjectItem }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <article className="project-slide grid w-full shrink-0 items-center gap-8 border border-white/[0.08] bg-[#07090D]/90 p-6 sm:p-10 lg:w-[82vw] lg:max-w-[1140px] lg:grid-cols-12 lg:gap-12 lg:p-12">
      {/* Left: Story + Architecture Index */}
      <div className="flex flex-col justify-between lg:col-span-6">
        <div>
          <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
            <span className="font-syne text-4xl font-extrabold text-white/20 sm:text-5xl">
              {project.index}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#60A5FA]">
              {project.category}
            </span>
          </div>

          <h3 className="mt-6 font-syne text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-white/55">
            {project.tagline}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-white/70 sm:text-base">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.highlights.map((chip) => (
              <span
                key={chip}
                className="border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-white/90"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-white/40">
            {project.stack.map((s, i) => (
              <span key={s}>
                {s}
                {i < project.stack.length - 1 ? ' /' : ''}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#040406] transition hover:bg-[#2D6BFF] hover:text-white"
            >
              {project.liveLabel || 'Live Project'}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.02] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition hover:border-white/55 hover:bg-white/[0.07]"
          >
            <Github className="h-4 w-4" />
            Source
          </a>

          {project.secondaryGithubUrl && (
            <a
              href={project.secondaryGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/12 px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white/70 transition hover:border-white/40 hover:text-white"
            >
              {project.secondaryGithubLabel || 'Client'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Right: Interactive 3D Multi-Layer Z-Parallax Stage */}
      <div className="lg:col-span-6" style={{ perspective: '1100px' }}>
        <div
          ref={stageRef}
          data-cursor="TILT 3D"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            transition: 'transform 0.16s ease-out',
          }}
          className="preserve-3d relative h-[300px] w-full border border-white/12 bg-[#040508] sm:h-[360px]"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${project.accent}35, transparent 65%)`,
            }}
          />
          <ProjectVisualPreview type={project.visualType} accent={project.accent} />
        </div>
      </div>
    </article>
  );
}

export function ProjectsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const wrap = pinWrapRef.current;
      if (!track || !wrap) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              PROJECTS.length - 1,
              Math.round(self.progress * (PROJECTS.length - 1))
            );
            setActiveIdx(idx);
          },
        },
      });

      stRef.current = tween.scrollTrigger || null;
      return () => {
        stRef.current = null;
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const jumpToProject = (idx: number) => {
    const st = stRef.current;
    if (st && window.innerWidth >= 1024) {
      const ratio = PROJECTS.length > 1 ? idx / (PROJECTS.length - 1) : 0;
      const targetScroll = st.start + (st.end - st.start) * ratio;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else {
      const slides = sectionRef.current?.querySelectorAll('.project-slide');
      slides?.[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-b border-white/[0.07] bg-[#040406]"
    >
      <div ref={pinWrapRef} className="flex min-h-screen flex-col justify-center py-20 lg:py-0">
        {/* Top Spatial Header + Instant Project Jump Bar */}
        <div className="mx-auto mb-8 w-full max-w-[1400px] px-5 pt-6 sm:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D6BFF]">
                01 / Selected Works — Spatial Reel
              </span>
              <h2 className="mt-2 font-syne text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Engineered Systems
              </h2>
            </div>

            {/* Direct Quick-Jump Buttons */}
            <div className="flex flex-wrap items-center gap-1.5" role="navigation" aria-label="Jump to project">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition ${
                    activeIdx === idx
                      ? 'border-white bg-white text-[#040406] font-semibold'
                      : 'border-white/12 bg-white/[0.02] text-white/55 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {p.index} {p.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Scroll Progress Hairline (Desktop) */}
          <div className="mt-5 hidden h-[2px] w-full bg-white/10 lg:block">
            <div
              className="h-full bg-[#2D6BFF] transition-transform duration-75"
              style={{ width: `${Math.max(6, progress * 100)}%` }}
            />
          </div>
        </div>

        {/* Horizontal Spatial Track on Desktop / Clean Vertical Stack on Mobile */}
        <div className="overflow-hidden px-5 sm:px-8 lg:px-14">
          <div
            ref={trackRef}
            className="flex flex-col gap-8 lg:flex-row lg:gap-10 lg:will-change-transform"
          >
            {PROJECTS.map((project) => (
              <SpatialProjectSlide key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
