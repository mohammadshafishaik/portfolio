import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { SkillOrbitGroup } from '../../data/portfolioData';
import { StudioEnvironment } from './StudioEnvironment';
import { isWebGLAvailable, useCanvasInView, usePrefersReducedMotion } from '../../utils/webgl';
import { WebGLErrorBoundary } from '../WebGLErrorBoundary';

interface PlanetSceneProps {
  group: SkillOrbitGroup;
  selectedSkill: string;
  onSelectSkill: (name: string) => void;
  reducedMotion: boolean;
}

function PlanetScene({
  group,
  selectedSkill,
  onSelectSkill,
  reducedMotion,
}: PlanetSceneProps) {
  const orbitSystemRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  const planetMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#181c26'),
        metalness: 0.92,
        roughness: 0.22,
        clearcoat: 1,
        envMapIntensity: 1.8,
      }),
    []
  );

  const satellitePositions = useMemo(() => {
    const count = group.skills.length;
    const radius = 2.05;
    return group.skills.map((skill, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      const yOffset = Math.sin(angle * 2) * 0.28;
      return {
        skill,
        pos: [Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius] as [
          number,
          number,
          number,
        ],
      };
    });
  }, [group]);

  useFrame((_, delta) => {
    if (!orbitSystemRef.current) return;

    // Smoothly tilt orbital plane when switching domain tabs
    orbitSystemRef.current.rotation.x = THREE.MathUtils.lerp(
      orbitSystemRef.current.rotation.x,
      group.tilt[0],
      0.06
    );
    orbitSystemRef.current.rotation.z = THREE.MathUtils.lerp(
      orbitSystemRef.current.rotation.z,
      group.tilt[2],
      0.06
    );

    if (!reducedMotion) {
      if (planetRef.current) {
        planetRef.current.rotation.y += delta * 0.18;
      }
      if (satellitesRef.current) {
        satellitesRef.current.rotation.y += delta * 0.22;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} />
      <pointLight position={[-4, 3, 4]} intensity={3.2} color={group.color} />
      <pointLight position={[4, -2, 3]} intensity={1.8} color="#ffffff" />
      <StudioEnvironment accent={group.color} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.65}
        dampingFactor={0.07}
        enableDamping
      />

      <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={0.18} rotationIntensity={0.08}>
        <group ref={orbitSystemRef}>
          {/* Geodesic Dark-Titanium Planet + Glowing Meridian Wireframe */}
          <mesh ref={planetRef} material={planetMat}>
            <icosahedronGeometry args={[0.92, 3]} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.96, 2]} />
            <meshBasicMaterial color={group.color} wireframe transparent opacity={0.35} />
          </mesh>

          {/* Primary Active Orbital Track + Faint Secondary Rings */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.05, 0.012, 16, 160]} />
            <meshBasicMaterial color={group.color} transparent opacity={0.55} />
          </mesh>
          <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
            <torusGeometry args={[1.48, 0.006, 12, 120]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.14} />
          </mesh>

          {/* Focused 5-6 Orbiting Skill Satellites */}
          <group ref={satellitesRef}>
            {satellitePositions.map(({ skill, pos }) => {
              const active = selectedSkill === skill.name;
              return (
                <group key={skill.name} position={pos}>
                  <mesh
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSkill(skill.name);
                    }}
                    scale={active ? 1.45 : 1}
                  >
                    <sphereGeometry args={[0.11, 24, 24]} />
                    <meshStandardMaterial
                      color={active ? '#ffffff' : group.color}
                      emissive={group.color}
                      emissiveIntensity={active ? 1.4 : 0.55}
                      metalness={0.5}
                      roughness={0.2}
                    />
                  </mesh>

                  <Html center zIndexRange={[20, 0]}>
                    <button
                      type="button"
                      onClick={() => onSelectSkill(skill.name)}
                      className={`mt-7 whitespace-nowrap border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                        active
                          ? 'border-white bg-white font-semibold text-[#040406] shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                          : 'border-white/20 bg-[#040406]/90 text-white/85 hover:border-white/60 hover:text-white'
                      }`}
                    >
                      {skill.name}
                    </button>
                  </Html>
                </group>
              );
            })}
          </group>
        </group>
      </Float>

      {!reducedMotion && (
        <Sparkles count={45} scale={7} size={1.2} speed={0.2} color={group.color} opacity={0.4} />
      )}
    </>
  );
}

export function SkillPlanetCanvas({
  group,
  selectedSkill,
  onSelectSkill,
}: {
  group: SkillOrbitGroup;
  selectedSkill: string;
  onSelectSkill: (name: string) => void;
}) {
  const { ref, inView } = useCanvasInView<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();
  const hasWebGL = useMemo(() => isWebGLAvailable(), []);

  if (!hasWebGL) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div
          className="h-56 w-56 rounded-full border border-white/20"
          style={{ background: `radial-gradient(circle, ${group.color}40, transparent 70%)` }}
        />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-cursor="SPIN PLANET"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <WebGLErrorBoundary label="3D Skill Planet">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 1.35, 5.2], fov: 42 }}
          frameloop={inView ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true }}
        >
          <PlanetScene
            group={group}
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
