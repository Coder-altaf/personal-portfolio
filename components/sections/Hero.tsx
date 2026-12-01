"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

import { motion, useInView, useReducedMotion } from "motion/react";

import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Code2,
  Layers3,
  Database,
  UserRound,
} from "lucide-react";

import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";

import { personal } from "@/data/personal";

import Button from "@/components/common/Button";
import TypingText from "@/components/animations/TypingText";

// ==========================================
// DYNAMIC THREE.JS SCENE
// ==========================================

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-full bg-violet-500/5" />
  ),
});

// ==========================================
// FLOATING TECHNOLOGY CARDS
// ==========================================

const technologies = [
  {
    name: "React.js",
    icon: Code2,
    position: "left-0 top-[14%] sm:left-[3%]",
    color: "text-cyan-400",
    delay: 0,
  },
  {
    name: "Next.js",
    icon: Layers3,
    position: "right-0 top-[23%] sm:right-[3%]",
    color: "text-white",
    delay: 1,
  },
  {
    name: "TypeScript",
    icon: Code2,
    position: "left-0 bottom-[15%] sm:left-[3%]",
    color: "text-blue-400",
    delay: 2,
  },
  {
    name: "MySQL",
    icon: Database,
    position: "right-0 bottom-[8%] sm:right-[3%]",
    color: "text-orange-400",
    delay: 1.5,
  },
];

