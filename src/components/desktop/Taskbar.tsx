"use client";

import React, { useState, useEffect, useRef } from "react";
import { useWindowContext, AppId } from "@/contexts/WindowContext";
import {
  useSystemContext,
  WALLPAPER_CHROME,
  WALLPAPER_HERO,
} from "@/contexts/SystemContext";
import {
  FiArrowLeft,
  FiWifi,
  FiBattery,
  FiVolume2,
  FiUser,
  FiFileText,
  FiImage,
  FiSettings,
  FiX,
} from "react-icons/fi";
import { FaEnvelope, FaTerminal, FaUbuntu } from "react-icons/fa";
import { BsFolder2Open, BsSearch, BsFiletypePdf } from "react-icons/bs";
import { clsx } from "clsx";

const apps: { id: AppId; icon: React.ReactElement; label: string }[] = [
  { id: "resume", icon: <BsFiletypePdf size={15} />, label: "Resume" },
  { id: "terminal", icon: <FaTerminal size={15} />, label: "Terminal" },
  { id: "about", icon: <FiUser size={15} />, label: "About_me.html" },
  { id: "showcase", icon: <FiFileText size={15} />, label: "Projects.html" },
  { id: "projects", icon: <BsFolder2Open size={15} />, label: "Files" },
  { id: "skills", icon: <FiFileText size={15} />, label: "technologies.html" },
  { id: "contact", icon: <FaEnvelope size={15} />, label: "Contact" },
  { id: "settings", icon: <FiSettings size={15} />, label: "Settings" },
];

