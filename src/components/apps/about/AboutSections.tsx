"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiAward,
  FiCheck,
  FiCopy,
  FiFolder,
  FiMail,
} from "react-icons/fi";
import { useWindowContext } from "@/contexts/WindowContext";
import { achievements } from "@/data/achievements";
import { certifications, profile } from "@/data/profile";
import { currentProjects } from "@/data/currentProjects";

export const ABOUT_SECTIONS = [
  { id: "intro", label: "Intro", cmd: "whoami" },
  { id: "about", label: "About", cmd: "cat bio.md" },
  { id: "experience", label: "Experience", cmd: "slt_devops" },
  { id: "education", label: "Education", cmd: "uom_cse" },
  { id: "projects", label: "Selected Work", cmd: "ebpf_security" },
  { id: "awards", label: "Awards", cmd: "ls certs/" },
] as const;

export type AboutSectionId = (typeof ABOUT_SECTIONS)[number]["id"];

const VOLUNTEERING = [
  {
    title: "Cyber Rush Dev Team",
    year: "2025",
    detail: "Designed interactive cryptography CTF challenges.",
  },
  {
    title: "CSE 40 Logistics Committee",
    year: "2025",
    detail: "Organized the 40th anniversary of the UoM CSE Department.",
  },
  {
    title: "IESL Robogames",
    year: "2024 / 2025",
    detail: "Logistics team member for Sri Lanka's largest robotics competition.",
  },
] as const;

interface AboutSectionsProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  experienceRef?: React.RefObject<HTMLElement | null>;
  expLineScale?: ReturnType<typeof import("framer-motion").useSpring>;
  shouldReduceMotion: boolean | null;
  cgpa: string;
}

