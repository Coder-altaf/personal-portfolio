"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  MapPin,
  CheckCircle2,
  Code2,
  TrendingUp,
  Sparkles,
} from "lucide-react";

import { experiences } from "@/data/experience";

import Reveal from "@/components/animations/Reveal";

import SectionHeading from "@/components/common/SectionHeading";

export default function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="section-padding relative isolate w-full min-w-0 overflow-hidden border-t border-white/5"
    >
      {/* ==========================================
          BACKGROUND EFFECTS
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-20 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div className="section-container w-full min-w-0">
        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <SectionHeading
          number="03"
          subtitle="My Professional Journey"
          title="Work"
          highlight="Experience"
          description="Building real-world solutions, gaining practical experience and growing as a software developer."
        />

        {/* ==========================================
            RESPONSIVE TIMELINE
        ========================================== */}

        <div className="relative mx-auto w-full min-w-0 max-w-5xl">
          {/* Vertical Timeline — Tablet and Desktop */}

          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[23px] hidden w-[2px] bg-white/10 md:block lg:left-[27px]"
          >
            <motion.div
              initial={{
                scaleY: reducedMotion ? 1 : 0,
              }}
              whileInView={{
                scaleY: 1,
              }}
              viewport={{
                once: false,
                amount: "some",
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.2,
                ease: "easeInOut",
              }}
              className="h-full w-full origin-top bg-linear-to-b from-violet-500 via-purple-500 to-cyan-400"
            />
          </div>

          {/* ==========================================
              EXPERIENCE ITEMS
          ========================================== */}

          <div className="space-y-5 sm:space-y-8 lg:space-y-10">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                className="relative w-full min-w-0 md:pl-16 lg:pl-20"
              >
                {/* Timeline Icon */}

                <motion.div
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    scale: reducedMotion ? 1 : 0,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.5,
                    delay: reducedMotion ? 0 : 0.1,
                  }}
                  className="absolute top-7 left-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-violet-400/50 bg-violet-600 shadow-lg shadow-violet-600/30 md:flex lg:h-14 lg:w-14"
                >
                  <BriefcaseBusiness size={22} className="text-white" />
                </motion.div>

                {/* ==========================================
                    EXPERIENCE CARD
                ========================================== */}

                <Reveal
                  direction="up"
                  delay={(index % 3) * 0.1}
                  once={false}
                  className="w-full min-w-0"
                >
                  <motion.article
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    transition={{
                      type: "spring",
                      stiffness: 180,
                      damping: 22,
                    }}
                    className="glass-card group relative w-full min-w-0 overflow-hidden p-4 transition-colors duration-300 hover:border-violet-500/40 sm:p-6 lg:p-8"
                  >
                    {/* Card Background Glow */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-violet-500/10 blur-[80px] sm:h-56 sm:w-56"
                    />

                    {/* Top Gradient Border */}

                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-500/70 to-transparent" />

                    {/* ==========================================
                        COMPANY HEADER
                    ========================================== */}

                    <div className="relative flex min-w-0 flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                        {/* Company Icon */}

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 sm:h-16 sm:w-16 sm:rounded-2xl">
                          <Building2 className="h-6 w-6 text-violet-400 sm:h-8 sm:w-8" />
                        </div>

                        {/* Role and Company */}

                        <div className="min-w-0 flex-1">
                          <h3 className="wrap-break-word text-lg leading-tight font-bold text-white sm:text-xl lg:text-2xl">
                            {experience.role}
                          </h3>

                          <p className="mt-1.5 wrap-break-word text-xs font-medium text-violet-400 sm:mt-2 sm:text-base">
                            {experience.company}
                          </p>

                          <span className="mt-2 inline-block wrap-break-word text-xs text-slate-500">
                            {experience.employmentType}
                          </span>
                        </div>
                      </div>

                      {/* ==========================================
                          CURRENT WORK STATUS
                      ========================================== */}

                      {experience.current && (
                        <div className="inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-400 sm:text-xs">
                          <span className="relative flex h-2 w-2 shrink-0">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />

                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                          </span>
                          Currently Working
                        </div>
                      )}
                    </div>

                    {/* ==========================================
                        DATE AND LOCATION
                    ========================================== */}

                    <div className="mt-4 grid min-w-0 grid-cols-1 gap-3 border-b border-white/10 pb-4 sm:mt-6 sm:grid-cols-2 sm:gap-4 sm:pb-6">
                      {/* Date */}

                      <div className="flex min-w-0 items-start gap-2 text-xs text-slate-400 sm:text-sm">
                        <CalendarDays
                          size={17}
                          className="mt-0.5 shrink-0 text-violet-400"
                        />

                        <span className="min-w-0 wrap-break-word leading-relaxed">
                          {experience.startDate}
                          {" – "}
                          {experience.endDate}
                        </span>
                      </div>

                      {/* Location */}

                      <div className="flex min-w-0 items-start gap-2 text-xs text-slate-400 sm:text-sm">
                        <MapPin
                          size={17}
                          className="mt-0.5 shrink-0 text-cyan-400"
                        />

                        <span className="min-w-0 wrap-break-word leading-relaxed">
                          {experience.location}
                        </span>
                      </div>
                    </div>

                    {/* ==========================================
                        EXPERIENCE DESCRIPTION
                    ========================================== */}

                    <p className="mt-4 wrap-break-word text-sm leading-relaxed text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
                      {experience.description}
                    </p>

                    {/* ==========================================
                        KEY RESPONSIBILITIES
                    ========================================== */}

                    <div className="mt-6 sm:mt-8">
                      <div className="mb-4 flex min-w-0 items-center gap-2.5 sm:mb-5 sm:gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
                          <BriefcaseBusiness
                            size={18}
                            className="text-violet-400"
                          />
                        </div>

                        <h4 className="min-w-0 wrap-break-word text-base font-semibold text-white sm:text-lg">
                          Key Responsibilities
                        </h4>
                      </div>

                      {/* Responsibility List */}

                      <div className="space-y-3 sm:space-y-4">
                        {experience.responsibilities.map(
                          (responsibility, itemIndex) => (
                            <motion.div
                              key={`${itemIndex}-${responsibility}`}
                              initial={{
                                opacity: reducedMotion ? 1 : 0,
                                y: reducedMotion ? 0 : 12,
                              }}
                              whileInView={{
                                opacity: 1,
                                y: 0,
                              }}
                              viewport={{
                                once: false,
                                amount: 0.2,
                              }}
                              transition={{
                                duration: reducedMotion ? 0 : 0.4,
                                delay: reducedMotion
                                  ? 0
                                  : (itemIndex % 4) * 0.05,
                              }}
                              className="flex min-w-0 items-start gap-2.5 sm:gap-3"
                            >
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400 sm:h-[18px] sm:w-[18px]" />

                              <p className="min-w-0 flex-1 wrap-break-word text-sm leading-relaxed text-slate-400 sm:text-base sm:leading-7">
                                {responsibility}
                              </p>
                            </motion.div>
                          ),
                        )}
                      </div>
                    </div>

                    {/* ==========================================
                        TECHNOLOGIES USED
                    ========================================== */}

                    <div className="mt-6 border-t border-white/10 pt-5 sm:mt-8 sm:pt-7">
                      <div className="mb-4 flex min-w-0 items-center gap-2.5 sm:mb-5 sm:gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10">
                          <Code2 size={18} className="text-cyan-400" />
                        </div>

                        <h4 className="min-w-0 wrap-break-word text-base font-semibold text-white sm:text-lg">
                          Technologies Used
                        </h4>
                      </div>

                      {/* Responsive Technology Badges */}

                      <div className="flex min-w-0 flex-wrap gap-2 sm:gap-2.5">
                        {experience.technologies.map(
                          (technology, techIndex) => (
                            <motion.span
                              key={technology}
                              initial={{
                                opacity: reducedMotion ? 1 : 0,
                                scale: reducedMotion ? 1 : 0.9,
                              }}
                              whileInView={{
                                opacity: 1,
                                scale: 1,
                              }}
                              viewport={{
                                once: false,
                                amount: 0.2,
                              }}
                              whileHover={
                                reducedMotion
                                  ? undefined
                                  : {
                                      y: -2,
                                      scale: 1.03,
                                    }
                              }
                              transition={{
                                duration: reducedMotion ? 0 : 0.3,
                                delay: reducedMotion
                                  ? 0
                                  : (techIndex % 5) * 0.04,
                              }}
                              className="max-w-full cursor-default wrap-anywhere rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-1.5 text-[11px] font-medium text-violet-300 transition-colors hover:border-violet-500/50 hover:bg-violet-500/20 sm:px-3.5 sm:py-2 sm:text-xs"
                            >
                              {technology}
                            </motion.span>
                          ),
                        )}
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              </div>
            ))}
          </div>

          {/* ==========================================
              TIMELINE ENDING POINT
          ========================================== */}

          <div className="relative mt-6 flex items-center justify-center gap-2 md:justify-start md:pl-16 lg:mt-8 lg:pl-20">
            <div className="h-3 w-3 shrink-0 rounded-full border-2 border-cyan-300 bg-cyan-500 shadow-lg shadow-cyan-500/50 md:absolute md:left-[18px] lg:left-[22px]" />

            <span className="font-mono text-[11px] text-cyan-400 sm:text-xs">
              Journey Continues...
            </span>
          </div>
        </div>

        {/* ==========================================
            PROFESSIONAL GROWTH CARD
        ========================================== */}

        <Reveal
          direction="up"
          delay={0.15}
          once={false}
          className="w-full min-w-0"
        >
          <div className="glass-card relative mx-auto mt-8 flex w-full min-w-0 max-w-3xl flex-col items-center gap-4 overflow-hidden border-violet-500/20 p-4 text-center sm:mt-12 sm:flex-row sm:gap-5 sm:p-6 sm:text-left lg:mt-16 lg:p-8">
            {/* Background Glow */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-violet-500/10 blur-[70px]"
            />

            {/* Growth Icon */}

            <motion.div
              initial={{ y: 0 }}
              whileInView={reducedMotion ? { y: 0 } : { y: [0, -5, 0] }}
              viewport={{
                once: false,
                amount: 0.2,
              }}
              transition={{
                duration: reducedMotion ? 0 : 3,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 sm:h-16 sm:w-16"
            >
              <TrendingUp className="h-6 w-6 text-violet-400 sm:h-8 sm:w-8" />
            </motion.div>

            {/* Growth Information */}

            <div className="relative min-w-0 flex-1">
              <h3 className="flex flex-wrap items-center justify-center gap-2 text-base leading-snug font-semibold text-white sm:justify-start sm:text-lg lg:text-xl">
                Continuously Growing
                <Sparkles size={17} className="shrink-0 text-violet-400" />
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:leading-7">
                Every project is an opportunity to learn, improve and create
                better digital experiences. I am continuously expanding my
                technical knowledge and professional skills.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
