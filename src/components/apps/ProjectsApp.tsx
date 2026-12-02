"use client";

import React, { useEffect, useRef, useState } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import { currentProjects } from "@/data/currentProjects";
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
  FiFolder,
} from "react-icons/fi";

type GroupId = "cybersecurity" | "devops" | "fullstack";

interface ShowcaseProject {
  title: string;
  dates: string;
  category: string;
  stack: string;
  description: string;
  path: string;
  url?: string;
}

const ARCHIVE_PROJECTS: ShowcaseProject[] = [
  {
    title: "Web Domain Scanner & Service Discovery",
    dates: "2025",
    category: "Cybersecurity",
    stack: "Python · RustScan · Nmap · Gemini API",
    description:
      "Passive and active reconnaissance tool with AI-assisted wordlist generation, CDN tracking, and API endpoint detection.",
    path: "/Projects/Cyber_Security",
    url: "https://github.com/DaminduDeSilva/web-domain-scanner.git",
  },
  {
    title: "Cryptographic CTF Challenge — Web App",
    dates: "2025",
    category: "Cybersecurity",
    stack: "Python · Flask · AES · ECDSA",
    description:
      "Simulated security challenge featuring AES-encrypted credentials and ECDSA private-key recovery via nonce-reuse attack patterns.",
    path: "/Projects/Cyber_Security",
    url: "https://github.com/DaminduDeSilva/CTF-Challenge-Cryptography",
  },
  {
    title: "Android App Security Analysis",
    dates: "2025",
    category: "Cybersecurity",
    stack: "Burp Suite · JADX · APKTool · OWASP Mobile",
    description:
      "OWASP Mobile security assessment uncovering insecure local storage and weak authentication flows in InsecureBankv2.",
    path: "/Projects/Cyber_Security",
    url: "https://bit.ly/android-security-analysis",
  },
  {
    title: "CI-Insight: Unified CI/CD Intelligence",
    dates: "2026",
    category: "DevOps & Cloud",
    stack: "Next.js 16 · Tailwind CSS · App Router · DevSecOps",
    description:
      "AI-powered CI/CD intelligence platform unifying pipeline telemetry, automated security analysis, and DevSecOps workflows.",
    path: "/Projects/DevOps_Cloud",
    url: "https://github.com/Dark-Side-Mora/ci-insight-presentation",
  },
  {
    title: "Supply Chain Management Platform",
    dates: "2024 – 2025",
    category: "Full-stack",
    stack: "React.js · Node.js · MySQL",
    description:
      "End-to-end global logistics dashboard orchestrating railway and trucking transit operations from a unified control hub.",
    path: "/Projects/Full_Stack",
    url: "https://github.com/DaminduDeSilva/Supply-Chain-Management-System",
  },
];

const ALL_PROJECTS: ShowcaseProject[] = [
  ...currentProjects.map((p) => ({
    title: p.title,
    dates: p.dates,
    category: p.category,
    stack: p.stack,
    description: p.description,
    path: p.path,
    url: "url" in p ? p.url : undefined,
  })),
  ...ARCHIVE_PROJECTS,
];

const PROJECT_GROUPS: {
  id: GroupId;
  label: string;
  title: string;
  description: string;
  items: ShowcaseProject[];
}[] = [
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    title: "Cybersecurity & Research",
    description:
      "Intent-aware AI agent security, zero-knowledge identity verification, offensive recon, and risk assessments.",
    items: ALL_PROJECTS.filter((p) => p.path === "/Projects/Cyber_Security"),
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    title: "DevOps & CI/CD",
    description:
      "Pipeline intelligence, release automation, and DevSecOps observability.",
    items: ALL_PROJECTS.filter((p) => p.path === "/Projects/DevOps_Cloud"),
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    title: "Full-Stack & Distributed Systems",
    description:
      "Microservices, Hyperledger Fabric ledgers, booking platforms, and logistics engines.",
    items: ALL_PROJECTS.filter((p) => p.path === "/Projects/Full_Stack"),
  },
];

export default function ProjectsApp() {
  const { windows } = useWindowContext();
  return (
    <Window id="showcase" defaultSize={{ width: 980, height: 680 }}>
      {windows.showcase.isOpen ? <ProjectsContent /> : null}
    </Window>
  );
}

