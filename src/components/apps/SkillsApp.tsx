"use client";

import React, { useEffect, useRef, useState } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import StackIcon from "tech-stack-icons";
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
import { FiArrowDown, FiArrowUp } from "react-icons/fi";

type CategoryId = "security" | "backend" | "frontend" | "toolkit";

const CATEGORIES: {
  id: CategoryId;
  label: string;
  title: string;
  description: string;
  items: { name: string; icon: string; note: string }[];
}[] = [
  {
    id: "security",
    label: "Security & OS",
    title: "Security & Systems",
    description:
      "Working across Linux kernel tooling, DevOps automation, monitoring, and application assessment.",
    items: [
      { name: "Linux Systems", icon: "linux", note: "Kernel, eBPF & hardening" },
      { name: "Ubuntu", icon: "ubuntu", note: "Server & desktop workflows" },
      { name: "Bash Scripting", icon: "bash", note: "Automation & diagnostics" },
      { name: "Docker", icon: "docker", note: "Containerized services" },
      { name: "GitHub Actions", icon: "github", note: "CI/CD release pipelines" },
      { name: "Burp Suite", icon: "burp", note: "Web & mobile security testing" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    title: "Backend & Data",
    description:
      "Building APIs, event-driven services, and optimized data pipelines across production and research.",
    items: [
      { name: "Node.js", icon: "nodejs", note: "REST & real-time APIs" },
      { name: "Express.js", icon: "expressjs", note: "Service middleware" },
      { name: "Spring Boot", icon: "spring", note: "Microservices & Kafka" },
      { name: "Python", icon: "python", note: "Security tooling & Flask" },
      { name: "Java", icon: "java", note: "Enterprise backend systems" },
      { name: "PostgreSQL", icon: "postgresql", note: "Relational data modeling" },
      { name: "MongoDB", icon: "mongodb", note: "Aggregation & telemetry" },
      { name: "MySQL", icon: "mysql", note: "Transactional schemas" },
      { name: "Flask", icon: "flask", note: "Lightweight web & CTF apps" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    title: "Frontend Engineering",
    description:
      "Crafting responsive interfaces for security dashboards, identity verification, and web platforms.",
    items: [
      { name: "React.js", icon: "react", note: "Component architectures" },
      { name: "Next.js", icon: "nextjs", note: "App Router & SSR" },
      { name: "TypeScript", icon: "typescript", note: "Type-safe interfaces" },
      { name: "TailwindCSS", icon: "tailwindcss", note: "Design systems" },
      { name: "JavaScript", icon: "js", note: "Browser & WebAssembly" },
      { name: "HTML5 & CSS3", icon: "html5", note: "Semantic, accessible markup" },
    ],
  },
  {
    id: "toolkit",
    label: "Toolkit",
    title: "Professional Toolkit",
    description:
      "Core utilities for version control, API verification, reverse proxying, and package workflows.",
    items: [
      { name: "Git", icon: "git", note: "Branching & release history" },
      { name: "GitHub", icon: "github", note: "Code review & automation" },
      { name: "Postman", icon: "postman", note: "API contract testing" },
      { name: "Nginx", icon: "nginx", note: "Reverse proxy & TLS" },
      { name: "npm", icon: "npm", note: "Dependency management" },
    ],
  },
];

export default function SkillsApp() {
  const { windows } = useWindowContext();
  return (
    <Window id="skills" defaultSize={{ width: 960, height: 660 }}>
      {windows.skills.isOpen ? <SkillsContent /> : null}
    </Window>
  );
}

function SkillsContent() {
  const { wallpaperKey } = useSystemContext();
  const theme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<CategoryId>("security");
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
            setActiveCategory(entry.target.id as CategoryId);
          }
        }
      },
      { root, rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    for (const cat of CATEGORIES) {
      const el = root.querySelector(`#${cat.id}`);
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
        style={{ scaleX: shouldReduceMotion ? 0 : smoothProgress }}
        className="sticky top-0 left-0 right-0 z-30 h-[3px] origin-left bg-[var(--accent)]"
      />

      {/* Mobile sticky category pills */}
      <nav
        aria-label="Technology categories"
        style={{ backgroundColor: theme.heroBg }}
        className="sticky top-[3px] z-20 flex items-center gap-1.5 overflow-x-auto border-b border-white/10 px-4 py-2 text-white backdrop-blur-md @3xl:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CATEGORIES.map((c) => {
          const isActive = activeCategory === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => scrollTo(c.id)}
              className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </nav>

      {/* DARK HERO */}
      <section
        id="skills-top"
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
            Integrated Systems · Technical Stack
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Technologies &amp; Tools
          </h1>
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/80 sm:text-base">
            From Linux internals and security assessment to distributed backends
            and responsive web interfaces.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => scrollTo("security")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Browse stack</span>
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
              <p className="text-sm font-bold text-[var(--ink)]">Tech Stack</p>
              <p className="mt-1 text-xs text-[#61525d]">
                26 core tools &amp; frameworks
              </p>
            </div>
            <nav aria-label="Technology categories" className="mt-5">
              <ul className="space-y-1">
                {CATEGORIES.map((c) => {
                  const active = activeCategory === c.id;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => scrollTo(c.id)}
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
                        <span>{c.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <main className="min-w-0 space-y-16 pb-12">
            {CATEGORIES.map((cat) => (
              <section key={cat.id} id={cat.id} className="scroll-mt-14">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: scrollRef, once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="border-b border-[#e4ddd8] pb-3">
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                      {cat.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#61525d]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-2 divide-y divide-[#e4ddd8]">
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        className="group flex items-center justify-between gap-4 py-3.5 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="h-9 w-9 shrink-0 rounded-lg bg-[#ebe4df]/70 p-1.5 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                            {item.icon === "burp" ? (
                              <BurpIcon className="h-full w-full object-contain" />
                            ) : (
                              <StackIcon
                                name={item.icon}
                                className="h-full w-full object-contain"
                              />
                            )}
                          </div>
                          <span className="font-bold text-base text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text)]">
                            {item.name}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#61525d] text-right shrink-0">
                          {item.note}
                        </span>
                      </div>
                    ))}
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
            onClick={() => scrollTo("skills-top")}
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

const BurpIcon = ({ className }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/BurpSuite_logo.svg" className={className} alt="Burp Suite" />
);
