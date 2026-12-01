"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";

const PARTICLE_COUNT = 180;

// Generate deterministic particle positions

function createPositions() {
  const positions = new Float32Array(PARTICLE_COUNT * 3);

  let seed = 42;

  const random = () => {
    seed = (seed * 16807) % 2147483647;

    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < positions.length; i++) {
    positions[i] = (random() - 0.5) * 12;
  }

  return positions;
}

const positions = createPositions();

export default function Particles() {
  const particlesRef = useRef<Points>(null);

  useFrame((_, delta) => {
    if (!particlesRef.current) return;

    const safeDelta = Math.min(delta, 0.05);

    particlesRef.current.rotation.y += safeDelta * 0.025;

    particlesRef.current.rotation.x += safeDelta * 0.01;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>

      <pointsMaterial
        size={0.035}
        color="#a78bfa"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
