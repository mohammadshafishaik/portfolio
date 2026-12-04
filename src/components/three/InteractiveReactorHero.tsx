import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { StudioEnvironment } from './StudioEnvironment';
import { isWebGLAvailable, useCanvasInView, usePrefersReducedMotion } from '../../utils/webgl';
import { WebGLErrorBoundary } from '../WebGLErrorBoundary';

interface ReactorAssemblyProps {
  tunnelProgress: number;
  reducedMotion: boolean;
}

function ReactorAssembly({ tunnelProgress, reducedMotion }: ReactorAssemblyProps) {
  const assemblyRef = useRef<THREE.Group>(null);
  const shardGroupRef = useRef<THREE.Group>(null);
  const shardRefs = useRef<Array<THREE.Mesh | null>>([]);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const pulseRef = useRef(0);
  const explodeLerp = useRef(0);

  // 22 Fibonacci-distributed armor shards around the energy core
  const shardVectors = useMemo(() => {
    const count = 22;
    const dirs: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      dirs.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r));
    }
    return dirs;
  }, []);

  const armorMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#cfd6e3'),
        metalness: 1,
        roughness: 0.14,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.9,
      }),
    []
  );

  const coreMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#2D6BFF'),
        emissive: new THREE.Color('#1d4ed8'),
        emissiveIntensity: 1.1,
        metalness: 0.35,
        roughness: 0.12,
        clearcoat: 1,
      }),
    []
  );

  const gimbalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#94a3b8'),
        metalness: 0.95,
        roughness: 0.2,
        envMapIntensity: 1.6,
      }),
    []
  );

  useFrame((state, delta) => {
    if (!assemblyRef.current) return;

    // Decay click shockwave
    if (pulseRef.current > 0) {
      pulseRef.current = Math.max(0, pulseRef.current - delta * 1.4);
    }

    // Target radial expansion: hover + click pulse + tunnel scroll dive
    const targetExplode =
      (hovered ? 0.42 : 0.08) + pulseRef.current * 0.55 + tunnelProgress * 1.65;
    explodeLerp.current = THREE.MathUtils.lerp(explodeLerp.current, targetExplode, 0.09);

    // Move shards along radial vectors
    shardVectors.forEach((dir, idx) => {
      const mesh = shardRefs.current[idx];
      if (!mesh) return;
      const baseDist = 0.88 + explodeLerp.current;
      const breathe = reducedMotion
        ? 0
        : Math.sin(state.clock.elapsedTime * 2.1 + idx * 0.6) * 0.035;
      mesh.position.copy(dir).multiplyScalar(baseDist + breathe);
      mesh.lookAt(0, 0, 0);
    });

    // Scale & fly camera effect during scroll tunnel transition
    const scaleBoost = 1 + tunnelProgress * 1.35;
    assemblyRef.current.scale.setScalar(scaleBoost);

    if (!reducedMotion) {
      const spinBoost = 1 + pulseRef.current * 4.5;
      if (shardGroupRef.current) {
        shardGroupRef.current.rotation.y += delta * 0.24 * spinBoost;
        shardGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          shardGroupRef.current.rotation.x,
          state.pointer.y * 0.28,
          0.06
        );
      }
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += delta * 0.28 * spinBoost;
        ring1Ref.current.rotation.x += delta * 0.12;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.y -= delta * 0.32 * spinBoost;
        ring2Ref.current.rotation.z -= delta * 0.1;
      }
      if (ring3Ref.current) {
        ring3Ref.current.rotation.x -= delta * 0.2 * spinBoost;
      }
    }

    if (shockwaveRef.current) {
      const p = 1 - pulseRef.current;
      const active = pulseRef.current > 0.01;
      shockwaveRef.current.visible = active;
      if (active) {
        shockwaveRef.current.scale.setScalar(0.9 + p * 2.4);
        const mat = shockwaveRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = pulseRef.current * 0.65;
      }
    }
  });

  const triggerPulse = () => {
    pulseRef.current = 1;
  };

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[-4, 3, 4]} intensity={3.6} color="#2D6BFF" />
      <pointLight position={[4, -2, 3]} intensity={2.4} color="#38BDF8" />
      <StudioEnvironment accent="#2D6BFF" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.65}
        dampingFactor={0.06}
        enableDamping
      />

      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.25}
      >
        <group
          ref={assemblyRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={triggerPulse}
        >
          {/* Glowing Inner Plasma Core + Wireframe Lattice */}
          <mesh material={coreMaterial}>
            <icosahedronGeometry args={[0.54, 3]} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.66, 1]} />
            <meshBasicMaterial color="#93C5FD" wireframe transparent opacity={0.55} />
          </mesh>

          {/* 22 Magnetic Levitating Titanium Armor Shards */}
          <group ref={shardGroupRef}>
            {shardVectors.map((_, i) => (
              <mesh
                key={i}
                ref={(el) => {
                  shardRefs.current[i] = el;
                }}
                material={armorMaterial}
              >
                <octahedronGeometry args={[0.24, 0]} />
              </mesh>
            ))}
          </group>

          {/* Precision Counter-Rotating Gimbal Rings */}
          <mesh ref={ring1Ref} material={gimbalMaterial} rotation={[Math.PI / 2.6, 0.3, 0]}>
            <torusGeometry args={[1.68, 0.018, 24, 160]} />
          </mesh>
          <mesh ref={ring2Ref} material={gimbalMaterial} rotation={[-Math.PI / 3.2, 0.6, 0]}>
            <torusGeometry args={[1.98, 0.012, 24, 160]} />
          </mesh>
          <mesh ref={ring3Ref} rotation={[0.2, 0.4, Math.PI / 4]}>
            <torusGeometry args={[2.24, 0.008, 16, 160]} />
            <meshBasicMaterial color="#2D6BFF" transparent opacity={0.6} />
          </mesh>

          {/* Click Shockwave Ring */}
          <mesh ref={shockwaveRef} visible={false}>
            <ringGeometry args={[0.95, 1.02, 64]} />
            <meshBasicMaterial
              color="#60A5FA"
              transparent
              opacity={0}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </Float>

      {!reducedMotion && (
        <Sparkles count={85} scale={9} size={1.4} speed={0.25} color="#60A5FA" opacity={0.5} />
      )}
    </>
  );
}

export function InteractiveReactorHero({ tunnelProgress }: { tunnelProgress: number }) {
  const { ref, inView } = useCanvasInView<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();
  const hasWebGL = useMemo(() => isWebGLAvailable(), []);

  if (!hasWebGL) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-72 w-72 rounded-full border border-[#2D6BFF]/40 bg-gradient-to-tr from-[#2D6BFF]/25 to-transparent blur-2xl" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-cursor="DRAG · CLICK"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <WebGLErrorBoundary label="Interactive 3D Reactor">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          frameloop={inView ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ReactorAssembly tunnelProgress={tunnelProgress} reducedMotion={reducedMotion} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
