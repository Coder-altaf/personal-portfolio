"use client";

import { useState, type PointerEvent } from "react";

import Image from "next/image";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  FolderCode,
  Star,
  CheckCircle2,
  Clock,
  Globe,
  Layers3,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

export default function ProjectCard({
  project,
  onViewDetails,
}: ProjectCardProps) {
  const reducedMotion = useReducedMotion();

  const [imageError, setImageError] = useState(false);

  // ==========================================
  // PROJECT STATUS
  // ==========================================

  const liveUrl = project.liveUrl.trim();

  const githubUrl = project.github.trim();

  const isDeployed = Boolean(liveUrl);

  // ==========================================
  // 3D HOVER ANIMATION
  // ==========================================

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, {
    stiffness: 150,
    damping: 22,
  });

  const springY = useSpring(rotateY, {
    stiffness: 150,
    damping: 22,
  });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    if (!centerX || !centerY) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    rotateX.set(((centerY - y) / centerY) * 4);
    rotateY.set(((x - centerX) / centerX) * 4);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      className="h-full w-full min-w-0"
      style={{ perspective: 1200 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      <motion.article
        style={{
          rotateX: springX,
          rotateY: springY,
        }}
        className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11111e] shadow-lg transition-[border-color,box-shadow] duration-300 hover:border-violet-500/40 hover:shadow-violet-500/10 sm:rounded-3xl"
      >
        {/* ==========================================
            TOP ACCENT LINE
        ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px opacity-80"
          style={{
            background: `linear-gradient(
              90deg,
              transparent,
              ${project.color},
              transparent
            )`,
          }}
        />

        {/* ==========================================
            PROJECT IMAGE
        ========================================== */}

        <div className="relative aspect-video w-full overflow-hidden bg-[#151525]">
          {!imageError && project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 400px"
              onError={() => setImageError(true)}
              className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center gap-3 p-5"
              style={{
                background: `radial-gradient(
                  circle,
                  ${project.color}25,
                  #11111e
                )`,
              }}
            >
              <FolderCode
                className="h-12 w-12 sm:h-16 sm:w-16"
                style={{ color: project.color }}
              />

              <span className="text-center text-sm font-medium text-slate-300">
                {project.title}
              </span>
            </div>
          )}

          {/* Image gradient overlay */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#11111e]/90 via-transparent to-black/20"
          />

          {/* Featured badge */}

          {project.featured && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-yellow-400/25 bg-black/70 px-2.5 py-1.5 text-[10px] font-medium text-yellow-300 backdrop-blur-md sm:top-4 sm:left-4 sm:px-3 sm:text-xs">
              <Star size={12} fill="currentColor" className="shrink-0" />
              Featured
            </div>
          )}

          {/* Live status on image */}

          {isDeployed && (
            <div className="absolute top-3 right-3 flex items-center gap-2 rounded-full border border-green-400/20 bg-black/70 px-3 py-1.5 text-[10px] font-semibold text-green-400 backdrop-blur-md sm:top-4 sm:right-4 sm:text-xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60 motion-reduce:animate-none" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              LIVE
            </div>
          )}

          {/* Project number */}

          <div className="absolute bottom-3 left-4 text-[10px] font-semibold tracking-[3px] text-white/70 sm:text-xs">
            PROJECT / {String(project.id).padStart(2, "0")}
          </div>
        </div>

        {/* ==========================================
            PROJECT CONTENT
        ========================================== */}

        <div className="flex min-w-0 flex-1 flex-col p-4 min-[400px]:p-5 lg:p-6">
          {/* Project category */}

          <div
            className="mb-3 flex items-center gap-2 text-[10px] font-semibold tracking-widest uppercase sm:text-xs"
            style={{ color: project.color }}
          >
            <Layers3 size={15} className="shrink-0" />
            {project.category} Development
          </div>

          {/* Project title */}

          <h3 className="wrap-break-word text-xl leading-snug font-bold tracking-tight text-white transition-colors group-hover:text-violet-200 sm:text-[22px] xl:text-2xl">
            {project.title}
          </h3>

          {/* Project subtitle */}

          <p className="mt-1.5 text-xs leading-relaxed font-medium text-violet-400 sm:text-sm">
            {project.subtitle}
          </p>

          {/* Description */}

          <p className="mt-3 text-[13px] leading-6 text-slate-400 sm:mt-4 sm:text-sm sm:leading-7">
            {project.description}
          </p>

          {/* ==========================================
              COMPLETION & DEPLOYMENT STATUS
          ========================================== */}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1.5 text-[10px] font-medium text-green-400 sm:text-[11px]">
              <CheckCircle2 size={13} className="shrink-0" />
              Completed
            </span>

            {isDeployed ? (
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1.5 text-[10px] font-medium text-cyan-400 sm:text-[11px]">
                <Globe size={13} className="shrink-0" />
                Deployed
              </span>
            ) : (
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1.5 text-[10px] font-medium text-amber-400 sm:text-[11px]">
                <Clock size={13} className="shrink-0" />
                Deployment Pending
              </span>
            )}
          </div>

          {/* ==========================================
              TECHNOLOGY STACK
          ========================================== */}

          <div className="mt-5 sm:mt-6">
            <p className="mb-2.5 text-[10px] font-semibold tracking-widest text-slate-500 uppercase">
              Tech Stack
            </p>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="max-w-full wrap-break-word rounded-lg border border-white/8 bg-white/4 px-2.5 py-1.5 text-[10px] font-medium text-slate-300 transition-colors hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-300 sm:text-[11px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* ==========================================
              PROJECT ACTIONS
          ========================================== */}

          <div className="mt-auto pt-5 sm:pt-6">
            <div className="border-t border-white/10 pt-4">
              <div
                className={`grid gap-2.5 ${
                  githubUrl ? "grid-cols-[minmax(0,1fr)_44px]" : "grid-cols-1"
                }`}
              >
                {/* View details button */}

                <motion.button
                  type="button"
                  onClick={() => onViewDetails(project)}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  className="group/details flex min-h-11 w-full min-w-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl border border-violet-500/25 bg-violet-500/5 px-3 py-2.5 text-xs font-semibold text-violet-300 transition-colors hover:border-violet-500/50 hover:bg-violet-500/15 sm:text-sm"
                >
                  View Details
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 transition-transform motion-safe:group-hover/details:translate-x-0.5 motion-safe:group-hover/details:-translate-y-0.5"
                  />
                </motion.button>

                {/* GitHub button */}

                {githubUrl && (
                  <motion.a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    title="View Source Code"
                    whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                    className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white"
                  >
                    <FaGithub size={20} />
                  </motion.a>
                )}
              </div>

              {/* ==========================================
                  LIVE DEMO BUTTON
              ========================================== */}

              <div className="mt-2.5">
                {isDeployed ? (
                  <motion.a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    className="group/live flex min-h-12 w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 via-purple-600 to-violet-600 px-3 py-3 text-center text-xs font-semibold text-white shadow-lg shadow-violet-600/15 transition-all hover:shadow-violet-600/30 sm:text-sm"
                  >
                    <Globe size={17} className="shrink-0" />

                    <span>Visit Live Website</span>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 transition-transform motion-safe:group-hover/live:translate-x-0.5 motion-safe:group-hover/live:-translate-y-0.5"
                    />
                  </motion.a>
                ) : (
                  <div className="flex min-h-12 w-full flex-col items-center justify-center gap-1 rounded-xl border border-amber-500/15 bg-amber-500/5 px-3 py-2.5 text-center">
                    <div className="flex items-center justify-center gap-2 text-xs font-semibold text-amber-400 sm:text-sm">
                      <Clock size={15} className="shrink-0" />
                      Deployment Coming Soon
                    </div>

                    <p className="text-[10px] leading-relaxed text-slate-500">
                      Project completed · Hosting pending
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            BOTTOM GLOW EFFECT
        ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 bottom-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(
              90deg,
              transparent,
              ${project.color},
              transparent
            )`,
          }}
        />
      </motion.article>
    </div>
  );
}
