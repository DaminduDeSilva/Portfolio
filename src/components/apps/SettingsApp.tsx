"use client";

import React from "react";
import Window from "../desktop/Window";
import {
  useSystemContext,
  Wallpapers,
  WallpaperKey,
  WALLPAPER_HERO,
} from "@/contexts/SystemContext";
import { FiCheck, FiSliders } from "react-icons/fi";

const WALLPAPER_OPTIONS: {
  key: WallpaperKey;
  label: string;
  subtitle: string;
  accent: string;
}[] = [
  {
    key: "ubuntuDefault",
    label: "Ubuntu Aurora",
    subtitle: "Warm aubergine & orange glow",
    accent: "var(--accent)",
  },
  {
    key: "ubuntuPurple",
    label: "Ubuntu Purple",
    subtitle: "Deep plum & violet gradients",
    accent: "#a855f7",
  },
  {
    key: "darkminimal",
    label: "Dark Minimal",
    subtitle: "Clean slate & high contrast",
    accent: "#64748b",
  },
];

export default function SettingsApp() {
  const { wallpaperKey, setWallpaper } = useSystemContext();
  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  return (
    <Window id="settings" defaultSize={{ width: 920, height: 640 }}>
      <div className="@container font-ubuntu h-full w-full flex flex-col overflow-y-auto overflow-x-hidden bg-[#f7f5f2] text-[var(--ink)]">
        {/* Wallpaper-synced Dark Header */}
        <section
          style={{ background: heroTheme.heroGradient }}
          className="shrink-0 px-6 py-9 text-white @2xl:px-12 @2xl:py-11"
        >
          <div className="mx-auto max-w-5xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)] sm:text-sm">
              <FiSliders size={14} />
              <span>Appearance · System Theme</span>
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Background &amp; Theme
            </h1>
            <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-white/80">
              Select a wallpaper below to instantly update the desktop, window
              chrome, dock, and app accents across mobile and desktop.
            </p>
          </div>
        </section>

        {/* Warm Paper Dot-Grid Selector */}
        <section
          className="flex-1 px-6 py-8 @2xl:px-12 @2xl:py-10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="mx-auto max-w-5xl">
            <div className="border-b border-[#e4ddd8] pb-3 mb-6 flex items-baseline justify-between">
              <h2 className="text-lg font-bold text-[var(--ink)]">Wallpapers</h2>
              <span className="text-xs font-medium text-[#61525d]">
                {WALLPAPER_OPTIONS.length} themes available
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 @2xl:grid-cols-3">
              {WALLPAPER_OPTIONS.map((item) => {
                const isActive = wallpaperKey === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-label={item.label}
                    aria-pressed={isActive}
                    onClick={() => setWallpaper(item.key)}
                    className="group text-left focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-2xl transition-transform active:scale-[0.98]"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl transition-all shadow-md ${
                        isActive
                          ? "ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[#f7f5f2] shadow-xl"
                          : "ring-1 ring-[var(--ink)]/10 group-hover:ring-[var(--accent)]/60"
                      }`}
                    >
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{
                          backgroundImage: `url(${Wallpapers[item.key]})`,
                        }}
                      />
                      {isActive && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                          <FiCheck size={12} />
                          <span>Active</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 px-0.5">
                      <div>
                        <p className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent-text)] transition-colors">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#61525d]">{item.subtitle}</p>
                      </div>
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: item.accent }}
                        className="h-3 w-3 shrink-0 rounded-full ring-2 ring-[#f7f5f2]"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </Window>
  );
}
