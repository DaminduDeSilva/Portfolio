"use client";

import React, { useEffect, useRef, useState } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/profile";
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
  FiArrowUpRight,
  FiAward,
  FiExternalLink,
} from "react-icons/fi";

type SectionId = "awards" | "certifications";

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: "awards", label: "Awards & Finals" },
  { id: "certifications", label: "Certifications" },
];

export default function AchievementsApp() {
  const { windows } = useWindowContext();
  return (
    <Window id="achievements" defaultSize={{ width: 960, height: 660 }}>
      {windows.achievements.isOpen ? <AchievementsContent /> : null}
    </Window>
  );
}

function AchievementsContent() {
  const { openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const theme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState<SectionId>("awards");
  const [showTopBtn, setShowTopBtn] = useState(false);

  const { scrollYProgress } = useScroll({ container: scrollRef });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowTopBtn(latest > 0.2);
  });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    container: scrollRef,
    offset: ["start start", "end start"],
  });
  const bgTransition = useTransform(
    heroProgress,
    [0.2, 0.85],
    [theme.heroBg, "#f7f5f2"]
  );

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(45);
  const spotlight = useMotionTemplate`radial-gradient(480px circle at ${spotX}% ${spotY}%, ${theme.spotlightRgba}, transparent 70%)`;

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        }
      },
      { root, rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    for (const s of SECTIONS) {
      const el = root.querySelector(`#${s.id}`);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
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

      {/* Mobile sticky section pills */}
      <nav
        aria-label="Achievement sections"
        style={{ backgroundColor: theme.heroBg }}
        className="sticky top-[3px] z-20 flex items-center gap-1.5 overflow-x-auto border-b border-white/10 px-4 py-2 text-white backdrop-blur-md @3xl:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SECTIONS.map((s) => {
          const isActive = activeSection === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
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

      {/* DARK HERO */}
      <section
        id="achievements-top"
        ref={heroRef}
        onPointerMove={(e) => {
          if (shouldReduceMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          spotX.set(((e.clientX - rect.left) / rect.width) * 100);
          spotY.set(((e.clientY - rect.top) / rect.height) * 100);
        }}
        style={{ background: theme.heroGradient }}
        className="relative overflow-hidden px-5 pt-10 pb-14 text-white @2xl:px-12 @2xl:pt-14 @2xl:pb-20 @4xl:px-16"
      >
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0"
          />
        )}
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-medium text-[var(--accent)] sm:text-sm">
            Honors &amp; Credentials · {achievements.length} Awards
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Achievements &amp; Certifications
          </h1>
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/80 sm:text-base">
            National cybersecurity CTFs, engineering hackathons, and verified
            technical certifications. Click any award to inspect its certificate.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => scrollTo("awards")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Browse awards</span>
              <FiArrowDown size={15} />
            </button>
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
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 @3xl:grid-cols-[210px_minmax(0,1fr)] @3xl:gap-12 @4xl:grid-cols-[240px_minmax(0,1fr)] @4xl:gap-16">
          <aside className="hidden @3xl:block @3xl:sticky @3xl:top-12 @3xl:self-start">
            <div className="border-b border-[#e4ddd8] pb-4">
              <p className="text-sm font-bold text-[var(--ink)]">Recognition</p>
              <p className="mt-1 text-xs text-[#61525d]">
                {achievements.length} competition awards ·{" "}
                {certifications.length} certs
              </p>
            </div>
            <nav aria-label="Achievement sections" className="mt-5">
              <ul className="space-y-1">
                {SECTIONS.map((s) => {
                  const active = activeSection === s.id;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(s.id)}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                          active
                            ? "font-bold text-[var(--ink)]"
                            : "text-[#61525d] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            active ? "bg-[var(--accent)]" : "bg-[#cfc5bf]"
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

          <main className="min-w-0 space-y-16 pb-12">
            {/* AWARDS */}
            <section id="awards" className="scroll-mt-14">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ root: scrollRef, once: true, amount: 0.1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="border-b border-[#e4ddd8] pb-3">
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                    Awards &amp; Competition Finals
                  </h2>
                  <p className="mt-1.5 text-sm text-[#61525d]">
                    Click any row to open its certificate in the image viewer.
                  </p>
                </div>

                <div className="mt-2 divide-y divide-[#e4ddd8]">
                  {achievements.map((achievement, index) => (
                    <button
                      key={achievement.certificate}
                      type="button"
                      onClick={() =>
                        openWindow("imageviewer", {
                          link: achievement.certificate,
                          name: achievement.title,
                        })
                      }
                      className="group flex w-full items-center justify-between gap-4 py-4.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span className="mt-1 font-mono text-xs font-bold text-[var(--accent)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <FiAward
                          size={19}
                          className="mt-0.5 shrink-0 text-[var(--accent)]"
                        />
                        <div className="min-w-0">
                          <p className="text-base font-bold text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text)]">
                            {achievement.title}
                          </p>
                          <p className="mt-0.5 text-sm text-[#61525d]">
                            {achievement.organizer} · {achievement.year}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-text)] opacity-85 transition-opacity group-hover:opacity-100">
                        <span>
                          {"certificateLabel" in achievement
                            ? achievement.certificateLabel
                            : "View certificate"}
                        </span>
                        <FiExternalLink size={12} />
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* CERTIFICATIONS */}
            <section id="certifications" className="scroll-mt-14">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ root: scrollRef, once: true, amount: 0.1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="border-b border-[#e4ddd8] pb-3">
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                    Professional Certifications
                  </h2>
                  <p className="mt-1.5 text-sm text-[#61525d]">
                    Verified online coursework and security training.
                  </p>
                </div>

                <ul className="mt-2 divide-y divide-[#e4ddd8]">
                  {certifications.map((certificate, index) => (
                    <li key={certificate.url}>
                      <a
                        href={certificate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 py-4 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                      >
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="font-mono text-xs font-bold text-[var(--accent)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-base font-bold transition-transform duration-200 group-hover:translate-x-1">
                            {certificate.title}{" "}
                            <span className="text-sm font-normal text-[#61525d]">
                              — {certificate.issuer}
                            </span>
                          </span>
                        </div>
                        <FiArrowUpRight
                          size={15}
                          className="shrink-0 text-[var(--accent-text)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </section>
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
            onClick={() => scrollTo("achievements-top")}
            aria-label="Back to top"
            className="sticky bottom-5 float-right mr-6 mb-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-2 text-xs font-medium text-white shadow-lg shadow-[#300a24]/25 transition-colors hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            <FiArrowUp size={13} />
            <span>Top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
