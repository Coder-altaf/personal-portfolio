"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";

import { X, ExternalLink, CheckCircle2, FolderCode, Code2 } from "lucide-react";

import { FaGithub } from "react-icons/fa";

import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reducedMotion = useReducedMotion();

  const dialogRef = useRef<HTMLDialogElement>(null);

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;

    const previousOverflow = document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[#11111e] p-0 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={
          reducedMotion
            ? false
            : {
                opacity: 0,
                scale: 0.95,
                y: 20,
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.3,
          ease: "easeOut",
        }}
      >
        {/* Modal header */}

        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#11111e]/95 px-5 py-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-2 text-sm font-medium text-violet-400">
            <FolderCode size={19} />
            Project Details
          </div>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-red-500/15 hover:text-red-400"
          >
            <X size={22} />
          </button>
        </div>

        {/* Project image */}

        <div className="relative aspect-video overflow-hidden bg-[#080810]">
          {!imageError ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              onError={() => setImageError(true)}
              className="object-cover"
            />
          ) : (
            <div
              className="flex h-full items-center justify-center"
              style={{
                background: `radial-gradient(
                  circle,
                  ${project.color}25,
                  transparent
                )`,
              }}
            >
              <FolderCode size={80} style={{ color: project.color }} />
            </div>
          )}
        </div>

        {/* Project content */}

        <div className="p-5 sm:p-8">
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: project.color }}
          >
            {project.category}
          </span>

          <h2
            id="project-modal-title"
            className="mt-3 text-2xl font-bold sm:text-4xl"
          >
            {project.title}
          </h2>

          <p className="mt-2 text-sm text-violet-400">{project.subtitle}</p>

          <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
            {project.longDescription}
          </p>

          {/* Features */}

          <div className="mt-8">
            <h3 className="mb-5 text-xl font-semibold">Key Features</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-cyan-400"
                  />

                  <span className="text-sm leading-6 text-slate-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}

          <div className="mt-8 border-t border-white/10 pt-7">
            <h3 className="mb-5 flex items-center gap-3 text-xl font-semibold">
              <Code2 size={23} className="text-violet-400" />
              Technologies Used
            </h3>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Project links */}

          {(project.github || project.liveUrl) && (
            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-7">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-violet-500/40 hover:bg-violet-500/10"
                >
                  <FaGithub size={19} />
                  Source Code
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </dialog>
  );
}
