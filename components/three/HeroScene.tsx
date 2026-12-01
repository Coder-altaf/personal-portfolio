"use client";

import { Canvas } from "@react-three/fiber";

import FloatingObjects from "./FloatingObjects";
import Particles from "./Particles";

interface HeroSceneProps {
  active?: boolean;
}

export default function HeroScene({ active = true }: HeroSceneProps) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{
          position: [0, 0, 7],
          fov: 45,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "default",
        }}
        style={{
          width: "100%",
          height: "100%",
          touchAction: "pan-y",
        }}
        fallback={
          <div className="h-full w-full rounded-full bg-violet-500/10" />
        }
      >
        {/* Ambient lighting */}

        <ambientLight intensity={1.5} />

        {/* Main directional lighting */}

        <directionalLight position={[3, 4, 5]} intensity={3} color="#c4b5fd" />

        {/* Cyan lighting */}

        <pointLight position={[-3, -2, 3]} intensity={18} color="#22d3ee" />

        {/* Purple lighting */}

        <pointLight position={[3, 2, -2]} intensity={12} color="#8b5cf6" />

        {/* 3D objects */}

        <FloatingObjects />

        {/* Background particles */}

        <Particles />
      </Canvas>
    </div>
  );
}