export default function Taskbar() {
  const { openWindow, windows, focusedWindow } = useWindowContext();
  const { logout, wallpaperKey } = useSystemContext();
  const chrome = WALLPAPER_CHROME[wallpaperKey] ?? WALLPAPER_CHROME.ubuntuDefault;
  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;
  const hasOpenMobileWindow = Object.values(windows).some(
    (w) => w.isOpen && !w.isMinimized,
  );
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [appSearch, setAppSearch] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      );
      setDate(
        now.toLocaleDateString([], {
          month: "2-digit",
          day: "2-digit",
          year: "numeric",
        }),
      );
    };
    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (!showMenu) return;
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [showMenu]);

  return (
    <>
      {/* ANDROID MOBILE FLOATING DOCK + GESTURE BAR (< sm, hidden while an app is open) */}
      {(!hasOpenMobileWindow || showMenu) && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 flex flex-col items-center px-3 pb-2 pointer-events-none select-none">
        <div
          style={{
            backgroundColor: chrome.barBg,
            borderColor: chrome.edgeBorder,
          }}
          className="pointer-events-auto flex w-full max-w-sm items-center justify-around rounded-3xl border px-3 py-2 backdrop-blur-2xl shadow-[0_16px_40px_rgba(0,0,0,0.65)] transition-colors duration-300"
        >
          {(
            [
              { id: "about", icon: <FiUser size={19} />, label: "About" },
              { id: "showcase", icon: <FiFileText size={19} />, label: "Projects" },
              { id: "projects", icon: <BsFolder2Open size={19} />, label: "Files" },
              { id: "contact", icon: <FaEnvelope size={18} />, label: "Contact" },
            ] as { id: AppId; icon: React.ReactElement; label: string }[]
          ).map((item) => {
            const isOpen = windows[item.id].isOpen;
            const isActive = focusedWindow === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Open ${item.label}`}
                onClick={() => openWindow(item.id)}
                className={clsx(
                  "relative flex h-11 w-11 items-center justify-center rounded-2xl transition-all active:scale-90",
                  isActive
                    ? "bg-[#E95420] text-white shadow-md"
                    : isOpen
                      ? "bg-white/15 text-white"
                      : "bg-white/8 text-white/85",
                )}
              >
                {item.icon}
              </button>
            );
          })}

          <button
            type="button"
            aria-label="Open all apps"
            aria-expanded={showMenu}
            onClick={() => setShowMenu(!showMenu)}
            className={clsx(
              "flex h-11 w-11 items-center justify-center rounded-2xl transition-all active:scale-90",
              showMenu ? "bg-[#E95420] text-white" : "bg-white/10 text-[#E95420]",
            )}
          >
            <FaUbuntu size={21} />
          </button>
        </div>

        {/* Android gesture pill */}
        <div
          aria-hidden="true"
          className="mt-2 h-1 w-28 rounded-full bg-white/45"
        />
        </div>
      )}

      {/* DESKTOP TASKBAR (>= sm) */}
      <div
        style={{
          backgroundColor: chrome.barBg,
          borderColor: chrome.edgeBorder,
        }}
        className="hidden sm:flex h-14 w-full backdrop-blur-xl border-t flex-row items-center px-4 z-50 text-white relative select-none transition-colors duration-300"
      >
        {/* Left side: empty so we can properly center the middle section */}
        <div className="hidden sm:flex flex-[1] items-center justify-start"></div>

        {/* Middle: centered app icons with Ubuntu Menu Launcher at the start */}
        <div className="flex-1 sm:flex-[2] flex items-center justify-center gap-1 sm:gap-2 min-w-0">
          {/* Ubuntu Menu Launcher */}
          <button
            type="button"
            aria-label="Open applications"
            aria-expanded={showMenu}
            onClick={() => setShowMenu(!showMenu)}
            className={clsx(
              "w-11 h-11 flex items-center justify-center rounded-md transition-all duration-200 hover:bg-white/10 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E95420]",
              showMenu && "bg-white/10",
            )}
            title="Applications"
          >
            <div className="w-9 h-9 rounded-md flex items-center justify-center text-[#E95420]">
              <FaUbuntu size={24} />
            </div>
          </button>

          <div className="w-[1px] h-6 bg-white/10 mx-1" />

          {/* Normal App Icons */}
          {apps.map((app) => {
            const isOpen = windows[app.id].isOpen;
            const isActive = focusedWindow === app.id;

            return (
              <button
                type="button"
                aria-label={`Open ${app.label}`}
                key={app.id}
                onClick={() => openWindow(app.id)}
                className={clsx(
                  "group relative w-11 h-11 flex items-center justify-center rounded-md cursor-pointer transition-all duration-200",
                  "hover:bg-white/10 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#E95420]",
                  !["resume", "about", "projects", "contact"].includes(app.id) && "hidden sm:flex",
                  isOpen ? "bg-white/5" : "",
                )}
                title={app.label}
              >
                <div
                  className={clsx(
                    "w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200",
                    isActive
                      ? "text-[#ffd1bf] bg-[#E95420]/35 shadow-inner"
                      : "text-gray-200 bg-white/5",
                  )}
                >
                  {app.icon}
                </div>

                {isOpen && (
                  <div
                    className={clsx(
                      "absolute bottom-0 h-1 bg-[#E95420] rounded-t-md transition-all duration-200",
                      isActive
                        ? "w-5 shadow-[0_0_8px_#E95420]"
                        : "w-1.5 opacity-50",
                    )}
                  />
                )}
              </button>
            );
          })}

          {/* Dynamic Apps (Image/Markdown Viewer) */}
          {(["imageviewer", "markdownviewer"] as AppId[])
            .filter((id) => windows[id].isOpen)
            .map((id) => {
              const isActive = focusedWindow === id;
              const icon =
                id === "imageviewer" ? (
                  <FiImage size={18} />
                ) : (
                  <FiFileText size={18} />
                );
              const label = windows[id].title;

              return (
                <button
                  type="button"
                  aria-label={`Open ${label}`}
                  key={id}
                  onClick={() => openWindow(id)}
                  className={clsx(
                    "group relative w-11 h-11 flex items-center justify-center rounded-md cursor-pointer transition-all duration-200",
                    "hover:bg-white/10 active:scale-95 bg-white/5 focus-visible:outline-2 focus-visible:outline-[#E95420]",
                  )}
                  title={label}
                >
                  <div
                    className={clsx(
                      "w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200",
                      isActive
                        ? "text-[#ffd1bf] bg-[#E95420]/35 shadow-inner"
                        : "text-gray-200 bg-white/5",
                    )}
                  >
                    {icon}
                  </div>
                  <div
                    className={clsx(
                      "absolute bottom-0 h-1 bg-[#E95420] rounded-t-md transition-all duration-200",
                      isActive
                        ? "w-5 shadow-[0_0_8px_#E95420]"
                        : "w-1.5 opacity-50",
                    )}
                  />
                </button>
              );
            })}
        </div>

        {/* Right side: System Tray */}
        <div className="hidden sm:flex flex-[1] items-center justify-end space-x-2 pr-2">
          <button
            type="button"
            aria-label="Search applications"
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white/10 cursor-pointer text-gray-200 transition-colors"
            title="Search"
          >
            <BsSearch size={16} />
          </button>
          <div className="flex items-center space-x-3 px-3 py-1.5 hover:bg-white/10 rounded-md cursor-pointer transition-colors text-gray-200">
            <FiWifi size={16} />
            <FiVolume2 size={16} />
            <FiBattery size={16} />
          </div>
          <div className="flex flex-col items-center justify-center px-3 py-1 hover:bg-white/10 rounded-md cursor-pointer transition-colors text-xs text-gray-100 font-medium">
            <span>{time}</span>
            <span className="text-[10px] text-gray-300">{date}</span>
          </div>
        </div>
      </div>

      {showMenu && (
        <div
          ref={menuRef}
          style={{ borderColor: chrome.edgeBorder }}
          className="font-ubuntu fixed inset-0 z-40 flex flex-col overflow-hidden bg-[#f7f5f2] text-[#2c001e] sm:absolute sm:inset-auto sm:bottom-16 sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(540px,calc(100vw-24px))] sm:max-h-[calc(100dvh-84px)] sm:rounded-2xl sm:border sm:shadow-[0_28px_80px_-12px_rgba(0,0,0,0.85)]"
        >
          {/* Wallpaper-synced Dark Editorial Header */}
          <div
            style={{ background: heroTheme.heroGradient }}
            className="shrink-0 px-5 pt-4 pb-5 text-white"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowMenu(false)}
                  aria-label="Close app drawer"
                  className="sm:hidden flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 active:scale-90 transition-all"
                >
                  <FiArrowLeft size={18} />
                </button>
                <span className="text-sm font-bold tracking-wide">
                  Applications
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowMenu(false)}
                aria-label="Close applications"
                className="hidden sm:flex h-7 w-7 items-center justify-center rounded-full text-white/70 hover:bg-white/15 hover:text-white transition-colors"
              >
                <FiX size={15} />
              </button>
            </div>

            <div className="w-full h-11 bg-white/12 rounded-full border border-white/20 focus-within:border-[#E95420] flex items-center px-4 transition-colors">
              <BsSearch size={14} className="text-[#E95420] mr-2.5 shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Search apps..."
                aria-label="Search apps"
                value={appSearch}
                onChange={(event) => setAppSearch(event.target.value)}
                className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-white/55"
              />
              {appSearch && (
                <button
                  type="button"
                  onClick={() => setAppSearch("")}
                  aria-label="Clear search"
                  className="text-white/70 hover:text-white ml-2"
                >
                  <FiX size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Warm Paper Dot-Grid App Grid */}
          <div
            className="flex-1 overflow-y-auto p-5 pb-24 sm:pb-5"
            style={{
              backgroundImage:
                "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <div className="grid grid-cols-4 auto-rows-fr gap-3">
              {apps
                .filter((app) =>
                  app.label
                    .toLowerCase()
                    .includes(appSearch.trim().toLowerCase()),
                )
                .map((app) => {
                  const isOpen = windows[app.id].isOpen;
                  const isActive = focusedWindow === app.id;
                  return (
                    <button
                      type="button"
                      aria-label={`Open ${app.label}`}
                      key={app.id}
                      onClick={() => {
                        openWindow(app.id);
                        setShowMenu(false);
                      }}
                      className={clsx(
                        "group relative flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl border p-2 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#E95420]",
                        isActive
                          ? "border-[#E95420]/50 bg-white shadow-md"
                          : "border-[#e4ddd8] bg-white/75 hover:bg-white hover:border-[#cfc5bf]",
                      )}
                    >
                      <div
                        className={clsx(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                          isActive
                            ? "bg-[#E95420] text-white"
                            : "bg-[#f2ece7] text-[#2c001e] group-hover:bg-[#E95420] group-hover:text-white",
                        )}
                      >
                        {app.icon}
                      </div>
                      <span className="max-w-full truncate text-[11px] font-semibold text-[#2c001e] text-center leading-tight">
                        {app.label}
                      </span>
                      {isOpen && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#E95420]"
                        />
                      )}
                    </button>
                  );
                })}
            </div>

            {apps.every(
              (app) =>
                !app.label
                  .toLowerCase()
                  .includes(appSearch.trim().toLowerCase()),
            ) && (
              <p className="py-8 text-center text-sm text-[#61525d]">
                No apps found.
              </p>
            )}
          </div>

          {/* Clean Footer (without Ubuntu Portfolio wording) */}
          <div className="shrink-0 border-t border-[#e4ddd8] bg-[#f2eeea] flex items-center justify-between px-5 py-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-[#2c001e]/15 bg-[#300a24] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/me.jpeg"
                  alt="Damindu De Silva"
                  className="w-full h-full object-cover object-[50%_5%]"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-[#2c001e] leading-tight">
                  Damindu De Silva
                </p>
                <p className="text-[11px] text-[#61525d]">damindu.work</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Log out and show OS login"
              onClick={logout}
              className="w-8 h-8 rounded-full hover:bg-[#e4ddd8] flex items-center justify-center cursor-pointer text-[#61525d] hover:text-[#E95420] transition-colors"
              title="Lock / Log Out"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
                <line x1="12" y1="2" x2="12" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
