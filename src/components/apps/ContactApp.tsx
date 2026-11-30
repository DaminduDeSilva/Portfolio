"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import Window from "../desktop/Window";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { profile } from "@/data/profile";

export default function ContactApp() {
  const { wallpaperKey } = useSystemContext();
  const theme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);
  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${spotX}% ${spotY}%, ${theme.spotlightRgba}, transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    {
      label: "GitHub",
      value: "github.com/DaminduDeSilva",
      href: profile.github,
      icon: FiGithub,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/damindu-de-silva",
      href: profile.linkedin,
      icon: FiLinkedin,
    },
    {
      label: "Website",
      value: "damindu.work",
      href: profile.website,
      icon: FiGlobe,
    },
  ];

  return (
    <Window id="contact" defaultSize={{ width: 900, height: 640 }}>
      <div className="font-ubuntu relative flex h-full w-full flex-col overflow-y-auto overflow-x-hidden bg-[#f7f5f2] text-[var(--ink)]">
        {/* Deep wallpaper-synced hero header */}
        <section
          onPointerMove={handlePointerMove}
          style={{ background: theme.heroGradient }}
          className="relative shrink-0 overflow-hidden px-6 py-10 text-white sm:px-10 sm:py-12"
        >
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlight }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          <div className="relative mx-auto max-w-4xl">
            <p className="text-xs font-medium text-[var(--accent)] sm:text-sm">
              Contact · {profile.name}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-white/80 sm:text-base">
              Open to security engineering, DevOps, and software roles, or
              collaborating on interesting systems projects.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/70">
              <FiMapPin size={12} className="text-[var(--accent)]" />
              <span>{profile.location}</span>
            </p>
          </div>
        </section>

        {/* Warm paper editorial contact rows */}
        <section
          className="flex-1 px-6 py-8 sm:px-10 sm:py-10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="mx-auto max-w-4xl divide-y divide-[#e4ddd8] border-y border-[#e4ddd8]">
            {/* Primary Email row with one-click copy */}
            <div className="group flex flex-wrap items-center justify-between gap-4 py-5">
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 items-center gap-4 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <FiMail size={20} className="shrink-0 text-[var(--accent)]" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#61525d]">Email</p>
                  <p className="truncate text-lg font-bold text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text)]">
                    {profile.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#cfc5bf] bg-[#f7f5f2] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <FiCheck size={13} className="text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>Send mail</span>
                  <FiArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Social / web rows */}
            {links.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <Icon size={20} className="shrink-0 text-[var(--accent)]" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#61525d]">
                      {label}
                    </p>
                    <p className="truncate text-lg font-bold text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text)]">
                      {value}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-text)] opacity-80 transition-opacity group-hover:opacity-100">
                  <span>Open</span>
                  <FiArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </Window>
  );
}
