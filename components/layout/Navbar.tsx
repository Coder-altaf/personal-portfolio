"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

import { createPortal } from "react-dom";

import {
  motion,
  AnimatePresence,
  useScroll,
  useReducedMotion,
} from "motion/react";

import {
  Code2,
  Menu,
  X,
  ArrowUpRight,
  House,
  UserRound,
  BriefcaseBusiness,
  FolderCode,
  GraduationCap,
  Award,
  Mail,
  ChevronRight,
} from "lucide-react";

import { personal } from "@/data/personal";

import Button from "@/components/common/Button";

// ==========================================
// NAVIGATION LINKS
// ==========================================

const navLinks = [
  {
    name: "Home",
    href: "#home",
    icon: House,
  },
  {
    name: "About",
    href: "#about",
    icon: UserRound,
  },
  {
    name: "Skills",
    href: "#skills",
    icon: Code2,
  },
  {
    name: "Experience",
    href: "#experience",
    icon: BriefcaseBusiness,
  },
  {
    name: "Projects",
    href: "#projects",
    icon: FolderCode,
  },
  {
    name: "Education",
    href: "#education",
    icon: GraduationCap,
  },
  {
    name: "Certifications",
    href: "#certifications",
    icon: Award,
  },
  {
    name: "Contact",
    href: "#contact",
    icon: Mail,
  },
];

// ==========================================
// NAVBAR COMPONENT
// ==========================================