export default function AboutSections({
  scrollRef,
  experienceRef,
  expLineScale,
  shouldReduceMotion,
  cgpa,
}: AboutSectionsProps) {
  const { openWindow } = useWindowContext();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      openWindow("contact");
    }
  };

  const revealProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { root: scrollRef, once: true, amount: 0.12 },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <>
      {/* ABOUT */}
      <section id="about" className="scroll-mt-14">
        <motion.div {...revealProps()}>
          <h2 className="border-b border-[#e4ddd8] pb-3 text-2xl font-bold tracking-tight">
            About
          </h2>

          {/* Editorial thesis pull-quote */}
          <blockquote className="mt-6 border-l-2 border-[var(--accent)] pl-5 text-xl font-semibold leading-snug tracking-tight text-[var(--ink)] sm:text-2xl">
            Securing systems from the Linux kernel up to AI agents.
          </blockquote>

          <div className="mt-6 grid grid-cols-1 gap-6 text-base leading-relaxed text-[#4b4248] lg:grid-cols-2">
            <p>
              I&apos;m a final-year Computer Science &amp; Engineering
              undergraduate at the University of Moratuwa, specializing in
              cybersecurity. My work sits at the intersection of systems
              engineering, infrastructure automation, and security tooling.
            </p>
            <p>
              I enjoy working with Linux systems and production environments,
              from securing web services and monitoring application health to
              designing access rules for AI agent tool execution.
            </p>
          </div>
        </motion.div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" ref={experienceRef} className="scroll-mt-14">
        <motion.div {...revealProps()}>
          <h2 className="border-b border-[#e4ddd8] pb-3 text-2xl font-bold tracking-tight">
            Experience
          </h2>
        </motion.div>

        <div className="relative mt-8 pl-7">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-[2px] bg-[#e4ddd8]"
          />
          {!shouldReduceMotion && expLineScale && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: expLineScale }}
              className="absolute top-2 bottom-2 left-[5px] w-[2px] origin-top bg-[var(--accent)]"
            />
          )}

          <motion.div {...revealProps(0.05)} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-7 h-3 w-3 rounded-full border-2 border-[#f7f5f2] bg-[var(--accent)] ring-2 ring-[var(--accent)]/25"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-[var(--ink)]">
                DevOps Engineer Intern
              </h3>
              <span className="text-sm font-medium text-[#61525d]">
                Dec 2025 – May 2026
              </span>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-[var(--accent-text)]">
              Sri Lanka Telecom PLC
            </p>
            <ul className="mt-4 max-w-[65ch] space-y-2.5 text-sm leading-relaxed text-[#4b4248]">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/70" />
                <span>
                  Built and deployed a MySLT monitoring dashboard that brings
                  server health metrics and application logs together in one view.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/70" />
                <span>
                  Collected MySLT server metrics through SNMP and forwarded
                  application logs with Fluent Bit to the monitoring server for
                  processing and display.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/70" />
                <span>
                  Deployed SLT Career Portal and ProHub on IIS, resolved
                  authentication and routing issues, and automated releases
                  with GitHub Actions.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/70" />
                <span>
                  Configured Nagios Core to monitor system health and
                  integrated n8n workflows for automated alerts.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="scroll-mt-14">
        <motion.div {...revealProps()}>
          <h2 className="border-b border-[#e4ddd8] pb-3 text-2xl font-bold tracking-tight">
            Education
          </h2>
          <div className="mt-2 divide-y divide-[#e4ddd8]">
            <div className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-[var(--ink)]">
                  BSc. Engineering (Hons) in Computer Science and Engineering
                </h3>
                <span className="text-sm text-[#61525d]">2023 – Present</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#4b4248]">
                University of Moratuwa
              </p>
              <p className="mt-2 text-sm font-semibold text-[var(--accent-text)]">
                CGPA {cgpa} · Cybersecurity specialization
              </p>
            </div>

            <div className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-[var(--ink)]">
                  G.C.E. Advanced Level Examination
                </h3>
                <span className="text-sm text-[#61525d]">2021</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#4b4248]">
                Maliyadeva College, Kurunegala
              </p>
              <p className="mt-2 text-sm text-[#61525d]">
                Physical Science Stream — 3 As (Distinction) · Z-score 2.3958 ·
                Island Rank 262
              </p>
              <p className="mt-1 text-sm text-[#61525d]">
                G.C.E. O/L 2018 — 9 As
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-14">
        <motion.div {...revealProps()}>
          <div className="flex items-baseline justify-between border-b border-[#e4ddd8] pb-3">
            <h2 className="text-2xl font-bold tracking-tight">Selected Work</h2>
            <button
              type="button"
              onClick={() => openWindow("projects")}
              className="text-sm font-medium text-[var(--accent-text)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              Browse all in Files
            </button>
          </div>

          <div className="mt-2 divide-y divide-[#e4ddd8]">
            {currentProjects.map((project, index) => (
              <motion.article
                key={project.title}
                {...revealProps(index * 0.04)}
                className="group py-5 transition-colors"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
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
                            <span>Open in Files</span>
                          </button>
                          {"url" in project && (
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
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* AWARDS & CERTIFICATIONS */}
      <section id="awards" className="scroll-mt-14">
        <motion.div {...revealProps()}>
          <h2 className="border-b border-[#e4ddd8] pb-3 text-2xl font-bold tracking-tight">
            Awards &amp; Certifications
          </h2>

          <div className="mt-2 divide-y divide-[#e4ddd8]">
            {achievements.map((achievement) => (
              <button
                key={achievement.certificate}
                type="button"
                onClick={() =>
                  openWindow("imageviewer", {
                    link: achievement.certificate,
                    name: achievement.title,
                  })
                }
                className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <FiAward
                    size={18}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text)]">
                      {achievement.title}
                    </p>
                    <p className="mt-0.5 text-sm text-[#61525d]">
                      {achievement.organizer} · {achievement.year}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-[var(--accent-text)] opacity-80 transition-opacity group-hover:opacity-100">
                  Certificate
                </span>
              </button>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="text-sm font-bold text-[#61525d]">Certifications</h3>
            <ul className="mt-3 divide-y divide-[#e4ddd8] border-y border-[#e4ddd8]">
              {certifications.map((certificate) => (
                <li key={certificate.url}>
                  <a
                    href={certificate.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent-text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>
                      {certificate.title}{" "}
                      <span className="font-normal text-[#61525d]">
                        — {certificate.issuer}
                      </span>
                    </span>
                    <FiArrowUpRight
                      size={15}
                      className="shrink-0 text-[var(--accent-text)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* VOLUNTEERING & LEADERSHIP */}
      <section className="scroll-mt-14">
        <motion.div {...revealProps()}>
          <h2 className="border-b border-[#e4ddd8] pb-3 text-2xl font-bold tracking-tight">
            Volunteering &amp; Leadership
          </h2>
          <div className="mt-2 divide-y divide-[#e4ddd8]">
            {VOLUNTEERING.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-[var(--ink)]">{item.title}</p>
                  <p className="mt-0.5 text-sm text-[#4b4248]">{item.detail}</p>
                </div>
                <span className="shrink-0 text-xs font-medium text-[#61525d]">
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* EDITORIAL FOOTER */}
      <footer className="border-t border-[#e4ddd8] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#61525d]">
            Want to collaborate or discuss security &amp; DevOps?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-[#cfc5bf] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              {copied ? (
                <>
                  <FiCheck size={14} className="text-green-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FiCopy size={14} />
                  <span>Copy email</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => openWindow("skills")}
              className="rounded-full border border-[#cfc5bf] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              View Skills
            </button>
            <button
              type="button"
              onClick={() => openWindow("contact")}
              className="inline-flex items-center gap-2 rounded-full bg-[#300a24] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4a1238] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              <FiMail size={14} />
              <span>Get in touch</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
