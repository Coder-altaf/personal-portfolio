"use client";

import { useEffect, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  Code2,
  Heart,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";

import { personal } from "@/data/personal";

import Reveal from "@/components/animations/Reveal";
import Button from "@/components/common/Button";

// ==========================================
// QUICK LINKS
// ==========================================

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Me", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

// ==========================================
// EXPERTISE
// ==========================================

const expertise = [
  "Full Stack Development",
  "Frontend Development",
  "React & Next.js",
  "Backend Development",
  "REST API Integration",
  "Responsive Web Design",
  "AI / ML Learning",
];

// ==========================================
// FOOTER COMPONENT
// ==========================================

export default function Footer() {
  const reducedMotion = useReducedMotion();

  // ==========================================
  // NEXT.JS CURRENT YEAR FIX
  // ==========================================

  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  // ==========================================
  // SOCIAL LINKS
  // ==========================================

  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      href: personal.socials.github,
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      href: personal.socials.linkedin,
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: personal.socials.instagram,
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: personal.socials.twitter,
    },
    {
      name: "Email",
      icon: Mail,
      href: personal.email ? `mailto:${personal.email}` : "",
    },
  ].filter((social) => Boolean(social.href));

  return (
    <footer className="relative isolate w-full min-w-0 overflow-hidden border-t border-white/10 bg-[#080811]">
      {/* ==========================================
          BACKGROUND EFFECTS
      ========================================== */}

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -bottom-32 -z-10 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      {/* Top Gradient Line */}

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-500 to-transparent" />

      <div className="section-container w-full min-w-0">
        {/* ==========================================
            RESPONSIVE FOOTER GRID
        ========================================== */}

        <div className="grid w-full min-w-0 grid-cols-2 gap-x-4 gap-y-8 py-10 sm:gap-8 sm:py-12 lg:grid-cols-4 lg:gap-6 lg:py-16 xl:gap-10">
          {/* ==========================================
              COLUMN 1 — BRAND
          ========================================== */}

          <Reveal
            direction="up"
            once={false}
            className="col-span-2 min-w-0 lg:col-span-1"
          >
            <div className="w-full min-w-0 text-center lg:text-left">
              {/* Brand Logo */}

              <a
                href="#home"
                className="group inline-flex max-w-full items-center justify-center gap-3 lg:justify-start"
              >
                <motion.div
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          rotate: 12,
                          scale: 1.08,
                        }
                  }
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-purple-800 shadow-lg shadow-violet-500/20 sm:h-12 sm:w-12"
                >
                  <Code2 size={25} className="text-white" />
                </motion.div>

                <span className="min-w-0 wrap-anywhere text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {personal.shortName}

                  <span className="text-violet-400">.</span>
                </span>
              </a>

              {/* Developer Role */}

              <h3 className="mt-4 wrap-break-word text-base font-semibold text-white sm:mt-5">
                {personal.role}
              </h3>

              {/* Description */}

              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400 sm:leading-7 lg:mx-0">
                Building modern digital experiences with creativity, technology
                and passion. Always learning, always creating.
              </p>

              {/* ==========================================
                  SOCIAL MEDIA ICONS
              ========================================== */}

              {socialLinks.length > 0 && (
                <div className="mt-5 flex min-w-0 flex-wrap justify-center gap-2.5 sm:mt-6 sm:gap-3 lg:justify-start">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target={social.name === "Email" ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        whileHover={
                          reducedMotion
                            ? undefined
                            : {
                                y: -4,
                                scale: 1.08,
                              }
                        }
                        whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                        className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-400"
                      >
                        <Icon size={19} />
                      </motion.a>
                    );
                  })}
                </div>
              )}
            </div>
          </Reveal>

          {/* ==========================================
              COLUMN 2 — QUICK LINKS
          ========================================== */}

          <Reveal direction="up" delay={0.1} once={false} className="min-w-0">
            <div className="w-full min-w-0">
              <h3 className="mb-3 wrap-break-word text-base font-semibold text-white sm:text-lg">
                Quick Links
              </h3>

              <div className="mb-4 h-0.5 w-10 rounded-full bg-linear-to-r from-violet-500 to-cyan-400 sm:mb-6" />

              <nav aria-label="Footer navigation">
                <ul className="space-y-1">
                  {quickLinks.map((link) => (
                    <li key={link.name} className="min-w-0">
                      <motion.a
                        href={link.href}
                        whileHover={reducedMotion ? undefined : { x: 4 }}
                        className="group flex min-h-11 min-w-0 touch-manipulation items-center gap-1.5 py-2 text-xs text-slate-400 transition-colors hover:text-violet-400 sm:gap-2 sm:text-sm"
                      >
                        <ChevronRight
                          size={15}
                          className="shrink-0 text-violet-500"
                        />

                        <span className="min-w-0 wrap-break-word">
                          {link.name}
                        </span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </Reveal>

          {/* ==========================================
              COLUMN 3 — MY EXPERTISE
          ========================================== */}

          <Reveal direction="up" delay={0.2} once={false} className="min-w-0">
            <div className="w-full min-w-0">
              <h3 className="mb-3 wrap-break-word text-base font-semibold text-white sm:text-lg">
                My Expertise
              </h3>

              <div className="mb-4 h-0.5 w-10 rounded-full bg-linear-to-r from-violet-500 to-cyan-400 sm:mb-6" />

              <ul className="space-y-1">
                {expertise.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-h-10 min-w-0 items-start gap-1.5 py-2 text-xs leading-relaxed text-slate-400 sm:gap-2 sm:text-sm"
                  >
                    <ChevronRight
                      size={15}
                      className="mt-0.5 shrink-0 text-violet-500"
                    />

                    <span className="min-w-0 wrap-break-word">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* ==========================================
              COLUMN 4 — CONTACT
          ========================================== */}

          <Reveal
            direction="up"
            delay={0.3}
            once={false}
            className="col-span-2 min-w-0 lg:col-span-1"
          >
            <div className="w-full min-w-0">
              <h3 className="mb-3 text-center text-base font-semibold text-white sm:text-lg lg:text-left">
                Get In Touch
              </h3>

              <div className="mx-auto mb-5 h-0.5 w-10 rounded-full bg-linear-to-r from-violet-500 to-cyan-400 lg:mx-0 lg:mb-6" />

              <div className="flex min-w-0 flex-col items-center gap-4 lg:items-start lg:gap-5">
                {/* ==========================================
                    EMAIL
                ========================================== */}

                {personal.email && (
                  <a
                    href={`mailto:${personal.email}`}
                    className="group flex max-w-full min-w-0 items-start gap-2.5 text-sm text-slate-400 transition-colors hover:text-violet-400"
                  >
                    <Mail
                      size={19}
                      className="mt-0.5 shrink-0 text-violet-400"
                    />

                    <span className="min-w-0 wrap-anywhere">
                      {personal.email}
                    </span>
                  </a>
                )}

                {/* ==========================================
                    PHONE
                ========================================== */}

                {personal.phone && (
                  <a
                    href={`tel:${personal.phone}`}
                    className="flex max-w-full min-w-0 items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-violet-400"
                  >
                    <Phone size={19} className="shrink-0 text-violet-400" />

                    <span className="min-w-0 wrap-anywhere">
                      {personal.phone}
                    </span>
                  </a>
                )}

                {/* ==========================================
                    LOCATION
                ========================================== */}

                {personal.location && (
                  <div className="flex max-w-full min-w-0 items-start gap-2.5 text-sm text-slate-400">
                    <MapPin
                      size={19}
                      className="mt-0.5 shrink-0 text-violet-400"
                    />

                    <span className="min-w-0 wrap-break-word">
                      {personal.location}
                    </span>
                  </div>
                )}

                {/* ==========================================
                    AVAILABLE FOR WORK
                ========================================== */}

                {personal.availableForWork && (
                  <div className="flex w-fit max-w-full items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />

                      <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                    </span>

                    <span className="text-xs font-medium text-emerald-400">
                      Available for Work
                    </span>
                  </div>
                )}

                {/* ==========================================
                    REUSABLE MAGNETIC CONTACT BUTTON
                ========================================== */}

                <div className="w-full min-w-0 max-w-sm sm:w-auto">
                  <Button
                    href="#contact"
                    variant="primary"
                    size="md"
                    magnetic
                    fullWidth
                    icon={<ArrowUpRight size={18} className="shrink-0" />}
                    iconPosition="right"
                    className="rounded-xl"
                  >
                    Let&apos;s Talk
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ==========================================
            FOOTER DIVIDER
        ========================================== */}

        <div className="h-px bg-linear-to-r from-transparent via-white/15 to-transparent" />

        {/* ==========================================
            BOTTOM FOOTER
        ========================================== */}

        <div className="flex w-full min-w-0 flex-col items-center justify-between gap-3 py-6 text-center sm:gap-4 sm:py-7 lg:flex-row lg:text-left">
          {/* Copyright */}

          <p className="max-w-full wrap-anywhere text-xs leading-relaxed text-slate-500 sm:text-sm">
            © {currentYear ?? ""}{" "}
            <span className="font-medium text-violet-400">{personal.name}</span>
            . All rights reserved.
          </p>

          {/* ==========================================
              DEVELOPER CREDIT
          ========================================== */}

          <div className="flex max-w-full min-w-0 flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500 sm:gap-2 sm:text-sm">
            <span>Designed &amp; Developed with</span>

            <motion.span
              initial={{ scale: 1 }}
              whileInView={
                reducedMotion ? { scale: 1 } : { scale: [1, 1.2, 1] }
              }
              viewport={{
                once: false,
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.5,
                repeat: reducedMotion ? 0 : Infinity,
              }}
              className="inline-flex shrink-0"
            >
              <Heart size={15} fill="currentColor" className="text-rose-500" />
            </motion.span>

            <span>by</span>

            <span className="max-w-full wrap-anywhere font-semibold text-violet-400">
              {personal.name}
            </span>
          </div>

          {/* ==========================================
              TECHNOLOGY CREDIT
          ========================================== */}

          <p className="text-[11px] leading-relaxed text-slate-500 sm:text-xs">
            Built with <span className="text-slate-300">Next.js</span>
            {" & "}
            <span className="text-cyan-400">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
