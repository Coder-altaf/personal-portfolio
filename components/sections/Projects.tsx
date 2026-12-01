"use client";

import { useState } from "react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  LayoutGrid,
  Code2,
  Layers3,
  Terminal,
  ArrowUpRight,
  FolderCode,
  Globe,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import {
  projects,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

import { personal } from "@/data/personal";

import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import ProjectCard from "@/components/common/ProjectCard";
import ProjectModal from "@/components/common/ProjectModal";

// ==========================================
// CATEGORY ICONS
// ==========================================

const categoryIcons = {
  All: LayoutGrid,
  "Full Stack": Layers3,
  Frontend: Code2,
  Python: Terminal,
};

// ==========================================
// PROJECT STATISTICS
// ==========================================

const totalProjects = projects.length;

const deployedProjects = projects.filter((project) =>
  Boolean(project.liveUrl.trim()),
).length;

const pendingProjects = totalProjects - deployedProjects;

const projectStats = [
  {
    label: "Total Projects",
    value: totalProjects,
    icon: FolderCode,
    color: "text-violet-400",
    background: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    label: "Deployed",
    value: deployedProjects,
    icon: Globe,
    color: "text-green-400",
    background: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    label: "Deployment Pending",
    value: pendingProjects,
    icon: Clock,
    color: "text-amber-400",
    background: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
];

// ==========================================
// PROJECTS COMPONENT
// ==========================================

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const reducedMotion = useReducedMotion();

  // ==========================================
  // FILTER PROJECTS
  // ==========================================

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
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
        className="pointer-events-none absolute -left-32 top-40 -z-10 h-48 w-48 rounded-full bg-violet-600/10 blur-[100px] sm:h-80 sm:w-80"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-40 -z-10 h-48 w-48 rounded-full bg-cyan-500/10 blur-[100px] sm:h-80 sm:w-80"
      />

      <div className="section-container w-full min-w-0">
        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <SectionHeading
          number="04"
          subtitle="My Recent Work"
          title="Featured"
          highlight="Projects"
          description="Explore my collection of modern web applications, full-stack solutions and interactive projects."
        />

        {/* ==========================================
            COMPACT PROJECT STATISTICS
        ========================================== */}

        <div className="mx-auto mb-6 grid w-full max-w-3xl grid-cols-3 gap-1.5 sm:mb-8 sm:gap-3">
          {projectStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <Reveal
                key={stat.label}
                direction="up"
                delay={index * 0.08}
                once={false}
                className="h-full w-full min-w-0"
              >
                <motion.div
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  className={`flex h-full w-full min-w-0 flex-col items-center justify-center rounded-xl border bg-[#11111e]/80 px-1.5 py-3 text-center backdrop-blur-md sm:px-4 sm:py-4 ${stat.border}`}
                >
                  {/* Icon */}

                  <div
                    className={`mb-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${stat.background} ${stat.color}`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  {/* Number */}

                  <span
                    className={`text-xl leading-none font-bold tabular-nums sm:text-2xl lg:text-3xl ${stat.color}`}
                  >
                    {stat.value}
                  </span>

                  {/* Label */}

                  <p className="mt-1.5 w-full min-w-0 wrap-break-word text-[10px] leading-relaxed font-medium text-slate-400 sm:text-xs">
                    {stat.label}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* ==========================================
            COMPACT CATEGORY FILTERS
        ========================================== */}

        <Reveal
          direction="up"
          delay={0.1}
          once={false}
          className="w-full min-w-0"
        >
          <div
            role="group"
            aria-label="Filter projects"
            className="mx-auto mb-5 grid w-full max-w-2xl grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#11111e]/70 p-1.5 backdrop-blur-md sm:mb-7 sm:grid-cols-4 sm:gap-2 sm:p-2"
          >
            {projectCategories.map((category) => {
              const Icon = categoryIcons[category];

              const isActive = activeCategory === category;

              const categoryCount =
                category === "All"
                  ? totalProjects
                  : projects.filter((project) => project.category === category)
                      .length;

              return (
                <motion.button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className={`relative flex min-h-11 w-full min-w-0 cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-[11px] font-semibold transition-colors duration-300 sm:text-xs ${
                    isActive
                      ? "border-violet-500 bg-violet-600 text-white shadow-md shadow-violet-600/15"
                      : "border-transparent bg-white/5 text-slate-400 hover:border-violet-500/30 hover:text-white"
                  }`}
                >
                  {/* Category icon */}

                  <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />

                  {/* Category name */}

                  <span className="min-w-0 wrap-break-word">{category}</span>

                  {/* Category count */}

                  <span
                    className={`flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded px-1 text-[10px] font-semibold tabular-nums ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-white/5 text-slate-400"
                    }`}
                  >
                    {categoryCount}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* ==========================================
            PROJECT COUNT
        ========================================== */}

        <div className="mb-4 flex w-full min-w-0 flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3 sm:mb-5">
          <div className="flex min-w-0 items-center gap-1.5">
            <LayoutGrid size={15} className="shrink-0 text-violet-400" />

            <p
              aria-live="polite"
              className="text-[11px] text-slate-400 sm:text-xs"
            >
              Showing{" "}
              <span className="font-bold text-white">
                {filteredProjects.length}
              </span>{" "}
              of {totalProjects} projects
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-medium text-green-400 sm:text-xs">
            <CheckCircle2 size={13} className="shrink-0" />
            Completed Projects
          </div>
        </div>

        {/* ==========================================
            RESPONSIVE PROJECT GRID

            Mobile  : 1 column
            Tablet  : 2 columns
            Desktop : 3 columns
        ========================================== */}

        <motion.div
          layout={!reducedMotion}
          className="relative grid w-full min-w-0 grid-cols-1 items-stretch gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 xl:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout={!reducedMotion}
                initial={
                  reducedMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.98,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: reducedMotion ? 1 : 0.98,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.25,
                  ease: "easeOut",
                }}
                className="h-full w-full min-w-0"
              >
                <Reveal
                  direction="up"
                  delay={(index % 3) * 0.06}
                  once={false}
                  className="h-full w-full min-w-0"
                >
                  <ProjectCard
                    project={project}
                    onViewDetails={setSelectedProject}
                  />
                </Reveal>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ==========================================
            EMPTY STATE
        ========================================== */}

        {filteredProjects.length === 0 && (
          <Reveal direction="up" once={false}>
            <div className="flex w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-[#11111e] px-4 py-8 text-center sm:py-12">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
                <FolderCode size={24} className="text-violet-400" />
              </div>

              <h3 className="text-base font-bold text-white sm:text-lg">
                No Projects Found
              </h3>

              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                Try selecting a different category.
              </p>

              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="mt-4 min-h-11 cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-700"
              >
                Show All Projects
              </button>
            </div>
          </Reveal>
        )}

        {/* ==========================================
            COMPACT GITHUB PROFILE SECTION
        ========================================== */}

        {personal.socials.github && (
          <Reveal
            direction="up"
            delay={0.15}
            once={false}
            className="w-full min-w-0"
          >
            <div className="relative mx-auto mt-7 w-full max-w-5xl overflow-hidden rounded-xl border border-violet-500/15 bg-linear-to-br from-[#151126] to-[#11111e] p-4 sm:mt-9 sm:p-5 lg:mt-10 lg:p-6">
              {/* Background glow */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-600/15 blur-[70px]"
              />

              <div className="relative flex min-w-0 flex-col items-center gap-4 text-center lg:flex-row lg:justify-between lg:text-left">
                {/* GitHub information */}

                <div className="flex min-w-0 flex-col items-center gap-3 sm:flex-row sm:text-left">
                  {/* GitHub icon */}

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-300 sm:h-12 sm:w-12">
                    <FaGithub size={24} />
                  </div>

                  {/* Text */}

                  <div className="min-w-0">
                    <h3 className="wrap-break-word text-base font-bold text-white sm:text-lg">
                      Explore More on GitHub
                    </h3>

                    <p className="mt-1.5 max-w-xl wrap-break-word text-xs leading-relaxed text-slate-400">
                      Discover my source code, repositories, development
                      experiments and other projects.
                    </p>
                  </div>
                </div>

                {/* GitHub button */}

                <motion.a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="group/github flex min-h-11 w-full min-w-0 max-w-xs shrink-0 touch-manipulation items-center justify-center gap-2 rounded-lg bg-linear-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-violet-600/15 transition-shadow hover:shadow-violet-600/30 sm:w-auto"
                >
                  <FaGithub size={16} className="shrink-0" />

                  <span className="min-w-0 wrap-break-word">
                    View All on GitHub
                  </span>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 transition-transform motion-safe:group-hover/github:translate-x-0.5 motion-safe:group-hover/github:-translate-y-0.5"
                  />
                </motion.a>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {/* ==========================================
          PROJECT DETAILS MODAL
      ========================================== */}

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
