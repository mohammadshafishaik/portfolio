import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticMarquee } from './components/KineticMarquee';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { TechUniverse } from './components/TechUniverse';
import { About } from './components/About';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { GitHubSection } from './components/GitHubSection';
import { Contact } from './components/Contact';
import { ResumeModal } from './components/ResumeModal';
import { usePrefersReducedMotion } from './utils/webgl';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);
  const handlePreloaderDone = useCallback(() => {}, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <div className="cinema-grain relative min-h-screen bg-[#040406] text-[#F2F4F8]">
      <Preloader onComplete={handlePreloaderDone} />
      <CustomCursor />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero />
        <KineticMarquee />
        <ProjectsShowcase />
        <TechUniverse />
        <About />
        <ExperienceTimeline />
        <GitHubSection />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
