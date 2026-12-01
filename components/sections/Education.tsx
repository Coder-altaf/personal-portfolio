"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  GraduationCap,
  BookOpen,
  School,
  CalendarDays,
  MapPin,
  Award,
  Building2,
  Sparkles,
} from "lucide-react";

import { education } from "@/data/education";

import Reveal from "@/components/animations/Reveal";

import SectionHeading from "@/components/common/SectionHeading";

// ==========================================
// EDUCATION ICONS
// ==========================================

const educationIcons = {
  graduation: GraduationCap,
  book: BookOpen,
  school: School,
};

export default function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="section-padding relative isolate w-full min-w-0 overflow-hidden border-t border-white/5"
    >
      {/* ==========================================
          BACKGROUND EFFECTS
      ========================================== */}

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-15"
      />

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
          number="05"
          subtitle="Academic Journey"
          title="My"
          highlight="Education"
          description="Building a strong academic foundation in technology, programming and software development."
        />

        {/* ==========================================
            RESPONSIVE EDUCATION TIMELINE
        ========================================== */}

        <div className="relative mx-auto w-full min-w-0 max-w-5xl">
          {/* Timeline Line */}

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
                duration: reducedMotion ? 0 : 1.5,
                ease: "easeInOut",
              }}
              className="h-full w-full origin-top bg-linear-to-b from-violet-500 via-cyan-400 to-blue-500"
            />
          </div>

          {/* ==========================================
              EDUCATION CARDS
          ========================================== */}

          <div className="space-y-5 sm:space-y-8 lg:space-y-10">
            {education.map((item, index) => {
              const Icon = educationIcons[item.icon];

              const duration = [item.startYear, item.endYear]
                .filter(Boolean)
                .join(" – ");

              return (
                <div
                  key={item.id}
                  className="relative w-full min-w-0 md:pl-16 lg:pl-20"
                >
                  {/* ==========================================
                      TIMELINE ICON
                  ========================================== */}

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
                    }}
                    className="absolute top-7 left-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border md:flex lg:h-14 lg:w-14"
                    style={{
                      backgroundColor: "#11111e",
                      borderColor: item.color,
                      color: item.color,
                      boxShadow: `0 0 25px ${item.color}30`,
                    }}
                  >
                    <Icon size={23} />
                  </motion.div>

                  {/* ==========================================
                      EDUCATION CARD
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
                      {/* Card Glow */}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full blur-[70px] sm:h-56 sm:w-56 sm:blur-[80px]"
                        style={{
                          backgroundColor: `${item.color}15`,
                        }}
                      />

                      {/* Top Gradient Line */}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                        }}
                      />

                      {/* ==========================================
                          RESPONSIVE CARD HEADER
                      ========================================== */}

                      <div className="relative flex min-w-0 flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                          {/* Education Icon */}

                          <div
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border sm:h-16 sm:w-16 sm:rounded-2xl"
                            style={{
                              color: item.color,
                              backgroundColor: `${item.color}15`,
                              borderColor: `${item.color}30`,
                            }}
                          >
                            <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                          </div>

                          {/* Education Information */}

                          <div className="min-w-0 flex-1">
                            <p
                              className="mb-1.5 wrap-break-word text-[10px] font-semibold tracking-wider uppercase sm:mb-2 sm:text-xs sm:tracking-widest"
                              style={{
                                color: item.color,
                              }}
                            >
                              Academic Qualification
                            </p>

                            {/* Degree */}

                            <h3 className="wrap-break-word text-lg leading-tight font-bold text-white sm:text-xl lg:text-2xl">
                              {item.degree}
                            </h3>

                            {/* Institution */}

                            {item.institution && (
                              <p className="mt-1.5 wrap-break-word text-sm font-medium text-violet-400 sm:mt-2 sm:text-base">
                                {item.institution}
                              </p>
                            )}

                            {/* University */}

                            {item.university && (
                              <div className="mt-2 flex min-w-0 items-start gap-2 text-xs text-slate-400 sm:text-sm">
                                <Building2
                                  size={16}
                                  className="mt-0.5 shrink-0"
                                />

                                <span className="min-w-0 wrap-break-word leading-relaxed">
                                  {item.university}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* ==========================================
                            EDUCATION DURATION
                        ========================================== */}

                        {duration && (
                          <div
                            className="inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium sm:px-4 sm:py-2 sm:text-xs"
                            style={{
                              color: item.color,
                              backgroundColor: `${item.color}10`,
                              borderColor: `${item.color}25`,
                            }}
                          >
                            <CalendarDays size={15} className="shrink-0" />

                            <span className="min-w-0 wrap-break-word">
                              {duration}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* ==========================================
                          LOCATION AND GRADE
                      ========================================== */}

                      {(item.location || item.grade) && (
                        <div className="mt-4 grid min-w-0 grid-cols-1 gap-3 border-b border-white/10 pb-4 sm:mt-6 sm:grid-cols-2 sm:gap-4 sm:pb-6">
                          {/* Location */}

                          {item.location && (
                            <div className="flex min-w-0 items-start gap-2 text-xs text-slate-400 sm:text-sm">
                              <MapPin
                                size={17}
                                className="mt-0.5 shrink-0 text-cyan-400"
                              />

                              <span className="min-w-0 wrap-break-word leading-relaxed">
                                {item.location}
                              </span>
                            </div>
                          )}

                          {/* Grade */}

                          {item.grade && (
                            <div className="flex min-w-0 items-start gap-2 text-xs text-slate-400 sm:text-sm">
                              <Award
                                size={18}
                                className="mt-0.5 shrink-0 text-yellow-400"
                              />

                              <span className="min-w-0 wrap-break-word leading-relaxed">
                                {item.grade}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* ==========================================
                          EDUCATION DESCRIPTION
                      ========================================== */}

                      {item.description && (
                        <p className="relative mt-4 wrap-break-word text-sm leading-relaxed text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
                          {item.description}
                        </p>
                      )}

                      {/* ==========================================
                          AREAS OF STUDY
                      ========================================== */}

                      {item.subjects.length > 0 && (
                        <div className="mt-5 border-t border-white/10 pt-5 sm:mt-7 sm:pt-6">
                          <div className="mb-4 flex min-w-0 items-center gap-2.5 sm:mb-5 sm:gap-3">
                            <div
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                              style={{
                                backgroundColor: `${item.color}15`,
                              }}
                            >
                              <BookOpen
                                size={19}
                                style={{
                                  color: item.color,
                                }}
                              />
                            </div>

                            <h4 className="min-w-0 wrap-break-word text-base font-semibold text-white sm:text-lg">
                              Areas of Study
                            </h4>
                          </div>

                          {/* Responsive Subject Badges */}

                          <div className="flex min-w-0 flex-wrap gap-2 sm:gap-2.5">
                            {item.subjects.map((subject, subjectIndex) => (
                              <motion.span
                                key={subject}
                                initial={{
                                  opacity: reducedMotion ? 1 : 0,
                                  y: reducedMotion ? 0 : 10,
                                }}
                                whileInView={{
                                  opacity: 1,
                                  y: 0,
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
                                  duration: reducedMotion ? 0 : 0.35,
                                  delay: reducedMotion
                                    ? 0
                                    : (subjectIndex % 4) * 0.05,
                                }}
                                className="max-w-full cursor-default wrap-anywhere rounded-full border px-2.5 py-1.5 text-[11px] font-medium sm:px-3.5 sm:py-2 sm:text-xs"
                                style={{
                                  color: item.color,
                                  backgroundColor: `${item.color}12`,
                                  borderColor: `${item.color}25`,
                                }}
                              >
                                {subject}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==========================================
            LIFELONG LEARNER CARD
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

            {/* Animated Graduation Icon */}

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
              <GraduationCap className="h-6 w-6 text-violet-400 sm:h-8 sm:w-8" />
            </motion.div>

            {/* Learner Information */}

            <div className="relative min-w-0 flex-1">
              <h3 className="flex flex-wrap items-center justify-center gap-2 text-base leading-snug font-semibold text-white sm:justify-start sm:text-lg lg:text-xl">
                Lifelong Learner
                <Sparkles size={17} className="shrink-0 text-violet-400" />
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:leading-7">
                Education is the foundation, but learning never stops. I
                continuously explore new technologies, improve my programming
                skills and expand my knowledge in software engineering and
                artificial intelligence.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
