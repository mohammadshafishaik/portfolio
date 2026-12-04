import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { InteractiveReactorHero } from './three/InteractiveReactorHero';
import { usePrefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const wrapperRef = useRef<HTMLElement>(null);
  const topLineRef = useRef<HTMLSpanElement>(null);
  const bottomLineRef = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tunnelProgress, setTunnelProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setTunnelProgress(p);
          if (topLineRef.current) {
            gsap.set(topLineRef.current, { xPercent: -p * 24, opacity: 1 - p * 1.15 });
          }
          if (bottomLineRef.current) {
            gsap.set(bottomLineRef.current, { xPercent: p * 24, opacity: 1 - p * 1.15 });
          }
          if (metaRef.current) {
            gsap.set(metaRef.current, { y: p * 40, opacity: 1 - p * 1.4 });
          }
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className="relative min-h-screen w-full overflow-hidden border-b border-white/[0.07] bg-[#040406] pt-16"
    >
      {/* Subtle architectural coordinate hairlines */}
      <div className="pointer-events-none absolute inset-x-0 top-16 hidden justify-between px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 sm:flex sm:px-8">
        <span>{PROFILE.location}</span>
        <span>INTERACTIVE WEBGL — DRAG OR CLICK CORE</span>
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1400px] items-center gap-6 px-5 py-12 sm:px-8 lg:grid-cols-12">
        {/* Left Monumental Kinetic Typography */}
        <div className="relative z-10 min-w-0 pointer-events-none lg:col-span-7">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2D6BFF]">
            {PROFILE.roleLine}
          </p>

          <h1 className="font-syne text-[1.72rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-[3.45rem] xl:text-[4.15rem]">
            <span ref={topLineRef} className="platinum-heading block will-change-transform">
              ENGINEERING
            </span>
            <span ref={bottomLineRef} className="block text-white will-change-transform">
              BEYOND LIMITS<span className="text-[#2D6BFF]">.</span>
            </span>
          </h1>

          <div ref={metaRef} className="pointer-events-auto mt-7 max-w-lg will-change-transform">
            <p className="text-base leading-relaxed text-white/65 sm:text-lg">
              I&apos;m <strong className="font-medium text-white">{PROFILE.name}</strong> — building
              real-time marketplaces, cloud streaming pipelines, and autonomous AI systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 bg-white px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#040406] transition hover:bg-[#2D6BFF] hover:text-white"
              >
                Selected Work
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#tech"
                className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.02] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition hover:border-white/50 hover:bg-white/[0.06]"
              >
                Explore 3D Orbit
              </a>
            </div>
          </div>
        </div>

        {/* Right Interactive 3D Magnetic Shard Reactor (Directly Draggable & Clickable!) */}
        <div className="relative z-10 min-w-0 h-[340px] w-full sm:h-[460px] lg:col-span-5 lg:h-[560px]">
          <InteractiveReactorHero tunnelProgress={tunnelProgress} />
          <div className="pointer-events-none absolute bottom-2 inset-x-2 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
            [ Hover to Levitate · Drag to Rotate · Click to Pulse ]
          </div>
        </div>
      </div>
    </section>
  );
}
