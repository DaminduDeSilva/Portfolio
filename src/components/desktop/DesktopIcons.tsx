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
} from "react-icons/fi";
import { FaTerminal } from "react-icons/fa";
import { FcApproval, FcFolder } from "react-icons/fc";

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
    accentPill: "#E95420",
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
    accentPill: "#E95420",
    pillBg: "rgba(15, 23, 42, 0.82)",
  },
};

export default function DesktopIcons() {
  const { openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const m3 = MATERIAL_YOU[wallpaperKey] ?? MATERIAL_YOU.ubuntuDefault;

  const [time, setTime] = useState("");
  const [dateStr, setDateStr] = useState("");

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
      icon: <FiUser size={34} className="text-[#E95420]" />,
      mobileIcon: <FiUser size={24} className="text-[#ffb59a]" />,
    },
    {
      id: "skills",
      label: "technologies.html",
      mobileLabel: "Tech Stack",
      icon: <FiFileText size={40} className="text-[#E95420]" />,
      mobileIcon: <FiFileText size={24} className="text-[#ffb59a]" />,
    },
    {
      id: "projects",
      label: "Projects.html",
      mobileLabel: "Projects",
      icon: <FiLayers size={34} className="text-[#E95420]" />,
      mobileIcon: <FiLayers size={24} className="text-[#ffb59a]" />,
    },
    {
      id: "achievements",
      label: "Achievements",
      mobileLabel: "Awards",
      icon: <FcApproval size={38} className="drop-shadow-sm" />,
      mobileIcon: <FcApproval size={26} />,
    },
    {
      id: "contact",
      label: "Contact",
      mobileLabel: "Contact",
      icon: <FiMail size={34} className="text-[#E95420]" />,
      mobileIcon: <FiMail size={24} className="text-[#ffb59a]" />,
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
    if (id === "achievements")
      openWindow("projects", { initialPath: "/Desktop/Achievements" });
    if (id === "skills") openWindow("skills");
    if (id === "contact") openWindow("contact");
    if (id === "files") openWindow("projects", { initialPath: "/" });
  };

  return (
    <>
      {/* MODERN ANDROID 15 / MATERIAL YOU HOME SCREEN (< sm) */}
      <div className="sm:hidden font-ubuntu absolute inset-0 z-0 flex flex-col justify-between px-4 pt-2 pb-24 overflow-y-auto select-none">
        <div>
          {/* Android 15 Status Bar */}
          <div className="flex items-center justify-between px-1.5 pb-3 text-xs font-medium text-white/90">
            <span>{time}</span>
            <div className="flex items-center gap-2 text-white/85">
              <span className="text-[10px] font-semibold tracking-tight">
                5G
              </span>
              <FiWifi size={13} />
              <FiBattery size={14} />
            </div>
          </div>

          {/* Pixel "At a Glance" + Material You Profile Bento Widget */}
          <button
            type="button"
            onClick={() => openWindow("about")}
            style={{
              backgroundColor: m3.widgetBg,
              borderColor: m3.widgetBorder,
            }}
            className="w-full rounded-[28px] border p-4 text-left backdrop-blur-2xl shadow-xl active:scale-[0.99] transition-transform"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-white/70">
                  {dateStr}
                </p>
                <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white truncate">
                  Damindu De Silva
                </h2>
                <p className="text-xs text-white/75 truncate">
                  Cybersecurity · DevOps · UoM CSE
                </p>
              </div>
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/me.jpeg"
                  alt="Damindu De Silva"
                  className="h-full w-full object-cover object-[50%_5%]"
                />
              </div>
            </div>
          </button>

          {/* Material You 2-Column Quick Widget Row */}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => openWindow("showcase")}
              style={{
                backgroundColor: m3.widgetBg,
                borderColor: m3.widgetBorder,
              }}
              className="flex flex-col justify-between rounded-[24px] border p-3.5 text-left backdrop-blur-2xl shadow-lg active:scale-95 transition-transform"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ backgroundColor: m3.accentPill }}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                >
                  <FiLayers size={15} />
                </span>
                <FiArrowUpRight size={15} className="text-white/60" />
              </div>
              <div className="mt-3">
                <p className="text-sm font-bold text-white">Projects</p>
                <p className="text-[11px] text-white/65">10 builds</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => openWindow("contact")}
              style={{
                backgroundColor: m3.widgetBg,
                borderColor: m3.widgetBorder,
              }}
              className="flex flex-col justify-between rounded-[24px] border p-3.5 text-left backdrop-blur-2xl shadow-lg active:scale-95 transition-transform"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white">
                  <FiMail size={15} />
                </span>
                <FiArrowUpRight size={15} className="text-white/60" />
              </div>
              <div className="mt-3">
                <p className="text-sm font-bold text-white">Contact</p>
                <p className="text-[11px] text-white/65">Get in touch</p>
              </div>
            </button>
          </div>

          {/* Pixel Pill Search Bar */}
          <button
            type="button"
            onClick={() => openWindow("skills")}
            style={{
              backgroundColor: m3.pillBg,
              borderColor: m3.widgetBorder,
            }}
            className="mt-3 mb-5 flex w-full items-center justify-between rounded-full border px-4 py-3 text-left text-xs text-white/75 backdrop-blur-xl active:scale-[0.99] transition-transform"
          >
            <span className="flex items-center gap-2.5">
              <BsSearch size={13} className="text-[#E95420]" />
              <span>Browse technologies &amp; apps...</span>
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              Stack
            </span>
          </button>

          {/* 4-Column Material You Tonal App Grid */}
          <div className="grid grid-cols-4 gap-x-3 gap-y-4">
            {icons.map((icon) => (
              <button
                key={icon.id}
                type="button"
                aria-label={`Open ${icon.mobileLabel}`}
                onClick={() => openIcon(icon.id)}
                className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform focus-visible:outline-2 focus-visible:outline-[#E95420]"
              >
                <div
                  style={{
                    backgroundColor: m3.tileBg,
                    borderColor: m3.widgetBorder,
                  }}
                  className="flex h-14 w-14 items-center justify-center rounded-[20px] border shadow-md backdrop-blur-xl"
                >
                  {icon.mobileIcon}
                </div>
                <span className="max-w-full truncate text-[11px] font-medium text-white/95 drop-shadow">
                  {icon.mobileLabel}
                </span>
              </button>
            ))}

            {mobileExtras.map((extra) => (
              <button
                key={extra.id}
                type="button"
                aria-label={`Open ${extra.label}`}
                onClick={() => openWindow(extra.id)}
                className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform focus-visible:outline-2 focus-visible:outline-[#E95420]"
              >
                <div
                  style={{
                    backgroundColor: m3.tileBg,
                    borderColor: m3.widgetBorder,
                  }}
                  className="flex h-14 w-14 items-center justify-center rounded-[20px] border shadow-md backdrop-blur-xl"
                >
                  {extra.icon}
                </div>
                <span className="max-w-full truncate text-[11px] font-medium text-white/95 drop-shadow">
                  {extra.label}
                </span>
              </button>
            ))}
          </div>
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
            aria-label={`Open ${icon.label}`}
            className="relative flex-none flex flex-col items-center justify-center w-28 h-26 rounded-lg hover:bg-white/10 cursor-pointer transition-colors group select-none focus-visible:outline-2 focus-visible:outline-[#E95420]"
            onClick={() => openIcon(icon.id)}
          >
            <div className="text-white drop-shadow-md group-hover:scale-105 transition-transform">
              {icon.icon}
            </div>
            <span className="mt-1 text-xs text-white drop-shadow-md text-center max-w-[108px] leading-tight font-medium px-1 rounded bg-black/20 break-words">
              {icon.label}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
