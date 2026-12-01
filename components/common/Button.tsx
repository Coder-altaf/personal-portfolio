"use client";

import type { ReactNode, MouseEventHandler } from "react";

import { motion, useReducedMotion } from "motion/react";

import { LoaderCircle } from "lucide-react";

import MagneticButton from "@/components/animations/MagneticButton";

interface ButtonProps {
  children: ReactNode;

  href?: string;

  variant?: "primary" | "secondary" | "outline" | "ghost";

  size?: "sm" | "md" | "lg";

  className?: string;

  icon?: ReactNode;

  iconPosition?: "left" | "right";

  magnetic?: boolean;

  fullWidth?: boolean;

  disabled?: boolean;

  loading?: boolean;

  type?: "button" | "submit" | "reset";

  target?: "_blank" | "_self";

  download?: boolean | string;

  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const variants = {
  primary:
    "border border-transparent bg-linear-to-r from-violet-600 to-purple-700 text-white shadow-lg shadow-violet-600/20 hover:shadow-violet-600/40",

  secondary:
    "border border-white/10 bg-white/5 text-white hover:border-violet-500/40 hover:bg-violet-500/10",

  outline:
    "border border-violet-500/40 bg-transparent text-violet-400 hover:bg-violet-500/10",

  ghost:
    "border border-transparent bg-transparent text-slate-400 hover:bg-white/5 hover:text-white",
};

const sizes = {
  sm: "min-h-11 px-4 py-2 text-xs sm:text-sm",

  md: "min-h-12 px-5 py-3 text-sm",

  lg: "min-h-14 px-6 py-3.5 text-sm sm:px-8 sm:text-base",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  iconPosition = "right",
  magnetic = false,
  fullWidth = false,
  disabled = false,
  loading = false,
  type = "button",
  target = "_self",
  download,
  onClick,
}: ButtonProps) {
  const reducedMotion = useReducedMotion();

  const isDisabled = disabled || loading;

  const buttonClasses = `
    inline-flex
    max-w-full
    min-w-0
    items-center
    justify-center
    gap-2
    rounded-xl
    font-semibold
    touch-manipulation
    transition-colors
    duration-300
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? "w-full" : ""}
    ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
    ${className}
  `;

  const animation =
    reducedMotion || isDisabled
      ? undefined
      : {
          y: -2,
          scale: 1.02,
        };

  const content = (
    <>
      {loading && (
        <LoaderCircle
          size={18}
          className="shrink-0 animate-spin motion-reduce:animate-none"
        />
      )}

      {!loading && iconPosition === "left" && icon}

      <span className="min-w-0 wrap-break-word">{children}</span>

      {!loading && iconPosition === "right" && icon}
    </>
  );

  const button = href ? (
    <motion.a
      href={isDisabled ? undefined : href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      download={download}
      aria-disabled={isDisabled}
      aria-busy={loading}
      tabIndex={isDisabled ? -1 : undefined}
      whileHover={animation}
      whileTap={reducedMotion || isDisabled ? undefined : { scale: 0.97 }}
      className={buttonClasses}
    >
      {content}
    </motion.a>
  ) : (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      onClick={onClick}
      whileHover={animation}
      whileTap={reducedMotion || isDisabled ? undefined : { scale: 0.97 }}
      className={buttonClasses}
    >
      {content}
    </motion.button>
  );

  if (magnetic && !isDisabled) {
    return (
      <MagneticButton className={fullWidth ? "w-full" : ""}>
        {button}
      </MagneticButton>
    );
  }

  return button;
}
