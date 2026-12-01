"use client";

import { useEffect, useState } from "react";

import {
  motion,
  AnimatePresence,
  useScroll,
  useReducedMotion,
} from "motion/react";

import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const { scrollYProgress } = useScroll();

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          title="Back to top"
          onClick={scrollToTop}
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.5,
                  y: 30,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: reducedMotion ? 1 : 0.5,
            y: reducedMotion ? 0 : 30,
          }}
          whileHover={reducedMotion ? undefined : { scale: 1.1, y: -4 }}
          whileTap={reducedMotion ? undefined : { scale: 0.9 }}
          transition={{
            duration: reducedMotion ? 0 : 0.3,
          }}
          className="group fixed right-4 bottom-5 z-[80] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-violet-500/30 bg-[#11111e] text-white shadow-xl shadow-violet-600/20 sm:right-8 sm:bottom-8 sm:h-14 sm:w-14"
        >
          {/* Circular scroll progress */}

          <svg
            viewBox="0 0 56 56"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            {/* Background circle */}

            <circle
              cx="28"
              cy="28"
              r="25"
              fill="none"
              stroke="rgba(139, 92, 246, 0.15)"
              strokeWidth="2.5"
            />

            {/* Animated progress circle */}

            <motion.circle
              cx="28"
              cy="28"
              r="25"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{
                pathLength: scrollYProgress,
              }}
            />
          </svg>

          {/* Arrow icon */}

          <ArrowUp
            size={22}
            className="relative transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
