import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type AtmosphericParticlesProps = {
  count?: number;
};

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function AtmosphericParticles({ count = 250 }: AtmosphericParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const violet = new THREE.Color("#a855f7");
    const orange = new THREE.Color("#ff6b00");
    const warmWhite = new THREE.Color("#f4f3ee");

    let seed = 1;

    for (let i = 0; i < count; i++) {
      const r1 = pseudoRandom(seed++);
      const r2 = pseudoRandom(seed++);
      const r3 = pseudoRandom(seed++);
      const pick = pseudoRandom(seed++);

      pos[i * 3] = (r1 - 0.5) * 16;
      pos[i * 3 + 1] = (r2 - 0.5) * 10;
      pos[i * 3 + 2] = (r3 - 0.5) * 12;

      const chosen = pick > 0.6 ? violet : pick > 0.25 ? orange : warmWhite;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.05;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
