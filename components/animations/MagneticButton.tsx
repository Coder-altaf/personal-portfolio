"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 0.25,
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  });

  const springY = useSpring(y, {
    stiffness: 180,
    damping: 18,
    mass: 0.5,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((event.clientX - centerX) * strength);
    y.set((event.clientY - centerY) * strength);
  };

  const resetPosition = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPosition}
      onBlur={resetPosition}
      className={`inline-flex max-w-full ${className}`}
    >
      <motion.div
        style={{
          x: reducedMotion ? 0 : springX,
          y: reducedMotion ? 0 : springY,
        }}
        className="inline-flex w-full min-w-0"
      >
        {children}
      </motion.div>
    </div>
  );
}
