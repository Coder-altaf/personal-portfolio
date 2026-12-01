import Reveal from "@/components/animations/Reveal";

interface SectionHeadingProps {
  number?: string;
  subtitle?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeading({
  number,
  subtitle,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`mb-14 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {/* Section label */}

      <div
        className={`mb-4 flex items-center gap-3 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        {number && (
          <span className="font-mono text-sm text-violet-400">{number}</span>
        )}

        {subtitle && (
          <>
            {number && <span className="h-px w-8 bg-violet-500/60" />}

            <span className="text-xs font-semibold tracking-[3px] text-violet-400 uppercase">
              {subtitle}
            </span>
          </>
        )}
      </div>

      {/* Main heading */}

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
        <span className="text-primary">.</span>
      </h2>

      {/* Gradient underline */}

      <div
        className={`mt-5 h-1 w-20 rounded-full bg-linear-to-r from-violet-600 to-cyan-400 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />

      {/* Description */}

      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
