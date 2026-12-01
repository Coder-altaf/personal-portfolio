"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Group, Mesh } from "three";
import { MathUtils } from "three";

export default function FloatingObjects() {
  const groupRef = useRef<Group>(null);
  const torusRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    // Automatic rotation on all devices
    if (torusRef.current) {
      torusRef.current.rotation.x += safeDelta * 0.15;
      torusRef.current.rotation.y += safeDelta * 0.25;
    }

    // Pointer interaction
    if (groupRef.current) {
      groupRef.current.rotation.y = MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.3,
        4,
        safeDelta,
      );

      groupRef.current.rotation.x = MathUtils.damp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.3,
        4,
        safeDelta,
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main rotating torus */}

      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh ref={torusRef}>
          <torusKnotGeometry args={[1.5, 0.2, 96, 12]} />

          <meshStandardMaterial
            color="#8b5cf6"
            metalness={0.7}
            roughness={0.25}
            emissive="#4c1d95"
            emissiveIntensity={0.7}
          />
        </mesh>
      </Float>

      {/* Floating cube */}

      <Float speed={2} floatIntensity={1.2}>
        <mesh position={[-2.1, 1.4, 0.5]} rotation={[0.5, 0.5, 0]}>
          <boxGeometry args={[0.45, 0.45, 0.45]} />

          <meshStandardMaterial
            color="#22d3ee"
            metalness={0.5}
            roughness={0.3}
            emissive="#0891b2"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>

      {/* Floating sphere */}

      <Float speed={2.5} floatIntensity={1}>
        <mesh position={[2, -1.3, 0.5]}>
          <icosahedronGeometry args={[0.35, 0]} />

          <meshStandardMaterial color="#a78bfa" wireframe />
        </mesh>
      </Float>

      {/* Floating diamond */}

      <Float speed={1.8} rotationIntensity={1}>
        <mesh position={[1.8, 1.5, -0.5]}>
          <octahedronGeometry args={[0.3, 0]} />

          <meshStandardMaterial
            color="#c4b5fd"
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}
