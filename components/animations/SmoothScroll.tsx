"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    let lenis: Lenis | null = null;
    let frameId = 0;

    const stopScroll = () => {
      cancelAnimationFrame(frameId);

      if (lenis) {
        lenis.destroy();
        lenis = null;
      }

      document.documentElement.classList.remove("smooth-scroll-active");
    };

    const startScroll = () => {
      stopScroll();

      if (!mediaQuery.matches) return;

      lenis = new Lenis({
        duration: 1.2,

        smoothWheel: true,

        syncTouch: false,

        autoRaf: false,

        wheelMultiplier: 0.9,

        touchMultiplier: 1,

        anchors: false,

        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),

        prevent: (node: HTMLElement) =>
          Boolean(
            node.closest('[role="dialog"], dialog, [data-lenis-prevent]'),
          ),
      });

      document.documentElement.classList.add("smooth-scroll-active");

      const raf = (time: number) => {
        lenis?.raf(time);

        frameId = requestAnimationFrame(raf);
      };

      frameId = requestAnimationFrame(raf);
    };

    startScroll();

    mediaQuery.addEventListener("change", startScroll);

    return () => {
      mediaQuery.removeEventListener("change", startScroll);

      stopScroll();
    };
  }, []);

  return null;
}