function ProjectsContent() {
  const { openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const theme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeGroup, setActiveGroup] = useState<GroupId>("cybersecurity");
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
            setActiveGroup(entry.target.id as GroupId);
          }
        }
      },
      { root, rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    for (const g of PROJECT_GROUPS) {
      const el = root.querySelector(`#${g.id}`);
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

  let runningIndex = 0;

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
        style={{ scaleX: shouldReduceMotion ? 0 : smoothProgress }}
        className="sticky top-0 left-0 right-0 z-30 h-[3px] origin-left bg-[var(--accent)]"
      />

      {/* Mobile sticky category pills */}
      <nav
        aria-label="Project categories"
        style={{ backgroundColor: theme.heroBg }}
        className="sticky top-[3px] z-20 flex items-center gap-1.5 overflow-x-auto border-b border-white/10 px-4 py-2 text-white backdrop-blur-md @3xl:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECT_GROUPS.map((g) => {
          const isActive = activeGroup === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => scrollTo(g.id)}
              className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </nav>

      {/* DARK HERO */}
      <section
        id="projects-top"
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
            Portfolio · {ALL_PROJECTS.length} Projects
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Selected Projects
          </h1>
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/80 sm:text-base">
            Security research, DevOps automation, and full-stack systems—all
            in one continuous scroll without digging through folders.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("cybersecurity")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Explore work</span>
              <FiArrowDown size={15} />
            </button>
            <button
              type="button"
              onClick={() =>
                openWindow("projects", { initialPath: "/Projects" })
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <FiFolder size={15} />
              <span>Open in Files</span>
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
              <p className="text-sm font-bold text-[var(--ink)]">Categories</p>
              <p className="mt-1 text-xs text-[#61525d]">
                {ALL_PROJECTS.length} documented builds
              </p>
            </div>
            <nav aria-label="Project categories" className="mt-5">
              <ul className="space-y-1">
                {PROJECT_GROUPS.map((g) => {
                  const active = activeGroup === g.id;
                  return (
                    <li key={g.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(g.id)}
                        className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                          active
                            ? "font-bold text-[var(--ink)]"
                            : "text-[#61525d] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`h-2 w-2 rounded-full transition-colors ${
                              active ? "bg-[var(--accent)]" : "bg-[#cfc5bf]"
                            }`}
                          />
                          <span>{g.label}</span>
                        </span>
                        <span className="font-mono text-[11px] text-[#61525d]">
                          {g.items.length}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <main className="min-w-0 space-y-16 pb-12">
            {PROJECT_GROUPS.map((group) => (
              <section key={group.id} id={group.id} className="scroll-mt-14">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: scrollRef, once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="border-b border-[#e4ddd8] pb-3">
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                      {group.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#61525d]">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-2 divide-y divide-[#e4ddd8]">
                    {group.items.map((project) => {
                      runningIndex += 1;
                      const num = String(runningIndex).padStart(2, "0");
                      return (
                        <article
                          key={project.title}
                          className="group py-5 transition-colors"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div className="flex items-baseline gap-3">
                              <span className="font-mono text-xs font-bold text-[var(--accent)]">
                                {num}
                              </span>
                              <h3 className="text-lg font-bold text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text)]">
                                {project.title}
                              </h3>
                            </div>
                            <span className="text-xs font-medium text-[#61525d]">
                              {project.category} · {project.dates}
                            </span>
                          </div>

                          <p className="mt-1.5 pl-7 max-w-[68ch] text-sm leading-relaxed text-[#4b4248]">
                            {project.description}
                          </p>

                          <div className="mt-3 pl-7 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.split(" · ").map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full bg-[#ebe4df] px-2.5 py-0.5 text-[11px] font-medium text-[#4b4248] transition-colors group-hover:bg-[#e2d7d0] group-hover:text-[var(--ink)]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center gap-4">
                              <button
                                type="button"
                                onClick={() =>
                                  openWindow("projects", {
                                    initialPath: project.path,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#61525d] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                              >
                                <FiFolder size={13} />
                                <span>Files</span>
                              </button>
                              {project.url && (
                                <a
                                  href={project.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-text)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                                >
                                  <span>View source</span>
                                  <FiArrowUpRight size={14} />
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </motion.div>
              </section>
            ))}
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
            onClick={() => scrollTo("projects-top")}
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
