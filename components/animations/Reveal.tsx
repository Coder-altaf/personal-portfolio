"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  direction = "up",
  once = false,
}: RevealProps) {
  const reducedMotion = useReducedMotion();

  const directions = {
    up: { x: 0, y: 40 },
    down: { x: 0, y: -40 },
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount: 0.15,
      }}
      variants={{
        hidden: {
          opacity: reducedMotion ? 1 : 0,
          ...(reducedMotion ? { x: 0, y: 0 } : directions[direction]),
        },

        visible: {
          opacity: 1,
          x: 0,
          y: 0,
        },
      }}
      transition={{
        duration: reducedMotion ? 0 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
