"use client";

import { useState } from "react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

import { skills, skillCategories, type SkillCategory } from "@/data/skills";

import SectionHeading from "@/components/common/SectionHeading";

import SkillCard from "@/components/common/SkillCard";

import Reveal from "@/components/animations/Reveal";

// ==========================================
// CATEGORY ICONS
// ==========================================

const categoryIcons = {
  "All Skills": LayoutGrid,
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  "AI / ML": BrainCircuit,
  Tools: Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] =
    useState<SkillCategory>("All Skills");

  const reducedMotion = useReducedMotion();

  // ==========================================
  // FILTER SKILLS
  // ==========================================

  const filteredSkills =
    activeCategory === "All Skills"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="section-padding relative isolate w-full min-w-0 overflow-hidden border-t border-white/5"
    >
      {/* ==========================================
          BACKGROUND EFFECTS
      ========================================== */}

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 -z-10 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div className="section-container w-full min-w-0">
        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <SectionHeading
          number="02"
          subtitle="My Tech Stack"
          title="Technical"
          highlight="Skills"
          description="Technologies, frameworks and tools I work with and continuously explore."
        />

        {/* ==========================================
            RESPONSIVE CATEGORY FILTERS
        ========================================== */}

        <Reveal
          direction="up"
          delay={0.1}
          once={false}
          className="w-full min-w-0"
        >
          <div
            role="group"
            aria-label="Filter technical skills"
            className="mx-auto mb-6 grid w-full max-w-lg grid-cols-2 gap-2 min-[400px]:grid-cols-3 sm:mb-10 sm:max-w-none sm:flex sm:flex-wrap sm:justify-center sm:gap-3 lg:mb-12"
          >
            {skillCategories.map((category) => {
              const Icon = categoryIcons[category];

              const isActive = activeCategory === category;

              return (
                <motion.button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  className={`relative flex min-h-11 w-full min-w-0 cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors duration-300 sm:w-auto sm:gap-2 sm:rounded-full sm:px-5 sm:py-3 sm:text-sm lg:px-6 ${
                    isActive
                      ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                      : "border-white/10 bg-white/5 text-slate-400 hover:border-violet-500/40 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />

                  <span className="min-w-0 wrap-break-word">{category}</span>
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* ==========================================
            SKILLS COUNT
        ========================================== */}

        <div className="mb-4 flex min-w-0 flex-wrap items-center justify-between gap-2 sm:mb-6">
          <p aria-live="polite" className="text-xs text-slate-400 sm:text-sm">
            Showing{" "}
            <span className="font-semibold text-violet-400">
              {filteredSkills.length}
            </span>{" "}
            technologies
          </p>

          <div className="hidden items-center gap-2 text-xs text-slate-500 lg:flex [@media(pointer:coarse)]:hidden">
            <Sparkles size={15} className="text-violet-400" />
            Hover to explore
          </div>
        </div>

        {/* ==========================================
            RESPONSIVE SKILLS GRID
        ========================================== */}

        <motion.div
          layout={!reducedMotion}
          className="relative grid w-full min-w-0 grid-cols-2 items-stretch gap-2.5 min-[400px]:gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:gap-5 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout={!reducedMotion}
                initial={
                  reducedMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.95,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: reducedMotion ? 1 : 0.95,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.25,
                }}
                className="h-full w-full min-w-0"
              >
                <Reveal
                  direction="up"
                  delay={(index % 5) * 0.05}
                  once={false}
                  className="h-full w-full min-w-0"
                >
                  <SkillCard skill={skill} />
                </Reveal>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ==========================================
            EMPTY STATE
        ========================================== */}

        {filteredSkills.length === 0 && (
          <div className="glass-card py-12 text-center">
            <Code2 size={35} className="mx-auto mb-4 text-violet-400" />

            <h3 className="text-lg font-semibold text-white">
              No skills found
            </h3>

            <button
              type="button"
              onClick={() => setActiveCategory("All Skills")}
              className="mt-4 cursor-pointer rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white"
            >
              Show All Skills
            </button>
          </div>
        )}

        {/* ==========================================
            RESPONSIVE LEARNING MESSAGE
        ========================================== */}

        <Reveal
          direction="up"
          delay={0.2}
          once={false}
          className="w-full min-w-0"
        >
          <div className="glass-card mx-auto mt-8 flex w-full min-w-0 max-w-3xl flex-col items-center gap-3 border-violet-500/20 p-4 text-center sm:mt-12 sm:flex-row sm:gap-5 sm:p-6 sm:text-left lg:mt-14 lg:p-8">
            {/* Learning Icon */}

            <motion.div
              animate={reducedMotion ? { y: 0 } : { y: [0, -4, 0] }}
              transition={{
                duration: 3,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-500/15 bg-violet-500/15 sm:h-14 sm:w-14"
            >
              <BrainCircuit className="h-6 w-6 text-violet-400 sm:h-7 sm:w-7" />
            </motion.div>

            {/* Learning Information */}

            <div className="min-w-0 flex-1">
              <h3 className="wrap-break-word text-base leading-snug font-semibold text-white sm:text-lg lg:text-xl">
                Always Learning, Always Growing
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm sm:leading-7">
                Currently expanding my knowledge in Artificial Intelligence,
                Machine Learning, Generative AI and advanced web development.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
