import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  'REAL-TIME STREAMING',
  'FULL-STACK SYSTEMS',
  'APPLIED MACHINE LEARNING',
  'MOBILE ARCHITECTURE',
  'CLOUD PIPELINES',
];

export function KineticMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !trackRef.current || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(trackRef.current, {
        xPercent: -35,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="overflow-hidden border-b border-white/[0.07] bg-[#040406] py-6"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
      >
        {[...ITEMS, ...ITEMS, ...ITEMS].map((text, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-syne text-2xl font-extrabold uppercase tracking-wider text-white/20 sm:text-4xl">
              {text}
            </span>
            <span className="h-2 w-2 bg-[#2D6BFF]" />
          </div>
        ))}
      </div>
    </div>
  );
}
