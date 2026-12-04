import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.story-word');
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'bottom 68%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const words = PROFILE.manifesto.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-b border-white/[0.07] bg-[#040406] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D6BFF]">
              03 / Perspective
            </span>
            <div className="mt-4 space-y-1 font-mono text-xs text-white/50">
              <div className="text-white">{PROFILE.name}</div>
              <div>{PROFILE.degree} · {PROFILE.university}</div>
              <div className="text-[#60A5FA]">{PROFILE.cgpa}</div>
            </div>
          </div>

          <div className="lg:col-span-9">
            <h2 className="font-syne text-3xl font-bold leading-[1.16] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {words.map((word, idx) => (
                <span key={idx} className="story-word mr-[0.26em] inline-block">
                  {word}
                </span>
              ))}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
