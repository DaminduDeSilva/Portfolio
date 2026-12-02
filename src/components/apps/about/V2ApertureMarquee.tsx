"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  FiArrowDown,
  FiArrowUp,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from "react-icons/fi";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import { profile } from "@/data/profile";
import AboutSections, {
  ABOUT_SECTIONS,
  AboutSectionId,
} from "./AboutSections";

/**
 * Dark-to-Light Aperture + Kinetic Marquee About Page
 * Single large circular portrait with cursor-reactive 3D tilt & hero spotlight,
 * full-width responsive editorial layout below, mobile section bar, and Back-to-Top pill.
 */
export default function V2ApertureMarquee() {
  const { openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const theme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  const scrollRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState<AboutSectionId>("intro");
  const [showTopBtn, setShowTopBtn] = useState(false);

  const { scrollYProgress } = useScroll({ container: scrollRef });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowTopBtn(latest > 0.18);
  });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroStageRef,
    container: scrollRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroProgress, {
    stiffness: 150,
    damping: 26,
  });

  const { scrollYProgress: expProgress } = useScroll({
    target: experienceRef,
    container: scrollRef,
    offset: ["start 0.85", "end 0.55"],
  });
  const expLineScale = useSpring(expProgress, {
    stiffness: 160,
    damping: 26,
  });

  // Cursor-reactive 3D tilt + hero spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(45);
  const tiltRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 220,
    damping: 24,
  });
  const tiltRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 220,
    damping: 24,
  });
  const heroSpotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX}% ${spotY}%, ${theme.spotlightRgba}, transparent 70%)`;

  // Portrait scroll motion (avoid img scale > 1.05 + will-change-transform so Chrome keeps HiDPI crispness)
  const apertureScale = useTransform(smoothHero, [0, 0.6, 1], [0.97, 1.02, 0.92]);
  const imgZoom = useTransform(smoothHero, [0, 1], [1.04, 1]);
  const bgTransition = useTransform(
    smoothHero,
    [0.25, 0.85],
    [theme.heroBg, "#f7f5f2"]
  );

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as AboutSectionId);
          }
        }
      },
      { root, rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    for (const s of ABOUT_SECTIONS) {
      const el = root.querySelector(`#${s.id}`);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    spotX.set(nx * 100);
    spotY.set(ny * 100);
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
  };

  const handleHeroPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: AboutSectionId) => {
    const el = scrollRef.current?.querySelector(`#${id}`);
    el?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <motion.div
      ref={scrollRef}
      style={
        shouldReduceMotion
          ? { backgroundColor: "#f7f5f2" }
          : { backgroundColor: bgTransition }
      }
      className="@container font-ubuntu relative h-full w-full overflow-y-auto overflow-x-hidden text-[var(--ink)]"
    >
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: shouldReduceMotion ? 0 : smoothProgress,
          backgroundColor: "var(--accent)",
        }}
        className="sticky top-0 left-0 right-0 z-30 h-[3px] origin-left"
      />

      {/* Mobile compact sticky section pills */}
      <nav
        aria-label="About sections"
        style={{ backgroundColor: theme.heroBg }}
        className="sticky top-[3px] z-20 flex items-center gap-1.5 overflow-x-auto border-b border-white/10 px-4 py-2 text-white backdrop-blur-md @3xl:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {ABOUT_SECTIONS.map((s) => {
          const isActive = activeSection === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToSection(s.id)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </nav>

      {/* DARK HERO MATCHED TO WALLPAPER */}
      <section
        id="intro"
        ref={heroStageRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        style={{ background: theme.heroGradient }}
        className="relative overflow-hidden px-5 pt-8 pb-12 text-white @2xl:px-12 @2xl:pt-14 @2xl:pb-24 @4xl:px-16"
      >
        {/* Cursor-following subtle radial spotlight */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: heroSpotlight }}
            className="pointer-events-none absolute inset-0"
          />
        )}

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center justify-items-center gap-7 @2xl:grid-cols-[auto_minmax(0,1fr)] @2xl:justify-items-start @2xl:gap-14 @4xl:gap-20">
          {/* Single large borderless circular portrait with soft ambient halo + 3D tilt */}
          <div
            style={{ perspective: 900 }}
            className="relative mx-auto @2xl:mx-0"
          >
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle, ${theme.portraitGlow} 0%, transparent 70%)`,
              }}
              className="pointer-events-none absolute -inset-6 rounded-full blur-2xl"
            />
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: apertureScale,
                      rotateX: tiltRotateX,
                      rotateY: tiltRotateY,
                    }
              }
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-square w-48 overflow-hidden rounded-full shadow-2xl shadow-black/50 sm:w-56 @2xl:w-72 @4xl:w-84"
            >
              <motion.img
                src="/me.jpeg"
                alt={profile.name}
                style={
                  shouldReduceMotion
                    ? { transformOrigin: "50% 15%" }
                    : { scale: imgZoom, transformOrigin: "50% 15%" }
                }
                className="h-full w-full object-cover object-[50%_5%]"
              />
            </motion.div>
          </div>

          <div className="min-w-0 w-full text-center @2xl:text-left">
            <p className="text-xs font-medium text-[var(--accent)] sm:text-sm">
              {profile.role}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl @2xl:text-5xl @4xl:text-6xl">
              {profile.name}
            </h1>
            <p className="mx-auto mt-4 max-w-[58ch] text-sm leading-relaxed text-white/80 sm:text-base @2xl:mx-0 @2xl:mt-5 @2xl:text-lg">
              Building secure infrastructure and DevOps pipelines while
              researching intent-aware controls for AI agent actions.
            </p>
            <div className="mt-6 flex flex-nowrap items-center justify-center gap-2 sm:gap-3 @2xl:mt-8 @2xl:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-white sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <span>Explore</span>
                <FiArrowDown size={14} />
              </button>
              <button
                type="button"
                onClick={() => openWindow("resume")}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-white sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <FiFileText size={14} />
                <span>Resume</span>
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-white sm:h-10 sm:w-10"
              >
                <FiGithub size={16} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-white sm:h-10 sm:w-10"
              >
                <FiLinkedin size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WARM PAPER EDITORIAL BODY */}
      <div
        className="bg-[#f7f5f2] px-5 py-10 @2xl:px-12 @2xl:py-14 @4xl:px-16"
        style={{
          backgroundImage:
            "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 @3xl:grid-cols-[220px_minmax(0,1fr)] @3xl:gap-12 @4xl:grid-cols-[250px_minmax(0,1fr)] @4xl:gap-16">
          <aside className="hidden @3xl:block @3xl:sticky @3xl:top-12 @3xl:self-start">
            <div className="border-b border-[#e4ddd8] pb-4">
              <p className="text-sm font-bold text-[var(--ink)]">{profile.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#61525d]">
                <FiMapPin size={11} className="shrink-0 text-[var(--accent)]" />
                <span>{profile.location}</span>
              </p>
              <p className="mt-2 text-xs font-medium text-[var(--accent-text)]">
                UoM CSE · CGPA {profile.cgpa}
              </p>
            </div>

            <nav aria-label="About sections" className="mt-5">
              <ul className="space-y-1">
                {ABOUT_SECTIONS.map((s) => {
                  const isActive = activeSection === s.id;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(s.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                          isActive
                            ? "font-bold text-[var(--ink)]"
                            : "text-[#61525d] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive ? "bg-[var(--accent)]" : "bg-[#cfc5bf]"
                          }`}
                        />
                        <span>{s.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <main className="min-w-0 space-y-20">
            <AboutSections
              scrollRef={scrollRef}
              experienceRef={experienceRef}
              expLineScale={expLineScale}
              shouldReduceMotion={shouldReduceMotion}
              cgpa={profile.cgpa}
            />
          </main>
        </div>
      </div>

      {/* Floating Back to Top pill */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => scrollToSection("intro")}
            aria-label="Back to top"
            className="sticky bottom-5 float-right mr-6 mb-5 inline-flex items-center gap-1.5 rounded-full bg-[#300a24] px-3.5 py-2 text-xs font-medium text-white shadow-lg shadow-[#300a24]/25 transition-colors hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <FiArrowUp size={13} />
            <span>Top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
