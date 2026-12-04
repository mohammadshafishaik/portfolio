import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_ORBITS } from '../data/portfolioData';
import { SkillPlanetCanvas } from './three/SkillPlanetCanvas';

export function TechUniverse() {
  const [orbitIdx, setOrbitIdx] = useState(0);
  const currentGroup = SKILL_ORBITS[orbitIdx];
  const [selectedSkill, setSelectedSkill] = useState(currentGroup.skills[0].name);

  const handleSelectOrbit = (idx: number) => {
    setOrbitIdx(idx);
    setSelectedSkill(SKILL_ORBITS[idx].skills[0].name);
  };

  const activeNode =
    currentGroup.skills.find((s) => s.name === selectedSkill) || currentGroup.skills[0];

  return (
    <section
      id="tech"
      className="relative border-b border-white/[0.07] bg-[#040406] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header + 4 Clean Domain Orbits (No overwhelming skill dump!) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2D6BFF]">
              02 / Orbital Stack — Drag Planet or Select Satellite
            </span>
            <h2 className="mt-2 font-syne text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Technical Domains
            </h2>
          </div>

          <div
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
            role="tablist"
            aria-label="Select engineering domain orbit"
          >
            {SKILL_ORBITS.map((orbit, idx) => {
              const active = idx === orbitIdx;
              return (
                <button
                  key={orbit.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectOrbit(idx)}
                  className={`border px-4 py-2.5 text-left font-mono text-xs uppercase tracking-wider transition ${
                    active
                      ? 'border-white bg-white font-semibold text-[#040406]'
                      : 'border-white/15 bg-white/[0.02] text-white/60 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span className="mr-2 opacity-60">{orbit.index}</span>
                  {orbit.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Planet + Focused Domain Inspector */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Draggable 3D Planet & Orbiting Satellites */}
          <div className="relative h-[390px] w-full border border-white/[0.08] bg-[#07090D] sm:h-[470px] lg:col-span-7">
            <SkillPlanetCanvas
              group={currentGroup}
              selectedSkill={activeNode.name}
              onSelectSkill={setSelectedSkill}
            />
            <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
              <span>ORBIT {currentGroup.index} · {currentGroup.label}</span>
              <span>DRAG TO ROTATE 3D</span>
            </div>
          </div>

          {/* Right: Focused 5-6 Skills of This Orbit + Production Proof */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/45">
                {currentGroup.index} / {currentGroup.label}
              </p>
              <p className="mt-2 text-base text-white/75">{currentGroup.subtitle}</p>

              <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {currentGroup.skills.map((skill) => {
                  const isSelected = skill.name === activeNode.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(skill.name)}
                      className={`flex w-full items-center justify-between py-3.5 text-left transition ${
                        isSelected ? 'text-white' : 'text-white/50 hover:text-white/85'
                      }`}
                    >
                      <span className="flex items-center gap-3 font-display text-base font-semibold">
                        <span
                          className="h-2 w-2 transition-transform"
                          style={{
                            backgroundColor: isSelected ? currentGroup.color : 'rgba(255,255,255,0.2)',
                            transform: isSelected ? 'scale(1.3)' : 'scale(1)',
                          }}
                        />
                        {skill.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">
                        {isSelected ? 'ACTIVE' : 'SELECT'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real Production Proof Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-6 border border-white/12 bg-[#07090D] p-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                  Applied In Production — {activeNode.name}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{activeNode.context}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
