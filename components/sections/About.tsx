"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  Layers3,
  BrainCircuit,
  ArrowUpRight,
  Terminal,
  CheckCircle2,
} from "lucide-react";

import { personal } from "@/data/personal";

import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

// ==========================================
// HIGHLIGHT CARDS
// ==========================================

const highlights = [
  {
    icon: Code2,
    title: "Full Stack",
    description: "Web Development",
    color: "text-violet-400",
    background: "bg-violet-500/10",
  },
  {
    icon: Layers3,
    title: "Modern UI",
    description: "Responsive Design",
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
  },
  {
    icon: BrainCircuit,
    title: "AI / ML",
    description: "Exploring & Learning",
    color: "text-pink-400",
    background: "bg-pink-500/10",
  },
];

// ==========================================
// STRENGTHS
// ==========================================

const strengths = [
  "Clean and maintainable code",
  "Responsive and modern UI",
  "REST API integration",
  "Performance-focused development",
  "Continuous learning",
  "Problem-solving mindset",
];

export default function About() {
  const reducedMotion = useReducedMotion();

  const information = [
    {
      icon: GraduationCap,
      label: "Education",
      value: personal.education,
    },
    {
      icon: BriefcaseBusiness,
      label: "Profession",
      value: personal.profession,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personal.location,
    },
  ];

  return (
    <section
      id="about"
      className="section-padding relative isolate w-full min-w-0 overflow-hidden border-t border-white/5"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 -z-10 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-56 w-56 rounded-full bg-cyan-500/5 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div className="section-container w-full min-w-0">
        {/* SECTION HEADING */}

        <SectionHeading
          number="01"
          subtitle="Get To Know Me"
          title="About"
          highlight="Me"
          description="A little about who I am, what I do, and what inspires me."
        />

        {/* RESPONSIVE MAIN GRID */}

        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* ==========================================
              INTRODUCTION
          ========================================== */}

          <Reveal
            direction="up"
            delay={0.1}
            once={false}
            className="w-full min-w-0 lg:order-2"
          >
            <div className="w-full min-w-0">
              {/* Introduction Heading */}

              <h3 className="wrap-break-word text-center text-[clamp(1.6rem,4vw,2.5rem)] leading-tight font-bold text-white lg:text-left">
                Turning ideas into{" "}
                <span className="gradient-text">digital reality.</span>
              </h3>

              {/* Description */}

              <p className="mt-4 wrap-break-word text-center text-sm leading-relaxed text-slate-400 sm:mt-6 sm:text-base sm:leading-8 lg:text-left">
                {personal.about}
              </p>

              <p className="mt-3 text-center text-sm leading-relaxed text-slate-400 sm:mt-4 sm:text-base sm:leading-8 lg:text-left">
                My focus is on creating scalable, user-friendly applications
                using modern frontend and backend technologies. I am also
                exploring Artificial Intelligence and Machine Learning to expand
                my technical capabilities.
              </p>

              {/* ==========================================
                  PERSONAL INFORMATION
              ========================================== */}

              <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-3 sm:mt-8 sm:gap-4">
                {information.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal
                      key={item.label}
                      direction="up"
                      delay={index * 0.06}
                      once={false}
                      className="min-w-0"
                    >
                      <div className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3 transition-colors hover:border-violet-500/30 sm:gap-4 sm:p-4">
                        {/* Information Icon */}

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 sm:h-12 sm:w-12">
                          <Icon className="h-5 w-5 text-violet-400 sm:h-[22px] sm:w-[22px]" />
                        </div>

                        {/* Information Text */}

                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-slate-500 sm:text-xs">
                            {item.label}
                          </p>

                          <p className="mt-1 wrap-anywhere text-sm leading-relaxed font-medium text-slate-200 sm:text-base">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              {/* ==========================================
                  STRENGTHS
              ========================================== */}

              <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mt-8 sm:gap-4">
                {strengths.map((strength, index) => (
                  <Reveal
                    key={strength}
                    direction="up"
                    delay={(index % 3) * 0.05}
                    once={false}
                    className="min-w-0"
                  >
                    <div className="flex min-w-0 items-start gap-2 text-sm text-slate-400">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-cyan-400"
                      />

                      <span className="min-w-0 wrap-break-word leading-relaxed">
                        {strength}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* ==========================================
                  REUSABLE MAGNETIC CONTACT BUTTON
              ========================================== */}

              <div className="mt-6 flex w-full justify-center sm:mt-8 lg:justify-start">
                <div className="w-full min-w-0 sm:w-auto">
                  <Button
                    href="#contact"
                    variant="outline"
                    size="lg"
                    magnetic
                    fullWidth
                    icon={<ArrowUpRight size={18} className="shrink-0" />}
                    iconPosition="right"
                    className="bg-violet-500/10 hover:bg-violet-600 hover:text-white sm:rounded-full"
                  >
                    Let&apos;s Connect
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ==========================================
              DEVELOPER CODE EDITOR
          ========================================== */}

          <Reveal
            direction="up"
            delay={0.15}
            once={false}
            className="w-full min-w-0 lg:order-1"
          >
            <motion.div
              whileHover={
                reducedMotion
                  ? undefined
                  : {
                      y: -4,
                      rotateX: 2,
                      rotateY: -2,
                    }
              }
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
              }}
              className="relative mx-auto w-full min-w-0 max-w-xl"
            >
              {/* Card Glow */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-3xl bg-linear-to-r from-violet-600/15 to-cyan-500/10 blur-xl sm:-inset-2"
              />

              {/* CODE EDITOR CARD */}

              <div className="glass-card relative w-full min-w-0 overflow-hidden border-violet-500/20">
                {/* ==========================================
                    EDITOR HEADER
                ========================================== */}

                <div className="flex min-w-0 items-center justify-between gap-3 border-b border-white/10 bg-white/5 px-3 py-3 sm:px-5 sm:py-4">
                  {/* Window Controls */}

                  <div className="flex shrink-0 gap-1.5 sm:gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400 sm:h-3 sm:w-3" />

                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400 sm:h-3 sm:w-3" />

                    <span className="h-2.5 w-2.5 rounded-full bg-green-400 sm:h-3 sm:w-3" />
                  </div>

                  {/* File Name */}

                  <div className="flex min-w-0 items-center gap-2 text-[11px] text-slate-400 sm:text-xs">
                    <Terminal size={15} className="shrink-0" />

                    <span className="truncate">developer.ts</span>
                  </div>
                </div>

                {/* ==========================================
                    RESPONSIVE CODE CONTENT
                ========================================== */}

                <div className="w-full min-w-0 wrap-anywhere p-3 font-mono text-[11px] leading-6 min-[375px]:p-4 min-[375px]:text-xs sm:p-6 sm:text-sm sm:leading-8 xl:p-8 xl:leading-9">
                  {/* Comment */}

                  <div className="text-slate-500">{"// A little about me"}</div>

                  {/* Object Declaration */}

                  <div className="mt-2 sm:mt-3">
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-cyan-300">developer</span>{" "}
                    <span className="text-white">= {"{"}</span>
                  </div>

                  {/* Name */}

                  <div className="pl-3 sm:pl-5">
                    <span className="text-sky-300">name:</span>{" "}
                    <span className="text-green-300">
                      &quot;{personal.name}&quot;
                    </span>
                    ,
                  </div>

                  {/* Role */}

                  <div className="pl-3 sm:pl-5">
                    <span className="text-sky-300">role:</span>{" "}
                    <span className="text-green-300">
                      &quot;{personal.profession}&quot;
                    </span>
                    ,
                  </div>

                  {/* Education */}

                  <div className="pl-3 sm:pl-5">
                    <span className="text-sky-300">education:</span>{" "}
                    <span className="text-green-300">&quot;B.Sc. IT&quot;</span>
                    ,
                  </div>

                  {/* Skills */}

                  <div className="pl-3 sm:pl-5">
                    <span className="text-sky-300">skills:</span>{" "}
                    <span className="text-yellow-300">[</span>
                  </div>

                  {[
                    "React.js",
                    "Next.js",
                    "TypeScript",
                    "Laravel",
                    "MySQL",
                  ].map((skill) => (
                    <div key={skill} className="pl-6 text-green-300 sm:pl-10">
                      &quot;{skill}&quot;,
                    </div>
                  ))}

                  <div className="pl-3 text-yellow-300 sm:pl-5">],</div>

                  {/* Passion */}

                  <div className="pl-3 sm:pl-5">
                    <span className="text-sky-300">passionate:</span>{" "}
                    <span className="text-orange-300">true</span>,
                  </div>

                  {/* Learning */}

                  <div className="pl-3 sm:pl-5">
                    <span className="text-sky-300">learning:</span>{" "}
                    <span className="text-orange-300">true</span>,
                  </div>

                  {/* Closing Object */}

                  <div className="text-white">{"};"}</div>

                  {/* Closing Comment */}

                  <div className="mt-2 text-slate-500 sm:mt-3">
                    {"// Always ready to build something new"}
                  </div>
                </div>

                {/* ==========================================
                    EDITOR FOOTER
                ========================================== */}

                <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-violet-500/5 px-3 py-2.5 text-[10px] text-slate-500 sm:px-5 sm:py-3 sm:text-xs">
                  <span>TypeScript</span>

                  <span className="flex items-center gap-2 text-green-400">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />

                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                    </span>
                    Ready to Code
                  </span>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* ==========================================
            RESPONSIVE HIGHLIGHT CARDS
        ========================================== */}

        <div className="mt-8 grid w-full min-w-0 grid-cols-1 items-stretch gap-3 min-[480px]:grid-cols-2 sm:mt-12 sm:gap-5 md:grid-cols-3 lg:mt-16">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                direction="up"
                delay={index * 0.08}
                once={false}
                className="h-full w-full min-w-0"
              >
                <motion.div
                  whileHover={reducedMotion ? undefined : { y: -5 }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 22,
                  }}
                  className="glass-card group flex h-full w-full min-w-0 items-center gap-4 p-4 transition-colors hover:border-violet-500/40 min-[480px]:flex-col min-[480px]:justify-center min-[480px]:text-center sm:p-6 lg:p-7"
                >
                  {/* Highlight Icon */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-16 sm:w-16 sm:rounded-2xl ${item.background}`}
                  >
                    <Icon
                      className={`h-6 w-6 sm:h-[30px] sm:w-[30px] ${item.color}`}
                    />
                  </div>

                  {/* Highlight Information */}

                  <div className="min-w-0">
                    <h4 className="wrap-break-word text-base font-bold text-white sm:text-xl">
                      {item.title}
                    </h4>

                    <p className="mt-1 wrap-break-word text-xs leading-relaxed text-slate-400 sm:mt-2 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
