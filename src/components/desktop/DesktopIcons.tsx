"use client";

import React, { useEffect, useState } from "react";
import { useWindowContext, AppId } from "@/contexts/WindowContext";
import { useSystemContext, WallpaperKey } from "@/contexts/SystemContext";
import { BsFiletypePdf, BsSearch } from "react-icons/bs";
import {
  FiUser,
  FiFileText,
  FiMail,
  FiLayers,
  FiSettings,
  FiWifi,
  FiBattery,
  FiArrowUpRight,
  FiX,
  FiAward,
} from "react-icons/fi";
import { FaTerminal } from "react-icons/fa";
import { FcFolder } from "react-icons/fc";

const MATERIAL_YOU: Record<
  WallpaperKey,
  {
    widgetBg: string;
    widgetBorder: string;
    tileBg: string;
    accentPill: string;
    pillBg: string;
  }
> = {
  ubuntuDefault: {
    widgetBg: "rgba(56, 14, 42, 0.72)",
    widgetBorder: "rgba(233, 84, 32, 0.28)",
    tileBg: "rgba(66, 18, 50, 0.78)",
    accentPill: "var(--accent)",
    pillBg: "rgba(44, 10, 32, 0.78)",
  },
  ubuntuPurple: {
    widgetBg: "rgba(52, 16, 74, 0.72)",
    widgetBorder: "rgba(192, 132, 252, 0.30)",
    tileBg: "rgba(62, 20, 88, 0.78)",
    accentPill: "#a855f7",
    pillBg: "rgba(40, 12, 58, 0.78)",
  },
  darkminimal: {
    widgetBg: "rgba(30, 41, 59, 0.78)",
    widgetBorder: "rgba(148, 163, 184, 0.26)",
    tileBg: "rgba(38, 50, 68, 0.82)",
    accentPill: "var(--accent)",
    pillBg: "rgba(15, 23, 42, 0.82)",
  },
};

