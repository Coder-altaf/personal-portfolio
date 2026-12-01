"use client";

import type { MouseEvent } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import type { IconType } from "react-icons";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPhp,
  FaLaravel,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaBrain,
  FaCode,
  FaDatabase,
} from "react-icons/fa";

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiMui,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiNumpy,
  SiPandas,
  SiPostman,
  SiThreedotjs,
} from "react-icons/si";

import { Code2, Sparkles, Zap, Terminal } from "lucide-react";

import type { Skill } from "@/data/skills";

const iconMap: Record<string, IconType> = {
  html: FaHtml5,
  css: FaCss3Alt,
  javascript: FaJs,
  typescript: SiTypescript,
  react: FaReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  bootstrap: FaBootstrap,
  redux: SiRedux,
  mui: SiMui,
  nodejs: FaNodeJs,
  express: SiExpress,
  php: FaPhp,
  laravel: FaLaravel,
  mysql: SiMysql,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  python: FaPython,
  numpy: SiNumpy,
  pandas: SiPandas,
  git: FaGitAlt,
  github: FaGithub,
  postman: SiPostman,
  threejs: SiThreedotjs,
  ml: FaBrain,
  api: FaCode,
};

interface SkillCardProps {
  skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps) {
  const reducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, {
    stiffness: 180,
    damping: 20,
  });

  const springY = useSpring(rotateY, {
    stiffness: 180,
    damping: 20,
  });

  const Icon = iconMap[skill.icon];

  const fallbackIcons = {
    motion: Zap,
    ai: Sparkles,
    vscode: Code2,
    gsap: Zap,
  };

  const FallbackIcon =
    fallbackIcons[skill.icon as keyof typeof fallbackIcons] ?? Terminal;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateX.set(((centerY - y) / centerY) * 8);

    rotateY.set(((x - centerX) / centerX) * 8);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="h-full" style={{ perspective: 1000 }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        whileHover={reducedMotion ? undefined : { y: -6, scale: 1.03 }}
        className="glass-card group relative flex h-full min-h-[180px] flex-col items-center justify-center overflow-hidden p-4 text-center transition-colors duration-300 hover:border-violet-500/40 sm:p-6"
      >
        {/* Hover background glow */}

        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(
              circle at center,
              ${skill.color}18,
              transparent 75%
            )`,
          }}
        />

        {/* Technology icon */}

        <motion.div
          whileHover={reducedMotion ? undefined : { scale: 1.15, rotate: 8 }}
          className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl transition-shadow duration-300"
          style={{
            color: skill.color,
            backgroundColor: `${skill.color}12`,
            border: `1px solid ${skill.color}25`,
          }}
        >
          {Icon ? <Icon size={34} /> : <FallbackIcon size={34} />}
        </motion.div>

        {/* Skill name */}

        <h3 className="relative text-sm font-semibold text-white sm:text-base">
          {skill.name}
        </h3>

        {/* Category */}

        <p className="relative mt-1 text-xs text-slate-500">{skill.category}</p>

        {/* Skill status */}

        <div
          className={`relative mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] ${
            skill.status === "Hands-on"
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-amber-500/10 text-amber-400"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />

          {skill.status}
        </div>

        {/* Bottom glow line */}

        <div
          className="absolute inset-x-8 bottom-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(
              90deg,
              transparent,
              ${skill.color},
              transparent
            )`,
          }}
        />
      </motion.div>
    </div>
  );
}
