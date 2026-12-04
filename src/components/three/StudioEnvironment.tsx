import { Environment, Lightformer } from '@react-three/drei';

export function StudioEnvironment({ accent = '#397BFF' }: { accent?: string }) {
  return (
    <Environment resolution={256} frames={1} blur={0.82}>
      <color attach="background" args={['#050505']} />
      {/* Soft diffused overhead studio strip */}
      <Lightformer
        form="rect"
        intensity={2.8}
        color="#f8fafc"
        position={[0, 7, 1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[14, 5, 1]}
      />
      {/* Dynamic primary accent rim */}
      <Lightformer
        form="rect"
        intensity={5.5}
        color={accent}
        position={[-6.5, 2.2, 3]}
        rotation={[0, Math.PI / 2.2, 0]}
        scale={[8, 10, 1]}
      />
      {/* Deep Violet counter rim */}
      <Lightformer
        form="rect"
        intensity={4.8}
        color="#8957FF"
        position={[6.5, -2, 2.5]}
        rotation={[0, -Math.PI / 2.2, 0]}
        scale={[8, 9, 1]}
      />
      {/* Subtle cool bottom grazing light */}
      <Lightformer
        form="rect"
        intensity={1.6}
        color="#38BDF8"
        position={[0, -6, 3]}
        rotation={[-Math.PI / 2.5, 0, 0]}
        scale={[10, 4, 1]}
      />
    </Environment>
  );
}