export default function DesktopIcons() {
  const { openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const m3 = MATERIAL_YOU[wallpaperKey] ?? MATERIAL_YOU.ubuntuDefault;

  const [time, setTime] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [mobileSearch, setMobileSearch] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      );
      setDateStr(
        now.toLocaleDateString([], {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
      );
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  const icons = [
    {
      id: "resume",
      label: "Resume.pdf",
      mobileLabel: "Resume",
      icon: <BsFiletypePdf size={34} className="text-red-400" />,
      mobileIcon: <BsFiletypePdf size={24} className="text-red-300" />,
    },
    {
      id: "about_me",
      label: "About_me.html",
      mobileLabel: "About Me",
      icon: <FiUser size={34} className="text-[var(--accent)]" />,
      mobileIcon: <FiUser size={24} className="text-[var(--accent-soft-text)]" />,
    },
    {
      id: "skills",
      label: "technologies.html",
      mobileLabel: "Tech Stack",
      icon: <FiFileText size={40} className="text-[var(--accent)]" />,
      mobileIcon: <FiFileText size={24} className="text-[var(--accent-soft-text)]" />,
    },
    {
      id: "projects",
      label: "Projects.html",
      mobileLabel: "Projects",
      icon: <FiLayers size={34} className="text-[var(--accent)]" />,
      mobileIcon: <FiLayers size={24} className="text-[var(--accent-soft-text)]" />,
    },
    {
      id: "achievements",
      label: "Achievements.html",
      mobileLabel: "Awards",
      icon: <FiAward size={34} className="text-[var(--accent)]" />,
      mobileIcon: <FiAward size={24} className="text-[var(--accent-soft-text)]" />,
    },
    {
      id: "contact",
      label: "Contact",
      mobileLabel: "Contact",
      icon: <FiMail size={34} className="text-[var(--accent)]" />,
      mobileIcon: <FiMail size={24} className="text-[var(--accent-soft-text)]" />,
    },
    {
      id: "files",
      label: "Files",
      mobileLabel: "Files",
      icon: <FcFolder size={38} className="drop-shadow-sm" />,
      mobileIcon: <FcFolder size={26} />,
    },
  ];

  const mobileExtras: {
    id: AppId;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "terminal",
      label: "Terminal",
      icon: <FaTerminal size={21} className="text-white/90" />,
    },
    {
      id: "settings",
      label: "Theme",
      icon: <FiSettings size={23} className="text-white/90" />,
    },
  ];

  const openIcon = (id: string) => {
    if (id === "about_me") openWindow("about");
    if (id === "resume") openWindow("resume");
    if (id === "projects") openWindow("showcase");
    if (id === "achievements") openWindow("achievements");
    if (id === "skills") openWindow("skills");
    if (id === "contact") openWindow("contact");
    if (id === "files") openWindow("projects", { initialPath: "/" });
  };

  const query = mobileSearch.trim().toLowerCase();
  const filteredMobileIcons = icons.filter((icon) =>
    `${icon.mobileLabel} ${icon.label}`.toLowerCase().includes(query),
  );
  const filteredMobileExtras = mobileExtras.filter((extra) =>
    `${extra.label} ${extra.id}`.toLowerCase().includes(query),
  );

  return (
    <>
      {/* MODERN ANDROID 15 / MATERIAL YOU HOME SCREEN (< sm) */}
      <div className="sm:hidden font-ubuntu absolute inset-0 z-0 flex flex-col justify-between px-4 pt-2 pb-28 overflow-y-auto select-none">
        <div>
          {/* Android 15 Status Bar */}
          <div className="flex items-center justify-between px-1.5 pb-2.5 text-xs font-medium text-white/90">
            <span>{time}</span>
            <div className="flex items-center gap-2 text-white/85">
              <span className="text-[10px] font-semibold tracking-tight">
                5G
              </span>
              <FiWifi size={13} />
              <FiBattery size={14} />
            </div>
          </div>

          {/* Unified 4-column Android Launcher Grid (4x2 Widget + 4x1 Space + 4x1 Search + 1x1 Icons) */}
          <div className="grid w-full grid-cols-4 auto-rows-[74px] gap-3">
            {/* 4x2 About Me Hero Widget (inset slightly so left/right edges align with icon badges) */}
            <div className="col-span-4 row-span-2 px-2.5">
              <div
                style={{
                  backgroundColor: m3.widgetBg,
                  borderColor: m3.widgetBorder,
                }}
                className="flex h-full w-full items-center justify-between gap-4 rounded-[26px] border px-5 py-4 text-left backdrop-blur-2xl shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => openWindow("about")}
                  className="min-w-0 flex-1 text-left active:opacity-80 transition-opacity"
                >
                  <p className="text-[11px] font-medium text-white/70">
                    {dateStr}
                  </p>
                  <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white truncate">
                    Damindu De Silva
                  </h2>
                  <p className="mt-0.5 text-xs text-white/80 truncate">
                    Cybersecurity · DevOps · UoM CSE
                  </p>
                  <span
                    style={{ backgroundColor: m3.accentPill }}
                    className="mt-2.5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                  >
                    <span>About Me</span>
                    <FiArrowUpRight size={12} />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openWindow("about")}
                  aria-label="Open About Me"
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20 shadow-lg active:scale-95 transition-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/me.jpeg"
                    alt="Damindu De Silva"
                    className="h-full w-full object-cover object-[50%_5%]"
                  />
                </button>
              </div>
            </div>

            {/* 4x1 Empty Space */}
            <div className="col-span-4 row-span-1" aria-hidden="true" />

            {/* 4x1 Search Bar (inset to match About Me card & outer icon edges) */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (filteredMobileIcons.length > 0) {
                  openIcon(filteredMobileIcons[0].id);
                } else if (filteredMobileExtras.length > 0) {
                  openWindow(filteredMobileExtras[0].id);
                }
              }}
              className="col-span-4 row-span-1 flex items-center px-2.5"
            >
              <div
                style={{
                  backgroundColor: m3.pillBg,
                  borderColor: m3.widgetBorder,
                }}
                className="flex h-12 w-full items-center gap-2.5 rounded-full border px-4 text-xs text-white backdrop-blur-xl focus-within:border-[var(--accent)] transition-colors"
              >
                <BsSearch size={13} className="shrink-0 text-[var(--accent)]" />
                <input
                  type="search"
                  value={mobileSearch}
                  onChange={(e) => setMobileSearch(e.target.value)}
                  placeholder="Search apps (Resume, Projects, Contact...)"
                  aria-label="Search apps"
                  className="w-full min-w-0 bg-transparent text-xs text-white placeholder:text-white/55 outline-none"
                />
                {mobileSearch && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setMobileSearch("")}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white/80 hover:bg-white/25"
                  >
                    <FiX size={12} />
                  </button>
                )}
              </div>
            </form>

            {/* 1x1 Equal-Height Android Squircle App Icons (matching bottom dock) */}
            {filteredMobileIcons.map((icon) => (
              <button
                key={icon.id}
                type="button"
                aria-label={`Open ${icon.mobileLabel}`}
                onClick={() => openIcon(icon.id)}
                className="col-span-1 row-span-1 flex h-full w-full flex-col items-center justify-center gap-1.5 active:scale-90 transition-transform focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <div
                  style={{
                    backgroundColor: m3.tileBg,
                    borderColor: m3.widgetBorder,
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border shadow-md backdrop-blur-xl"
                >
                  {icon.mobileIcon}
                </div>
                <span className="max-w-full truncate text-[11px] font-medium text-white/95 drop-shadow leading-none">
                  {icon.mobileLabel}
                </span>
              </button>
            ))}

            {filteredMobileExtras
              .filter((extra) => extra.id !== "settings" || query.length > 0)
              .map((extra) => (
                <button
                  key={extra.id}
                  type="button"
                  aria-label={`Open ${extra.label}`}
                  onClick={() => openWindow(extra.id)}
                  className="col-span-1 row-span-1 flex h-full w-full flex-col items-center justify-center gap-1.5 active:scale-90 transition-transform focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <div
                    style={{
                      backgroundColor: m3.tileBg,
                      borderColor: m3.widgetBorder,
                    }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border shadow-md backdrop-blur-xl"
                  >
                    {extra.icon}
                  </div>
                  <span className="max-w-full truncate text-[11px] font-medium text-white/95 drop-shadow leading-none">
                    {extra.label}
                  </span>
                </button>
              ))}
          </div>

          {filteredMobileIcons.length === 0 &&
            filteredMobileExtras.length === 0 && (
              <p className="mt-4 text-center text-xs text-white/70">
                No apps matching &ldquo;{mobileSearch}&rdquo;
              </p>
            )}
        </div>
      </div>

      {/* DESKTOP ICON GRID (>= sm) */}
      <div
        id="desktop-icons"
        className="hidden sm:grid absolute inset-0 z-0 overflow-x-auto overflow-y-hidden p-4 grid-flow-col grid-rows-[repeat(auto-fill,108px)] auto-cols-[112px] content-start justify-start gap-4"
      >
        {icons.map((icon) => (
          <button
            key={icon.id}
            type="button"
            title={icon.label}
            aria-label={`Open ${icon.label}`}
            className="relative flex-none flex flex-col items-center justify-center w-28 h-26 px-1 rounded-lg hover:bg-white/10 cursor-pointer transition-colors group select-none focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            onClick={() => openIcon(icon.id)}
          >
            <div className="text-white drop-shadow-md group-hover:scale-105 transition-transform">
              {icon.icon}
            </div>
            <span className="mt-1 text-xs text-white drop-shadow-md text-center max-w-full truncate leading-tight font-medium px-1.5 py-0.5 rounded bg-black/20">
              {icon.label}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