// ==========================================
// HERO COMPONENT
// ==========================================

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(sectionRef, {
    amount: 0.1,
  });

  const isSceneInView = useInView(sceneRef, {
    amount: 0.1,
  });

  const reducedMotion = useReducedMotion();

  const [enable3D, setEnable3D] = useState(false);
  const [imageError, setImageError] = useState(false);

  // ==========================================
  // ENABLE 3D ON ALL DEVICES
  // Desktop + Tablet + Mobile
  // ==========================================

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );

    const update = () => {
      let supported = false;

      if (mediaQuery.matches) {
        try {
          const canvas = document.createElement("canvas");

          const context = canvas.getContext("webgl2");

          supported = Boolean(context);

          context?.getExtension("WEBGL_lose_context")?.loseContext();
        } catch {
          supported = false;
        }
      }

      setEnable3D(supported);
    };

    update();

    mediaQuery.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-svh w-full items-center overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24 lg:min-h-dvh lg:pt-28"
    >
      {/* ==========================================
          BACKGROUND EFFECTS
      ========================================== */}

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-40 sm:opacity-50"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 -z-10 h-56 w-56 rounded-full bg-violet-600/20 blur-[100px] sm:h-80 sm:w-80 sm:blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]"
      />

      {/* ==========================================
          RESPONSIVE HERO GRID
      ========================================== */}

      <div className="section-container grid w-full min-w-0 grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-0 xl:gap-x-16">
        {/* ==========================================
            1. INTRODUCTION
        ========================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: false,
            amount: 0.1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
          className="order-1 min-w-0 text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left"
        >
          {/* AVAILABILITY BADGE */}

          {personal.availableForWork && (
            <div className="mb-6 hidden max-w-full items-center gap-3 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300 lg:inline-flex">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60 motion-reduce:animate-none" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>
              Available for Opportunities
            </div>
          )}

          {/* GREETING */}

          <p className="mb-2 text-base font-medium text-slate-400 sm:text-lg lg:mb-3">
            Hello, I&apos;m
          </p>

          {/* PERSONAL NAME */}

          <h1 className="wrap-break-word text-[clamp(2.2rem,7vw,4.5rem)] leading-[1.12] font-bold tracking-tight text-white">
            {personal.name}

            <span className="text-primary">.</span>
          </h1>

          {/* ==========================================
              RESPONSIVE TYPING ANIMATION
          ========================================== */}

          <div className="gradient-text mt-3 min-h-[2.8em] w-full max-w-full wrap-break-word text-[clamp(1.2rem,5vw,1.8rem)] leading-snug font-bold lg:mt-4 lg:text-[clamp(1.25rem,4vw,2.25rem)]">
            <TypingText words={personal.roles} />
          </div>

          {/* DESCRIPTION - DESKTOP */}

          <p className="hidden max-w-xl text-base leading-7 text-slate-400 lg:block lg:text-lg lg:leading-8">
            {personal.description}
          </p>
        </motion.div>

        {/* ==========================================
            2. PROFILE PHOTO + THREE.JS ANIMATION
        ========================================== */}

        <motion.div
          ref={sceneRef}
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.9,
                }
          }
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: false,
            amount: 0.1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease: "easeOut",
          }}
          className="relative order-2 mx-auto flex aspect-square w-full min-w-0 max-w-[290px] items-center justify-center min-[400px]:max-w-[340px] sm:max-w-[420px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[500px] xl:max-w-[580px]"
        >
          {/* ==========================================
              CENTRAL PURPLE GLOW
          ========================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[65%] w-[65%] rounded-full bg-violet-600/25 blur-[60px] sm:blur-[90px]"
          />

          {/* OUTER ORBITAL RING */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute aspect-square w-[90%] rounded-full border border-cyan-500/20"
          />

          {/* ROTATING ORBITAL RING */}

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute aspect-square w-[80%] rounded-full border border-dashed border-violet-500/50 ${
              isSceneInView && !reducedMotion ? "animate-rotate-slow" : ""
            }`}
          />

          {/* INNER ORBITAL RING */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute aspect-square w-[69%] rounded-full border border-violet-500/15"
          />

          {/* ==========================================
              ACTUAL THREE.JS 3D SCENE

              SAME FOR:
              Desktop
              Tablet
              Mobile
          ========================================== */}

          {enable3D && !reducedMotion && (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 h-full w-full touch-pan-y"
            >
              <HeroScene active={isSceneInView} />
            </div>
          )}

          {/* ==========================================
              PROFILE PHOTO
          ========================================== */}

          <div className="pointer-events-none relative z-20 aspect-square w-[54%] max-w-[290px] rounded-full bg-linear-to-br from-violet-500 via-purple-700 to-cyan-400 p-[3px] shadow-[0_0_50px_rgba(139,92,246,0.35)] sm:shadow-[0_0_70px_rgba(139,92,246,0.35)]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#151126]">
              {!imageError && personal.profileImage ? (
                <Image
                  src={personal.profileImage}
                  alt={personal.name}
                  fill
                  priority
                  sizes="(max-width: 399px) 157px, (max-width: 639px) 184px, (max-width: 1023px) 227px, 290px"
                  onError={() => setImageError(true)}
                  className="object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <UserRound
                    strokeWidth={1}
                    className="h-[55%] w-[55%] text-violet-300/60"
                  />
                </div>
              )}
            </div>
          </div>

          {/* ==========================================
              FLOATING TECHNOLOGY CARDS
          ========================================== */}

          {technologies.map((technology) => {
            const Icon = technology.icon;

            return (
              <motion.div
                key={technology.name}
                animate={
                  reducedMotion || !isSceneInView ? { y: 0 } : { y: [0, -8, 0] }
                }
                transition={{
                  duration: 4,

                  delay: reducedMotion || !isSceneInView ? 0 : technology.delay,

                  repeat: reducedMotion || !isSceneInView ? 0 : Infinity,

                  ease: "easeInOut",
                }}
                className={`pointer-events-none absolute z-30 flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#151126]/90 px-2 py-2 shadow-xl backdrop-blur-md sm:gap-2 sm:px-3 sm:py-2.5 lg:px-4 lg:py-3 ${technology.position}`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 sm:h-5 sm:w-5 ${technology.color}`}
                />

                <span className="whitespace-nowrap text-[10px] font-medium text-white sm:text-xs lg:text-sm">
                  {technology.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ==========================================
            3. ACTION BUTTONS + SOCIAL LINKS
        ========================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: false,
            amount: 0.1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
          className="order-3 w-full min-w-0 text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left"
        >
          {/* ACTION BUTTONS */}

          <div className="mx-auto grid w-full max-w-md grid-cols-1 gap-3 min-[400px]:grid-cols-2 lg:mx-0 lg:mt-8 lg:max-w-none lg:flex lg:flex-wrap lg:gap-4">
            {/* EXPLORE MY WORK */}

            <div className="min-w-0 lg:w-auto">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                magnetic
                fullWidth
                icon={<ArrowUpRight size={18} className="shrink-0" />}
                iconPosition="right"
              >
                Explore My Work
              </Button>
            </div>

            {/* DOWNLOAD CV */}

            <div className="min-w-0 lg:w-auto">
              <Button
                href={personal.resume}
                variant="secondary"
                size="lg"
                magnetic
                fullWidth
                download="Altaf_Ansari_Resume.pdf"
                icon={<Download size={18} className="shrink-0" />}
                iconPosition="left"
              >
                Download CV
              </Button>
            </div>
          </div>

          {/* ==========================================
              SOCIAL MEDIA LINKS
          ========================================== */}

          {(personal.socials.github || personal.socials.linkedin) && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4 lg:mt-8 lg:justify-start">
              {/* GITHUB */}

              {personal.socials.github && (
                <motion.a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          y: -5,
                          scale: 1.1,
                        }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : {
                          scale: 0.95,
                        }
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-violet-500 hover:text-violet-400 sm:h-12 sm:w-12"
                >
                  <Github size={21} />
                </motion.a>
              )}

              {/* LINKEDIN */}

              {personal.socials.linkedin && (
                <motion.a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          y: -5,
                          scale: 1.1,
                        }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : {
                          scale: 0.95,
                        }
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-cyan-500 hover:text-cyan-400 sm:h-12 sm:w-12"
                >
                  <Linkedin size={21} />
                </motion.a>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* ==========================================
          SCROLL INDICATOR
      ========================================== */}

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={reducedMotion || !isInView ? { y: 0 } : { y: [0, 6, 0] }}
        transition={{
          duration: 2,
          repeat: reducedMotion || !isInView ? 0 : Infinity,
        }}
        className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 whitespace-nowrap text-slate-500 transition-colors hover:text-violet-400 sm:bottom-5"
      >
        <span className="text-[9px] tracking-[2px] uppercase sm:text-[10px] sm:tracking-[3px]">
          Scroll to explore
        </span>

        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}
