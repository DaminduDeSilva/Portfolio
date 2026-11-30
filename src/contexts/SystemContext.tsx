"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export const Wallpapers = {
  ubuntuDefault: "/wallpapers/ubuntu-aurora.svg",
  ubuntuPurple: "/wallpapers/ubuntu-purple.svg",
  darkminimal: "/wallpapers/ubuntu-dark.svg",
};

export type WallpaperKey = keyof typeof Wallpapers;

export const WALLPAPER_CHROME: Record<
  WallpaperKey,
  {
    barBg: string;
    titleBarBg: string;
    edgeBorder: string;
    menuBg: string;
  }
> = {
  ubuntuDefault: {
    barBg: "rgba(40, 7, 30, 0.88)",
    titleBarBg: "rgba(56, 12, 42, 0.92)",
    edgeBorder: "rgba(233, 84, 32, 0.35)",
    menuBg: "rgba(40, 7, 30, 0.95)",
  },
  ubuntuPurple: {
    barBg: "rgba(36, 10, 51, 0.88)",
    titleBarBg: "rgba(52, 16, 74, 0.92)",
    edgeBorder: "rgba(192, 132, 252, 0.38)",
    menuBg: "rgba(36, 10, 51, 0.95)",
  },
  darkminimal: {
    barBg: "rgba(17, 24, 39, 0.88)",
    titleBarBg: "rgba(30, 41, 59, 0.92)",
    edgeBorder: "rgba(148, 163, 184, 0.35)",
    menuBg: "rgba(17, 24, 39, 0.95)",
  },
};

export const WALLPAPER_HERO: Record<
  WallpaperKey,
  {
    heroBg: string;
    heroGradient: string;
    spotlightRgba: string;
    portraitGlow: string;
    accent: string;
    accentHover: string;
    accentText: string;
    accentSoftText: string;
    ink: string;
  }
> = {
  ubuntuDefault: {
    heroBg: "#3d0e2e",
    heroGradient:
      "linear-gradient(135deg, #4f143b 0%, #340b26 52%, #5c2015 100%)",
    spotlightRgba: "rgba(233, 84, 32, 0.24)",
    portraitGlow: "rgba(233, 84, 32, 0.28)",
    accent: "#E95420",
    accentHover: "#cb4213",
    accentText: "#b3441d",
    accentSoftText: "#ffb59a",
    ink: "#2c001e",
  },
  ubuntuPurple: {
    heroBg: "#38114f",
    heroGradient:
      "linear-gradient(135deg, #4f1970 0%, #2e0d43 52%, #5e227d 100%)",
    spotlightRgba: "rgba(192, 132, 252, 0.26)",
    portraitGlow: "rgba(192, 132, 252, 0.30)",
    accent: "#a855f7",
    accentHover: "#9333ea",
    accentText: "#7e22ce",
    accentSoftText: "#e9d5ff",
    ink: "#240a33",
  },
  darkminimal: {
    heroBg: "#1e293b",
    heroGradient:
      "linear-gradient(135deg, #2b3a50 0%, #182232 52%, #334155 100%)",
    spotlightRgba: "rgba(56, 189, 248, 0.22)",
    portraitGlow: "rgba(56, 189, 248, 0.20)",
    accent: "#0ea5e9",
    accentHover: "#0284c7",
    accentText: "#0369a1",
    accentSoftText: "#bae6fd",
    ink: "#0f172a",
  },
};

interface SystemContextType {
  wallpaper: string;
  wallpaperKey: WallpaperKey;
  setWallpaper: (key: WallpaperKey) => void;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

const SystemContext = createContext<SystemContextType | undefined>(undefined);

export function SystemProvider({ children }: { children: ReactNode }) {
  const [wallpaperKey, setWallpaperKey] =
    useState<WallpaperKey>("ubuntuDefault");
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <SystemContext.Provider
      value={{
        wallpaper: Wallpapers[wallpaperKey],
        wallpaperKey,
        setWallpaper: setWallpaperKey,
        isLoggedIn,
        login: () => setIsLoggedIn(true),
        logout: () => setIsLoggedIn(false),
      }}
    >
      {children}
    </SystemContext.Provider>
  );
}

export function useSystemContext() {
  const context = useContext(SystemContext);
  if (!context)
    throw new Error("useSystemContext must be used within a SystemProvider");
  return context;
}
