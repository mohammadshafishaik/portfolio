import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../utils/webgl';

export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hoveringLink, setHoveringLink] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(cursorHost ? cursorHost.getAttribute('data-cursor') : null);
      setHoveringLink(Boolean(target?.closest('a, button, [role="button"]')));
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  const isExpanded = Boolean(label);

  return (
    <div className="pointer-events-none fixed inset-0 z-[180] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className={`flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          isExpanded
            ? '-ml-10 -mt-10 h-20 w-20 border-[#2D6BFF]/80 bg-[#040406]/85 backdrop-blur-md'
            : hoveringLink
              ? '-ml-5 -mt-5 h-10 w-10 border-[#2D6BFF] bg-[#2D6BFF]/10'
              : '-ml-4 -mt-4 h-8 w-8 border-white/25'
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-white">
            {label}
          </span>
        )}
      </div>
      {!isExpanded && (
        <div
          ref={dotRef}
          className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-[#2D6BFF] shadow-[0_0_10px_#2D6BFF]"
        />
      )}
    </div>
  );
}
