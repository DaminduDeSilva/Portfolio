"use client";

import React, { useState, useEffect, useCallback } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import {
  useVfs,
  VfsNode,
  HOME_DIR,
  normalizeVfsPath,
  formatTildePath,
} from "@/contexts/VfsContext";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUp,
  FiChevronRight,
  FiClock,
  FiEdit2,
  FiFileText,
  FiFolder,
  FiGrid,
  FiHardDrive,
  FiHome,
  FiLayers,
  FiList,
  FiMail,
  FiMenu,
  FiSearch,
  FiTerminal,
  FiUser,
  FiAward,
  FiX,
} from "react-icons/fi";
import { BsFiletypePdf } from "react-icons/bs";
import { FcFolder, FcDocument } from "react-icons/fc";
import { clsx } from "clsx";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type ViewMode = "grid" | "list";
type SortField = "name" | "size" | "date";

function getPreviewSnippet(content?: string): string {
  if (!content) return "";
  return content
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function renderNodeIcon(node: VfsNode, size: "sm" | "lg" = "lg") {
  const px = size === "sm" ? 18 : 42;
  if (node.type === "folder") {
    if (node.name === "Achievements") {
      return (
        <FiAward
          size={px}
          className={clsx("text-[var(--accent)]", size === "lg" && "mb-2")}
        />
      );
    }
    return (
      <FcFolder
        size={px}
        className={clsx("drop-shadow-sm", size === "lg" && "mb-2")}
      />
    );
  }
  if (node.name.endsWith(".pdf")) {
    return (
      <BsFiletypePdf
        size={px}
        className={clsx("text-red-500", size === "lg" && "mb-2")}
      />
    );
  }
  if (node.name === "About_me.html") {
    return (
      <FiUser
        size={px}
        className={clsx("text-[var(--accent)]", size === "lg" && "mb-2")}
      />
    );
  }
  if (node.name === "Projects.html") {
    return (
      <FiLayers
        size={px}
        className={clsx("text-[var(--accent)]", size === "lg" && "mb-2")}
      />
    );
  }
  if (node.name === "Achievements.html") {
    return (
      <FiAward
        size={px}
        className={clsx("text-[var(--accent)]", size === "lg" && "mb-2")}
      />
    );
  }
  if (node.name === "technologies.html") {
    return (
      <FiFileText
        size={px}
        className={clsx("text-[var(--accent)]", size === "lg" && "mb-2")}
      />
    );
  }
  if (node.name === "Contact") {
    return (
      <FiMail
        size={px}
        className={clsx("text-[var(--accent)]", size === "lg" && "mb-2")}
      />
    );
  }
  if (/\.(png|jpe?g|gif|webp)$/i.test(node.name)) {
    if (node.link) {
      if (size === "sm") {
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={node.link}
            alt=""
            loading="lazy"
            className="w-5 h-5 rounded object-cover border border-[#e4ddd8] bg-white shrink-0"
          />
        );
      }
      return (
        <div className="w-16 h-12 rounded-lg overflow-hidden border border-[#e4ddd8] bg-white shadow-xs mb-2 group-hover:border-[#cfc5bf] shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={node.link}
            alt={node.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      );
    }
    return (
      <FcDocument
        size={px}
        className={clsx("drop-shadow-sm", size === "lg" && "mb-2")}
      />
    );
  }
  if (size === "sm") {
    return <FiFileText size={18} className="text-[#61525d]" />;
  }
  const ext = node.name.includes(".") ? node.name.split(".").pop() : "FILE";
  const snippet = getPreviewSnippet(node.content);
  return (
    <div className="relative w-16 h-12 bg-white border border-[#e4ddd8] shadow-xs rounded-lg overflow-hidden p-1.5 text-left mb-2 group-hover:border-[#cfc5bf] shrink-0">
      <p className="text-[5.5px] leading-[1.25] text-[#4b4248] line-clamp-4 whitespace-pre-line">
        {snippet || node.name}
      </p>
      <span className="absolute bottom-0.5 right-0.5 rounded bg-[#ebe4df] px-1 py-px text-[6px] font-bold text-[#61525d] uppercase leading-none">
        {ext}
      </span>
    </div>
  );
}

export default function FileExplorerApp() {
  const { windows, openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const { listDir, isDir, recentItems, recordRecent } = useVfs();

  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;
  const sidebarBg = heroTheme.heroBg;

  const [nav, setNav] = useState<{ history: string[]; index: number }>({
    history: [HOME_DIR],
    index: 0,
  });
  const currentPath = nav.history[nav.index] ?? HOME_DIR;

  const [selectedFile, setSelectedFile] = useState<VfsNode | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortField>("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [showMobileLocations, setShowMobileLocations] = useState(false);

  const [isEditingPath, setIsEditingPath] = useState(false);
  const [pathDraft, setPathDraft] = useState(formatTildePath(HOME_DIR));

  const navigateTo = useCallback(
    (rawTarget: string) => {
      const target =
        rawTarget === "recent" ? "recent" : normalizeVfsPath(rawTarget);
      if (target !== "recent" && !isDir(target)) return;

      setNav((prev) => {
        const sliced = prev.history.slice(0, prev.index + 1);
        if (sliced[sliced.length - 1] === target) return prev;
        return {
          history: [...sliced, target],
          index: sliced.length,
        };
      });
      setSelectedFile(null);
      setSearchQuery("");
      setShowMobileLocations(false);
      setIsEditingPath(false);
      setPathDraft(target === "recent" ? "Recent" : formatTildePath(target));
    },
    [isDir]
  );

  // Sync with window params for deep-linking (e.g. from Open in Files)
  const projectParams = windows.projects.params;
  const initialPath = projectParams?.initialPath;
  useEffect(() => {
    if (!initialPath) return;
    const frame = requestAnimationFrame(() => {
      navigateTo(initialPath);
    });
    return () => cancelAnimationFrame(frame);
  }, [projectParams, initialPath, navigateTo]);

  // Ctrl+L to edit path bar when Files window is open
  useEffect(() => {
    if (!windows.projects.isOpen || windows.projects.isMinimized) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        setPathDraft(
          currentPath === "recent" ? "Recent" : formatTildePath(currentPath)
        );
        setIsEditingPath(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [windows.projects.isOpen, windows.projects.isMinimized, currentPath]);

  const canGoBack = nav.index > 0;
  const canGoForward = nav.index < nav.history.length - 1;
  const canGoUp =
    currentPath !== "recent" && currentPath !== HOME_DIR && currentPath.startsWith(`${HOME_DIR}/`);

  const goBack = () => {
    if (!canGoBack) return;
    setNav((prev) => ({
      ...prev,
      index: Math.max(0, prev.index - 1),
    }));
    setSelectedFile(null);
    setIsEditingPath(false);
  };

  const goForward = () => {
    if (!canGoForward) return;
    setNav((prev) => ({
      ...prev,
      index: Math.min(prev.history.length - 1, prev.index + 1),
    }));
    setSelectedFile(null);
    setIsEditingPath(false);
  };

  const goUp = () => {
    if (!canGoUp) return;
    const parent = currentPath.slice(0, currentPath.lastIndexOf("/")) || HOME_DIR;
    navigateTo(parent);
  };

  const openFile = (item: VfsNode) => {
    recordRecent(item);
    if (item.type === "folder") {
      navigateTo(item.path);
      return;
    }
    if (item.appId) {
      openWindow(item.appId, item.appParams);
      return;
    }
    if (item.name.toLowerCase().endsWith(".md") || item.name === "README.md") {
      const source = item.link ? `\n\n[View source](${item.link})` : "";
      openWindow("markdownviewer", {
        content: `${item.content || "Empty file"}${source}`,
        name: item.name,
      });
    } else if (/\.(png|jpe?g|gif|webp)$/i.test(item.name) && item.link) {
      openWindow("imageviewer", { link: item.link, name: item.name });
    } else if (item.link) {
      openWindow("markdownviewer", {
        content: `${item.content || ""}\n\n[View document or source](${item.link})`,
        name: item.name,
      });
    } else {
      openWindow("markdownviewer", {
        content: item.content || "No preview available.",
        name: item.name,
      });
    }
  };

  const handleItemClick = (item: VfsNode) => {
    if (item.type === "folder") {
      recordRecent(item);
      navigateTo(item.path);
    } else {
      recordRecent(item);
      setSelectedFile(item);
    }
  };

  const rawFiles = currentPath === "recent" ? recentItems : listDir(currentPath);

  const filteredFiles = rawFiles
    .filter((f) =>
      `${f.name} ${f.content || ""}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
      const cmp =
        sortBy === "name"
          ? a.name.localeCompare(b.name)
          : sortBy === "size"
            ? a.size.localeCompare(b.size)
            : a.date.localeCompare(b.date);
      return sortAsc ? cmp : -cmp;
    });

  const breadcrumbs =
    currentPath === "recent"
      ? [{ label: "Recent", path: "recent" }]
      : [
          { label: "~", path: HOME_DIR },
          ...currentPath
            .slice(HOME_DIR.length)
            .split("/")
            .filter(Boolean)
            .map((segment, idx, arr) => ({
              label: segment.replace(/_/g, " "),
              path: `${HOME_DIR}/${arr.slice(0, idx + 1).join("/")}`,
            })),
        ];

  const toggleSort = (field: SortField) => {
    if (sortBy === field) setSortAsc((prev) => !prev);
    else {
      setSortBy(field);
      setSortAsc(true);
    }
  };

  return (
    <Window id="projects" defaultSize={{ width: 1020, height: 680 }}>
      <div className="font-ubuntu bg-[#f7f5f2] h-full w-full flex text-[var(--ink)]">
        {/* Wallpaper-synced Linux Sidebar */}
        <aside
          style={{ backgroundColor: sidebarBg }}
          className="hidden md:flex w-56 text-white py-5 flex-col shrink-0 transition-colors duration-300"
        >
          <div className="px-4 py-1.5 text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1">
            Places
          </div>
          <div className="space-y-1 px-2.5">
            {[
              { label: "Home (~)", path: HOME_DIR, icon: FiHome },
              { label: "Desktop", path: `${HOME_DIR}/Desktop`, icon: FiFolder },
              {
                label: "Documents",
                path: `${HOME_DIR}/Documents`,
                icon: FiHardDrive,
              },
              {
                label: "Projects",
                path: `${HOME_DIR}/Projects`,
                icon: FiLayers,
              },
              { label: "Recent", path: "recent", icon: FiClock },
            ].map(({ label, path, icon: Icon }) => (
              <button
                key={path}
                type="button"
                onClick={() => navigateTo(path)}
                aria-current={currentPath === path ? "page" : undefined}
                className={clsx(
                  "w-full rounded-lg px-3 py-2 text-left flex items-center gap-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                  currentPath === path
                    ? "bg-[var(--accent)] text-white font-semibold shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon aria-hidden="true" className="shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="mt-7 px-4 py-1.5 text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1">
            Bookmarks
          </div>
          <div className="space-y-1 px-2.5">
            {[
              {
                label: "Cyber Security",
                path: `${HOME_DIR}/Projects/Cyber_Security`,
              },
              {
                label: "Achievements",
                path: `${HOME_DIR}/Desktop/Achievements`,
              },
            ].map(({ label, path }) => (
              <button
                key={path}
                type="button"
                onClick={() => navigateTo(path)}
                aria-current={currentPath === path ? "page" : undefined}
                className={clsx(
                  "w-full rounded-lg px-3 py-2 text-left flex items-center gap-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                  currentPath === path
                    ? "bg-[var(--accent)] text-white font-semibold shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                )}
              >
                <FiChevronRight aria-hidden="true" className="shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Linux File Manager Toolbar */}
          <header className="h-12 bg-[#f7f5f2] flex items-center px-3 sm:px-4 border-b border-[#e4ddd8] gap-2 shrink-0">
            <button
              type="button"
              className="md:hidden rounded p-1.5 text-[var(--ink)] hover:bg-[#ebe4df]"
              aria-label="Browse locations"
              aria-expanded={showMobileLocations}
              onClick={() => setShowMobileLocations(!showMobileLocations)}
            >
              <FiMenu size={16} />
            </button>

            {/* Back / Forward / Up */}
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={goBack}
                disabled={!canGoBack}
                aria-label="Back"
                title="Back"
                className="p-1.5 rounded-lg text-[var(--ink)] disabled:opacity-30 hover:bg-[#ebe4df] transition-colors"
              >
                <FiArrowLeft size={15} />
              </button>
              <button
                type="button"
                onClick={goForward}
                disabled={!canGoForward}
                aria-label="Forward"
                title="Forward"
                className="p-1.5 rounded-lg text-[var(--ink)] disabled:opacity-30 hover:bg-[#ebe4df] transition-colors"
              >
                <FiArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={goUp}
                disabled={!canGoUp}
                aria-label="Parent folder"
                title="Up"
                className="p-1.5 rounded-lg text-[var(--ink)] disabled:opacity-30 hover:bg-[#ebe4df] transition-colors"
              >
                <FiArrowUp size={15} />
              </button>
            </div>

            {/* Breadcrumbs or Editable Path Bar */}
            {isEditingPath ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigateTo(pathDraft);
                  setIsEditingPath(false);
                }}
                className="flex-1 min-w-0"
              >
                <input
                  autoFocus
                  type="text"
                  value={pathDraft}
                  onChange={(e) => setPathDraft(e.target.value)}
                  onBlur={() => setIsEditingPath(false)}
                  aria-label="Directory path"
                  className="w-full h-8 rounded-lg border border-[var(--accent)] bg-white px-3 font-mono text-xs text-[var(--ink)] outline-none"
                />
              </form>
            ) : (
              <div className="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-0.5 min-w-0"
                >
                  {breadcrumbs.map((crumb, idx) => (
                    <React.Fragment key={crumb.path}>
                      <button
                        type="button"
                        onClick={() => navigateTo(crumb.path)}
                        className={clsx(
                          "px-2 py-1 rounded-md cursor-pointer transition-colors text-xs sm:text-sm whitespace-nowrap",
                          idx === breadcrumbs.length - 1
                            ? "text-[var(--ink)] font-bold bg-[#ebe4df]/70"
                            : "text-[#61525d] hover:bg-[#ebe4df]"
                        )}
                      >
                        {crumb.label}
                      </button>
                      {idx < breadcrumbs.length - 1 && (
                        <FiChevronRight className="text-[var(--accent-text)] text-xs shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </nav>
                <button
                  type="button"
                  onClick={() => {
                    setPathDraft(
                      currentPath === "recent"
                        ? "Recent"
                        : formatTildePath(currentPath)
                    );
                    setIsEditingPath(true);
                  }}
                  title="Edit path (Ctrl+L)"
                  aria-label="Edit path"
                  className="hidden sm:inline-flex p-1.5 rounded-md text-[#61525d] hover:bg-[#ebe4df] hover:text-[var(--ink)] shrink-0"
                >
                  <FiEdit2 size={12} />
                </button>
              </div>
            )}

            {/* Search */}
            <div className="hidden lg:flex w-44 h-8 rounded-full border border-[#d6cdc7] bg-white/80 items-center px-3 text-[var(--ink)] text-xs focus-within:border-[var(--accent)] shrink-0">
              <FiSearch className="mr-1.5 text-[#61525d] shrink-0" />
              <input
                type="text"
                placeholder="Filter..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none w-full placeholder:text-[#61525d]/70"
              />
            </div>

            {/* View Switcher + Open in Terminal */}
            <div className="flex items-center gap-1 shrink-0">
              <div className="flex items-center rounded-lg border border-[#d6cdc7] bg-white/70 p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  title="Grid view"
                  className={clsx(
                    "p-1 rounded-md transition-colors",
                    viewMode === "grid"
                      ? "bg-[var(--accent)] text-white"
                      : "text-[#61525d] hover:text-[var(--ink)]"
                  )}
                >
                  <FiGrid size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  title="List view"
                  className={clsx(
                    "p-1 rounded-md transition-colors",
                    viewMode === "list"
                      ? "bg-[var(--accent)] text-white"
                      : "text-[#61525d] hover:text-[var(--ink)]"
                  )}
                >
                  <FiList size={13} />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  openWindow("terminal", {
                    initialPath:
                      currentPath === "recent" ? HOME_DIR : currentPath,
                  })
                }
                title="Open current folder in Terminal"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--ink)] hover:bg-[var(--accent)] text-white px-2.5 py-1.5 text-xs font-medium transition-colors"
              >
                <FiTerminal size={13} />
                <span className="hidden sm:inline">Terminal</span>
              </button>
            </div>
          </header>

          {showMobileLocations && (
            <nav
              aria-label="Locations"
              style={{ backgroundColor: sidebarBg }}
              className="md:hidden flex flex-wrap gap-2 border-b border-[#e4ddd8] p-3"
            >
              {[
                ["Home (~)", HOME_DIR],
                ["Desktop", `${HOME_DIR}/Desktop`],
                ["Documents", `${HOME_DIR}/Documents`],
                ["Projects", `${HOME_DIR}/Projects`],
                ["Recent", "recent"],
                ["Cyber Security", `${HOME_DIR}/Projects/Cyber_Security`],
                ["Achievements", `${HOME_DIR}/Desktop/Achievements`],
              ].map(([label, path]) => (
                <button
                  type="button"
                  key={path}
                  onClick={() => navigateTo(path)}
                  className={clsx(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    currentPath === path
                      ? "bg-[var(--accent)] text-white"
                      : "bg-white/10 text-white/85 hover:bg-white/20"
                  )}
                >
                  {label}
                </button>
              ))}
            </nav>
          )}

          {/* Content & Details Drawer */}
          <section className="flex-1 flex overflow-hidden relative">
            <div
              className="flex-1 p-4 sm:p-6 overflow-y-auto bg-[#f7f5f2]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            >
              {viewMode === "grid" ? (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-3">
                  {filteredFiles.map((item) => {
                    const isSelected = selectedFile?.path === item.path;
                    return (
                      <button
                        type="button"
                        key={item.path}
                        title={item.name.replace(/_/g, " ")}
                        className={clsx(
                          "min-w-0 flex flex-col items-center justify-start p-3.5 rounded-xl cursor-pointer group transition-all border text-left focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                          isSelected
                            ? "bg-white/90 border-[var(--accent)]/50 shadow-sm scale-[1.02]"
                            : "border-transparent hover:bg-[#ebe4df]/70 hover:border-[#e4ddd8]"
                        )}
                        onClick={() => handleItemClick(item)}
                        onDoubleClick={() => openFile(item)}
                      >
                        {renderNodeIcon(item, "lg")}
                        <span
                          className={clsx(
                            "text-xs text-center truncate w-full mt-1 transition-colors",
                            isSelected
                              ? "text-[var(--accent)] font-bold"
                              : "text-[#4b4248] group-hover:text-[var(--ink)]"
                          )}
                        >
                          {item.name.replace(/_/g, " ")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#e4ddd8] text-xs font-semibold text-[#61525d]">
                        <th className="py-2 pr-4">
                          <button
                            type="button"
                            onClick={() => toggleSort("name")}
                            className="hover:text-[var(--ink)]"
                          >
                            Name {sortBy === "name" ? (sortAsc ? "↑" : "↓") : ""}
                          </button>
                        </th>
                        <th className="hidden sm:table-cell py-2 px-3 font-mono">
                          Permissions
                        </th>
                        <th className="py-2 px-3">
                          <button
                            type="button"
                            onClick={() => toggleSort("size")}
                            className="hover:text-[var(--ink)]"
                          >
                            Size {sortBy === "size" ? (sortAsc ? "↑" : "↓") : ""}
                          </button>
                        </th>
                        <th className="hidden sm:table-cell py-2 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => toggleSort("date")}
                            className="hover:text-[var(--ink)]"
                          >
                            Modified{" "}
                            {sortBy === "date" ? (sortAsc ? "↑" : "↓") : ""}
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e4ddd8]">
                      {filteredFiles.map((item) => {
                        const isSelected = selectedFile?.path === item.path;
                        return (
                          <tr
                            key={item.path}
                            onClick={() => handleItemClick(item)}
                            onDoubleClick={() => openFile(item)}
                            className={clsx(
                              "cursor-pointer transition-colors",
                              isSelected
                                ? "bg-white/90 text-[var(--accent)] font-semibold"
                                : "hover:bg-[#ebe4df]/60"
                            )}
                          >
                            <td className="py-2.5 pr-4">
                              <div className="flex items-center gap-2.5 min-w-0">
                                {renderNodeIcon(item, "sm")}
                                <span className="truncate" title={item.name}>
                                  {item.name}
                                </span>
                              </div>
                            </td>
                            <td className="hidden sm:table-cell py-2.5 px-3 font-mono text-xs text-[#61525d]">
                              {item.permissions}
                            </td>
                            <td className="py-2.5 px-3 text-xs text-[#61525d] whitespace-nowrap">
                              {item.size}
                            </td>
                            <td className="hidden sm:table-cell py-2.5 pl-3 text-xs text-[#61525d] text-right whitespace-nowrap">
                              {item.date}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {filteredFiles.length === 0 && (
                <div className="text-[#61525d] text-center w-full mt-20 flex flex-col items-center">
                  <FiSearch size={40} className="mb-4 opacity-25" />
                  <p className="text-sm">
                    {currentPath === "recent" && !searchQuery
                      ? "No recently opened items yet. Open a file or folder to see it here."
                      : `No items matching "${searchQuery}"`}
                  </p>
                </div>
              )}
            </div>

            {selectedFile && (
              <aside
                aria-label={`${selectedFile.name} details`}
                className="absolute inset-0 z-10 w-full bg-[#f7f5f2] flex flex-col md:static md:w-84 md:border-l border-[#e4ddd8]"
              >
                <div className="h-12 border-b border-[#e4ddd8] flex items-center justify-between px-4 bg-[#f2eeea]">
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="md:hidden text-sm font-semibold text-[var(--accent)]"
                  >
                    ← Back to files
                  </button>
                  <span className="hidden md:inline text-xs font-bold text-[#61525d] uppercase tracking-widest">
                    Details
                  </span>
                  <button
                    type="button"
                    aria-label="Close file details"
                    onClick={() => setSelectedFile(null)}
                    className="hidden md:block text-[#61525d] hover:text-[var(--accent)] rounded-full p-1.5 transition-colors"
                  >
                    <FiX />
                  </button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto">
                  <div className="flex justify-center mb-5">
                    {/\.(png|jpe?g|gif|webp)$/i.test(selectedFile.name) &&
                    selectedFile.link ? (
                      <div className="w-full overflow-hidden rounded-xl border border-[#e4ddd8] bg-white shadow-xs">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={selectedFile.link}
                          alt={selectedFile.name}
                          className="w-full max-h-44 object-contain bg-[#faf8f6]"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 bg-white border border-[#e4ddd8] rounded-2xl flex items-center justify-center shadow-xs">
                        {renderNodeIcon(selectedFile, "lg")}
                      </div>
                    )}
                  </div>

                  <h3 className="font-bold text-lg text-[var(--ink)] text-center mb-1 leading-tight break-words">
                    {selectedFile.name.replace(/_/g, " ")}
                  </h3>
                  <p className="text-center font-mono text-[11px] text-[#61525d] mb-4">
                    {selectedFile.permissions} · {selectedFile.size}
                  </p>

                  <button
                    type="button"
                    onClick={() => openFile(selectedFile)}
                    className="mb-5 w-full rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    {selectedFile.name.endsWith(".pdf")
                      ? "Open PDF"
                      : "Open file"}
                  </button>

                  <div
                    className="text-sm text-[#4b4248] leading-relaxed border-t border-[#e4ddd8] pt-5 min-h-[100px] overflow-auto
                    [&>h1]:text-xl [&>h1]:font-bold [&>h1]:mb-3 [&>h1]:text-[var(--ink)]
                    [&>h2]:text-lg [&>h2]:font-semibold [&>h2]:mt-4 [&>h2]:mb-2 [&>h2]:text-[var(--ink)]
                    [&>h3]:text-base [&>h3]:font-semibold [&>h3]:mt-3 [&>h3]:mb-1 [&>h3]:text-[var(--ink)]
                    [&>p]:mb-3 [&>p]:leading-relaxed
                    [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-3 [&>ul>li]:mb-1
                    [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-3 [&>ol>li]:mb-1
                    [&_a]:font-semibold [&_a]:text-[var(--accent-text)] [&_a]:underline [&_a:hover]:text-[var(--accent)]
                    [&_pre]:bg-[#300a24] [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre]:mb-3 [&_pre]:text-white/90
                    [&_code]:bg-[#ebe4df] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[var(--accent-text)]
                  "
                  >
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        a: ({ children, ...props }) => (
                          <a {...props} target="_blank" rel="noopener noreferrer">
                            {children} ↗
                          </a>
                        ),
                      }}
                    >
                      {selectedFile.content || "Empty file."}
                    </ReactMarkdown>
                  </div>
                </div>
              </aside>
            )}
          </section>
        </main>
      </div>
    </Window>
  );
}