export default function Navbar() {
  const [mounted, setMounted] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  const pendingSection = useRef<string | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const drawerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();

  const reducedMotion = useReducedMotion();

  // ==========================================
  // CLIENT MOUNT
  // ==========================================

  useEffect(() => {
    setMounted(true);
  }, []);

  // ==========================================
  // SCROLL TO SECTION
  // ==========================================

  const scrollToSection = (href: string) => {
    const sectionId = href.substring(1);

    const section = document.getElementById(sectionId);

    if (!section) {
      console.error("Section not found:", sectionId);

      return;
    }

    const navbarHeight =
      document.getElementById("main-navbar")?.offsetHeight ?? 80;

    const top =
      section.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({
      top: Math.max(0, top),

      behavior: reducedMotion ? "instant" : "smooth",
    });

    setActiveSection(sectionId);

    window.history.replaceState(window.history.state, "", href);
  };

  // ==========================================
  // NAVIGATION HANDLER
  // ==========================================

  const navigateTo = (href: string) => {
    if (isOpen) {
      pendingSection.current = href;

      setIsOpen(false);
    } else {
      scrollToSection(href);
    }
  };

  const handleNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();

    navigateTo(href);
  };

  // ==========================================
  // DRAWER EXIT COMPLETE
  // ==========================================

  const handleDrawerExit = () => {
    const href = pendingSection.current;

    pendingSection.current = null;

    menuButtonRef.current?.focus({
      preventScroll: true,
    });

    if (href) {
      scrollToSection(href);
    }
  };

  // ==========================================
  // CLOSE DRAWER
  // ==========================================

  const closeDrawer = () => {
    pendingSection.current = null;

    setIsOpen(false);
  };

  // ==========================================
  // BODY SCROLL LOCK
  // ==========================================

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // ==========================================
  // SCROLL AND ACTIVE SECTION
  // ==========================================

  useEffect(() => {
    let frame = 0;

    const updateNavbar = () => {
      setIsScrolled(window.scrollY > 30);

      const navbarHeight =
        document.getElementById("main-navbar")?.offsetHeight ?? 80;

      const scrollPosition = window.scrollY + navbarHeight + 50;

      let currentSection = "home";

      for (const link of navLinks) {
        const id = link.href.substring(1);

        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= scrollPosition
        ) {
          currentSection = id;
        }
      }

      // Highlight contact at bottom of page

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateNavbar);
    };

    updateNavbar();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);

      window.removeEventListener("resize", handleScroll);

      cancelAnimationFrame(frame);
    };
  }, []);

  // ==========================================
  // ESCAPE, FOCUS TRAP AND RESIZE
  // ==========================================

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        pendingSection.current = null;

        setIsOpen(false);
      }

      if (event.key === "Tab") {
        const elements = drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex="0"]',
        );

        if (!elements?.length) return;

        const first = elements[0];

        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();

          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();

          first.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        pendingSection.current = null;

        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <>
      {/* ==========================================
          MAIN NAVBAR
      ========================================== */}

      <motion.header
        id="main-navbar"
        initial={reducedMotion ? false : { y: -100 }}
        animate={{ y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          ease: "easeOut",
        }}
        className={`fixed inset-x-0 top-0 z-[100] w-full transition-colors duration-300 ${
          isScrolled
            ? "border-b border-white/10 bg-[#070710]/95 shadow-lg backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        {/* Scroll Progress Bar */}

        <motion.div
          style={{
            scaleX: scrollYProgress,
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-linear-to-r from-violet-600 via-purple-400 to-cyan-400"
        />

        <nav
          aria-label="Main navigation"
          className="section-container flex h-16 w-full min-w-0 items-center justify-between gap-3 sm:h-20"
        >
          {/* ==========================================
              BRAND LOGO
          ========================================== */}

          <a
            href="#home"
            onClick={(event) => handleNavigation(event, "#home")}
            className="flex min-w-0 max-w-[65%] items-center gap-2 sm:gap-3 xl:max-w-[160px]"
          >
            <motion.div
              whileHover={reducedMotion ? undefined : { rotate: 12 }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-purple-800 shadow-lg shadow-violet-500/20 sm:h-10 sm:w-10"
            >
              <Code2 size={22} className="text-white" />
            </motion.div>

            <span className="min-w-0 truncate text-xl font-bold tracking-tight text-white sm:text-2xl">
              {personal.shortName}

              <span className="text-violet-400">.</span>
            </span>
          </a>

          {/* ==========================================
              DESKTOP NAVIGATION
              Visible from 1280px
          ========================================== */}

          <div className="hidden min-w-0 items-center justify-center gap-4 xl:flex 2xl:gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavigation(event, link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-2 text-[13px] font-medium transition-colors 2xl:text-sm ${
                    isActive
                      ? "text-violet-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.name}

                  {/* Active Link Underline */}

                  {isActive && (
                    <motion.span
                      layoutId="active-navbar"
                      transition={{
                        duration: reducedMotion ? 0 : 0.25,
                      }}
                      className="pointer-events-none absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-linear-to-r from-violet-500 to-cyan-400"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* ==========================================
              DESKTOP MAGNETIC CONTACT BUTTON
          ========================================== */}

          <div className="hidden shrink-0 xl:block">
            <Button
              type="button"
              variant="primary"
              size="sm"
              magnetic
              onClick={() => navigateTo("#contact")}
              icon={<ArrowUpRight size={17} className="shrink-0" />}
              iconPosition="right"
              className="whitespace-nowrap rounded-full"
            >
              Let&apos;s Talk
            </Button>
          </div>

          {/* ==========================================
              MOBILE AND TABLET MENU BUTTON
          ========================================== */}

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            onClick={() => {
              pendingSection.current = null;

              setIsOpen(true);
            }}
            className="flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-violet-500 xl:hidden"
          >
            <Menu size={24} />
          </button>
        </nav>
      </motion.header>

      {/* ==========================================
          MOBILE DRAWER — REACT PORTAL
      ========================================== */}

      {mounted &&
        createPortal(
          <AnimatePresence onExitComplete={handleDrawerExit}>
            {isOpen && (
              <motion.div
                key="mobile-drawer"
                initial="closed"
                animate="open"
                exit="closed"
                className="pointer-events-auto fixed inset-0 z-[9999] overflow-hidden xl:hidden"
              >
                {/* ==========================================
                    BACKGROUND OVERLAY
                ========================================== */}

                <motion.div
                  variants={{
                    closed: {
                      opacity: 0,
                    },
                    open: {
                      opacity: 1,
                    },
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.25,
                  }}
                  onClick={closeDrawer}
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                />

                {/* ==========================================
                    RIGHT SIDE DRAWER
                ========================================== */}

                <motion.aside
                  ref={drawerRef}
                  id="mobile-navigation"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile navigation"
                  data-lenis-prevent
                  variants={{
                    closed: {
                      x: reducedMotion ? 0 : "100%",
                      opacity: reducedMotion ? 0 : 1,
                    },
                    open: {
                      x: 0,
                      opacity: 1,
                    },
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.3,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-auto absolute inset-y-0 right-0 z-10 flex h-dvh w-[88%] max-w-[380px] min-w-0 flex-col overflow-hidden border-l border-white/10 bg-[#0b0b16] shadow-2xl shadow-black/50"
                >
                  {/* ==========================================
                      DRAWER HEADER
                  ========================================== */}

                  <div className="flex min-w-0 shrink-0 items-center justify-between gap-3 border-b border-white/10 p-4 pt-[max(1rem,env(safe-area-inset-top))] sm:p-6">
                    {/* Drawer Logo */}

                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-purple-800">
                        <Code2 size={22} className="text-white" />
                      </div>

                      <span className="min-w-0 truncate text-xl font-bold text-white sm:text-2xl">
                        {personal.shortName}

                        <span className="text-violet-400">.</span>
                      </span>
                    </div>

                    {/* Close Button */}

                    <button
                      ref={closeButtonRef}
                      type="button"
                      aria-label="Close navigation menu"
                      onClick={closeDrawer}
                      className="flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-violet-500/10 hover:text-white"
                    >
                      <X size={22} />
                    </button>
                  </div>

                  {/* ==========================================
                      SCROLLABLE DRAWER CONTENT
                  ========================================== */}

                  <div
                    data-lenis-prevent
                    className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4 sm:px-5 sm:py-5"
                  >
                    <p className="mb-4 px-3 text-[11px] font-semibold tracking-[3px] text-violet-400 uppercase sm:mb-5 sm:text-xs">
                      Navigation
                    </p>

                    {/* Navigation Links */}

                    <nav
                      aria-label="Mobile sections"
                      className="flex min-w-0 flex-col gap-1.5 sm:gap-2"
                    >
                      {navLinks.map((link, index) => {
                        const Icon = link.icon;

                        const isActive =
                          activeSection === link.href.substring(1);

                        return (
                          <motion.a
                            key={link.name}
                            href={link.href}
                            initial={
                              reducedMotion
                                ? false
                                : {
                                    opacity: 0,
                                    x: 20,
                                  }
                            }
                            animate={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              duration: reducedMotion ? 0 : 0.2,

                              delay: reducedMotion ? 0 : index * 0.04,
                            }}
                            onClick={(event) =>
                              handleNavigation(event, link.href)
                            }
                            aria-current={isActive ? "location" : undefined}
                            className={`pointer-events-auto flex min-h-12 w-full min-w-0 cursor-pointer touch-manipulation items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors sm:px-4 sm:py-3 sm:text-base ${
                              isActive
                                ? "border-violet-500/25 bg-violet-500/10 text-violet-400"
                                : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <Icon
                              size={21}
                              className={`pointer-events-none shrink-0 ${
                                isActive ? "text-violet-400" : "text-slate-500"
                              }`}
                            />

                            <span className="min-w-0 flex-1 wrap-break-word">
                              {link.name}
                            </span>

                            <ChevronRight
                              size={17}
                              className="pointer-events-none shrink-0 text-slate-500"
                            />
                          </motion.a>
                        );
                      })}
                    </nav>

                    {/* ==========================================
                        REUSABLE DRAWER CONTACT BUTTON
                    ========================================== */}

                    <div className="mt-5 w-full sm:mt-6">
                      <Button
                        type="button"
                        variant="primary"
                        size="md"
                        fullWidth
                        onClick={() => navigateTo("#contact")}
                        icon={<ArrowUpRight size={18} className="shrink-0" />}
                        iconPosition="right"
                      >
                        Let&apos;s Talk
                      </Button>
                    </div>
                  </div>

                  {/* ==========================================
                      DRAWER FOOTER
                  ========================================== */}

                  <div className="min-w-0 shrink-0 border-t border-white/10 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center sm:p-5">
                    {/* Availability */}

                    {personal.availableForWork && (
                      <div className="mb-2 flex items-center justify-center gap-2">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />

                          <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                        </span>

                        <span className="text-xs font-medium text-emerald-400">
                          Available for Work
                        </span>
                      </div>
                    )}

                    <p className="wrap-break-word text-xs text-slate-500">
                      {personal.role}
                    </p>

                    <p className="mt-1.5 text-[11px] text-slate-600">
                      Designed with passion.
                    </p>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
