"use client";

import React from "react";
import Image from "next/image";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import { VfsProvider } from "@/contexts/VfsContext";
import Taskbar from "./Taskbar";

// Import components
import LoginScreen from "./LoginScreen";
import ContextMenu from "./ContextMenu";
import DesktopIcons from "./DesktopIcons";

import TerminalApp from "../apps/TerminalApp";
import SettingsApp from "../apps/SettingsApp";
import FileExplorerApp from "../apps/FileExplorerApp";
import AboutApp from "../apps/AboutApp";
import ResumeApp from "../apps/ResumeApp";
import ContactApp from "../apps/ContactApp";
import SkillsApp from "../apps/SkillsApp";
import ProjectsApp from "../apps/ProjectsApp";
import AchievementsApp from "../apps/AchievementsApp";
import ImageViewerApp from "../apps/ImageViewerApp";
import MarkdownViewerApp from "../apps/MarkdownViewerApp";
import UbuntuCyberWallpaper from "../3d/UbuntuCyberWallpaper";

export default function Desktop() {
  const { isLoggedIn, wallpaper, wallpaperKey } = useSystemContext();
  const theme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  return (
    <VfsProvider>
      <div
        style={
          {
            "--accent": theme.accent,
            "--accent-hover": theme.accentHover,
            "--accent-text": theme.accentText,
            "--accent-soft-text": theme.accentSoftText,
            "--ink": theme.ink,
          } as React.CSSProperties
        }
        className="h-[100dvh] w-screen flex flex-col overflow-hidden relative select-none"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-[#2c001e]">
          <UbuntuCyberWallpaper />
          <Image
            src={wallpaper}
            alt="Ubuntu Wallpaper"
            fill
            className="object-cover transition-opacity duration-1000 opacity-60 mix-blend-screen"
            priority
          />
          {/* Subtle blur overlay for readability */}
          <div className="absolute inset-0 bg-black/10" id="desktop-wallpaper" />
        </div>

        {/* Main Area */}
        <div className="flex-1 min-h-0 flex relative z-10 w-full overflow-hidden" id="main-desktop-area">
          {/* Desktop / Window Area */}
          <div className="flex-1 min-h-0 relative overflow-hidden">
            <DesktopIcons />
            <ContextMenu />

            <TerminalApp />
            <SettingsApp />
            <FileExplorerApp />
            <AboutApp />
            <ResumeApp />
            <ContactApp />
            <SkillsApp />
            <ProjectsApp />
            <AchievementsApp />
            <ImageViewerApp />
            <MarkdownViewerApp />
          </div>
        </div>

        {/* Taskbar at the bottom */}
        <Taskbar />
      </div>
    </VfsProvider>
  );
}
