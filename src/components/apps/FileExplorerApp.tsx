"use client";

import React, { useState, useEffect } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import {
  FiFolder,
  FiFileText,
  FiChevronRight,
  FiHardDrive,
  FiHome,
  FiSearch,
  FiClock,
  FiX,
  FiUser,
  FiMenu,
  FiLayers,
  FiMail,
} from "react-icons/fi";
import { BsFiletypePdf } from "react-icons/bs";
import {
  FcFolder,
  FcApproval,
  FcDocument,
} from "react-icons/fc";
import { clsx } from "clsx";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/profile";
import { currentProjects } from "@/data/currentProjects";

interface FileNode {
  type: "folder" | "file";
  name: string;
  path: string;
  target?: string;
  content?: string;
  link?: string;
  size?: string;
  date?: string;
  icon?: React.ReactNode;
}

const VFS: Record<string, FileNode[]> = {
  "/": [
    {
      type: "folder",
      name: "Desktop",
      path: "/Desktop",
      icon: <FcFolder size={44} className="drop-shadow mb-2" />,
    },
    {
      type: "file",
      name: "Damindu_De_Silva_CV.pdf",
      path: "/Desktop",
      content:
        "### Damindu De Silva — CV\n\nCybersecurity, DevOps, and backend development. Open this file to view the PDF.",
      link: "/resume.pdf",
      size: "348 KB",
      date: "Today",
      icon: <BsFiletypePdf size={44} className="text-red-500 mb-2" />,
    },
    {
      type: "folder",
      name: "Projects",
      path: "/Projects",
      icon: <FcFolder size={44} className="drop-shadow mb-2" />,
    },
    {
      type: "folder",
      name: "Documents",
      path: "/Documents",
      icon: <FcFolder size={44} className="drop-shadow mb-2" />,
    },
    {
      type: "folder",
      name: "Downloads",
      path: "/Downloads",
      icon: <FcFolder size={44} className="drop-shadow mb-2" />,
    },
    {
      type: "file",
      name: "README.md",
      path: "/",
      content:
        "# Portfolio Files\n\nBrowse my projects, achievements, certifications, and CV. Select a file and choose Open to read it.",
      size: "1 KB",
      date: "Today",
      icon: <FcDocument size={44} className="drop-shadow mb-2" />,
    },
  ],
  "/Desktop": [
    {
      type: "folder",
      name: "Achievements",
      path: "/Desktop/Achievements",
      icon: <FcApproval size={44} className="drop-shadow mb-2" />,
    },
    {
      type: "file",
      name: "About_me.html",
      path: "/Desktop",
      content:
        "### About Me\n\nInteractive web profile showcasing my background, experience, projects, and awards.",
      size: "18 KB",
      date: "Recent",
      icon: <FiUser size={44} className="text-[var(--accent)] mb-2" />,
    },
    {
      type: "file",
      name: "technologies.html",
      path: "/Desktop",
      content:
        "### Technologies\n\nOpen the Skills app to browse my technical experience.",
      size: "12 KB",
      date: "Recent",
      icon: <FiFileText size={44} className="text-[var(--accent)] mb-2" />,
    },
    {
      type: "file",
      name: "Projects.html",
      path: "/Desktop",
      content:
        "### Projects Showcase\n\nInteractive showcase of my cybersecurity, DevOps, and full-stack builds.",
      size: "24 KB",
      date: "Recent",
      icon: <FiLayers size={44} className="text-[var(--accent)] mb-2" />,
    },
    {
      type: "file",
      name: "Resume.pdf",
      path: "/Desktop",
      content:
        "### Damindu De Silva — CV\n\nCybersecurity, DevOps, and backend development. Open this file to view the PDF.",
      link: "/resume.pdf",
      size: "348 KB",
      date: "Today",
      icon: <BsFiletypePdf size={44} className="text-red-500 mb-2" />,
    },
    {
      type: "file",
      name: "Contact",
      path: "/Desktop",
      content:
        "### Contact\n\nEmail, GitHub, LinkedIn, and website links.",
      size: "4 KB",
      date: "Recent",
      icon: <FiMail size={44} className="text-[var(--accent)] mb-2" />,
    },
  ],
  "/Documents": [
    {
      type: "file",
      name: "Certifications.txt",
      path: "/Documents",
      content:
        `### Professional Certifications\n\n${certifications.map((certificate) => `- [${certificate.title}](${certificate.url}) — ${certificate.issuer}`).join("\n")}`,
      size: "4 KB",
      date: "2025",
      icon: <FcDocument size={44} className="drop-shadow mb-2" />,
    },
  ],
  "/Projects": [
    {
      type: "folder",
      name: "Cyber_Security",
      path: "/Projects/Cyber_Security",
    },
    { type: "folder", name: "DevOps_Cloud", path: "/Projects/DevOps_Cloud" },
    { type: "folder", name: "Full_Stack", path: "/Projects/Full_Stack" },
  ],
  "/Projects/Cyber_Security": [
    ...currentProjects.filter((project) => project.path === "/Projects/Cyber_Security").map((project) => ({
      type: "file" as const,
      name: `${project.title.replace(/[^a-zA-Z0-9]+/g, "_")}.md`,
      path: project.path,
      content: `### ${project.title}\n\n${project.dates} · ${project.category}\n\n**Technologies:** ${project.stack}\n\n${project.description}`,
      link: "url" in project ? project.url : undefined,
      date: project.dates,
    })),
    {
      type: "file",
      name: "Web_Domain_Scanner.md",
      path: "/Projects/Cyber_Security",
      content:
        "### Web Domain Scanner & Service Discovery\n\nPassive & active recon tool with AI LLM wordlist generation, CDN tracking, and API detection.\n\n**Technologies:** Python • RustScan • Nmap • Gemini API",
      link: "https://github.com/DaminduDeSilva/web-domain-scanner.git",
      size: "45 KB",
      date: "2025",
    },
    {
      type: "file",
      name: "Cryptographic_CTF.md",
      path: "/Projects/Cyber_Security",
      content:
        "### Cryptographic CTF Challenge - Web App\n\nSimulated challenge with AES-encrypted passwords & ECDSA private key recovery via nonce reuse attack patterns.\n\n**Technologies:** Python (Flask) • AES • ECDSA",
      link: "https://github.com/DaminduDeSilva/CTF-Challenge-Cryptography",
      size: "12 KB",
      date: "2025",
    },
    {
      type: "file",
      name: "Android_Sec_Analysis.pdf",
      path: "/Projects/Cyber_Security",
      content:
        "### Android App Security Analysis\n\nOWASP Mobile security assessment finding insecure storage and weak authentication mechanisms in InsecureBankv2.\n\n**Tools:** Burp Suite • JADX • APKTool",
      link: "https://bit.ly/android-security-analysis",
      size: "1.2 MB",
      date: "2025",
    },
  ],
  "/Projects/DevOps_Cloud": [
    {
      type: "file",
      name: "CI_Insight.tsx",
      path: "/Projects/DevOps_Cloud",
      content:
        "### CI-Insight: Unified CI/CD Intelligence\n\nAn AI-powered CI/CD intelligence platform that unifies pipeline data, enables AI-driven security analysis, and supports DevSecOps workflows through a cinematic, interactive dashboard framework.\n\n**Technologies:** Next.js 16 • Tailwind CSS • App Router",
      link: "https://github.com/Dark-Side-Mora/ci-insight-presentation",
      size: "140 KB",
      date: "2026",
    },
  ],
  "/Projects/Full_Stack": [
    ...currentProjects.filter((project) => project.path === "/Projects/Full_Stack").map((project) => ({
      type: "file" as const,
      name: `${project.title.replace(/[^a-zA-Z0-9]+/g, "_")}.md`,
      path: project.path,
      content: `### ${project.title}\n\n${project.dates} · ${project.category}\n\n**Technologies:** ${project.stack}\n\n${project.description}`,
      link: "url" in project ? project.url : undefined,
      date: project.dates,
    })),
    {
      type: "file",
      name: "Supply_Chain_Platform.js",
      path: "/Projects/Full_Stack",
      content:
        "### Supply Chain Management Platform\n\nEnd-to-end global logistics dashboard capable of orchestrating complex railway and trucking transit operations simultaneously from one hub.\n\n**Technologies:** React.js • Node.js • MySQL",
      link: "https://github.com/DaminduDeSilva/Supply-Chain-Management-System",
      size: "410 KB",
      date: "2026",
    },
  ],
  "/Desktop/Achievements": achievements.map((achievement) => ({
    type: "file",
    name: achievement.filename,
    path: "/Desktop/Achievements",
    content: `### ${achievement.title}\n\n${achievement.organizer}\n\nYear: ${achievement.year}`,
    link: achievement.certificate,
    date: achievement.year,
  })),
  "/Downloads": [
    {
      type: "file",
      name: "About_me.html",
      path: "/Downloads",
      content:
        "### About Me\n\nInteractive web profile showcasing my background, experience, projects, and awards.",
      size: "18 KB",
      date: "Recent",
      icon: <FiUser size={44} className="text-[var(--accent)] mb-2" />,
    },
    {
      type: "file",
      name: "technologies.html",
      path: "/Downloads",
      content:
        "### Tech Stack Config\n\nA JSON configuration file containing my full technology stack proficiency.",
      size: "12 KB",
      date: "Recent",
      icon: <FiFileText size={44} className="text-cyan-500 mb-2" />,
    },
  ],
};

export default function FileExplorerApp() {
  const { windows, openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;
  const sidebarBg = heroTheme.heroBg;
  const [currentPath, setCurrentPath] = useState<string>("/");
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentItems, setRecentItems] = useState<FileNode[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = JSON.parse(localStorage.getItem("portfolio-recent-files") || "[]") as { path: string; name: string }[];
      return saved.flatMap(({ path, name }) => {
        const node = Object.values(VFS).flat().find((item) => item.path === path && item.name === name);
        return node ? [node] : [];
      });
    } catch { return []; }
  });
  const [showMobileLocations, setShowMobileLocations] = useState(false);

  useEffect(() => {
    localStorage.setItem("portfolio-recent-files", JSON.stringify(recentItems.map(({ path, name }) => ({ path, name }))));
  }, [recentItems]);

  const openFile = (item: FileNode) => {
    if (item.type === "folder") { openPath(item.path); return; }
    if (item.name.toLowerCase().endsWith(".md") || item.name === "README.md") {
      const source = item.link ? `\n\n[View source](${item.link})` : "";
      openWindow("markdownviewer", { content: `${item.content || "Empty file"}${source}`, name: item.name });
    } else if (/\.(png|jpe?g|gif|webp)$/i.test(item.name) && item.link) {
      openWindow("imageviewer", { link: item.link, name: item.name });
    } else if (
      item.name === "Damindu_De_Silva_CV.pdf" ||
      item.name === "Resume.pdf"
    ) {
      openWindow("resume");
    } else if (item.name === "About_me.html") {
      openWindow("about");
    } else if (item.name === "technologies.html") {
      openWindow("skills");
    } else if (item.name === "Projects.html") {
      openWindow("showcase");
    } else if (item.name === "Contact") {
      openWindow("contact");
    } else if (item.link) {
      openWindow("markdownviewer", { content: `${item.content || ""}\n\n[View document or source](${item.link})`, name: item.name });
    } else {
      openWindow("markdownviewer", { content: item.content || "No preview available.", name: item.name });
    }
  };

  // Sync with window params for deep-linking (e.g. from Desktop shortcuts)
  const initialPath = windows.projects.params?.initialPath;
  useEffect(() => {
    if (initialPath) {
      const timer = setTimeout(() => { setCurrentPath(initialPath); setSelectedFile(null); }, 0);
      return () => clearTimeout(timer);
      // We don't delete from the context directly here to avoid mutation issues,
      // the openWindow call handles the update.
    }
  }, [initialPath]);

  const openPath = (path: string) => {
    if (path !== "/" && path !== "recent" && VFS[path]) {
      const folder: FileNode = { type: "folder", name: path.split("/").pop() || path, path };
      setRecentItems((previous) => [folder, ...previous.filter((recent) => !(recent.type === "folder" && recent.path === path))].slice(0, 12));
    }
    setCurrentPath(path);
    setSelectedFile(null);
    setSearchQuery("");
    setShowMobileLocations(false);
  };

  const handleItemClick = (item: FileNode) => {
    setRecentItems((previous) => [item, ...previous.filter((recent) => !(recent.path === item.path && recent.name === item.name))].slice(0, 12));
    if (item.type === "folder") {
      openPath(item.path);
    } else if (item.type === "file") {
      setSelectedFile(item);
    }
  };

  const currentFiles =
    currentPath === "recent" ? recentItems : VFS[currentPath] || [];

  const filteredFiles = currentFiles.filter((f) =>
    `${f.name} ${f.content || ""}`.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getBreadcrumbs = () => {
    if (currentPath === "recent") return ["Recent"];
    if (currentPath === "/") return ["Home"];
    return ["Home", ...currentPath.split("/").filter(Boolean)];
  };

  return (
    <Window id="projects" defaultSize={{ width: 1000, height: 700 }}>
      <div className="font-ubuntu bg-[#f7f5f2] h-full w-full flex text-[var(--ink)]">
        {/* Wallpaper-synced Dark Sidebar */}
        <aside
          style={{ backgroundColor: sidebarBg }}
          className="hidden md:flex w-56 text-white py-5 flex-col shrink-0 transition-colors duration-300"
        >
          <div className="px-4 py-1.5 text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1">
            Quick Access
          </div>
          <div className="space-y-1 px-2.5">
            {[
              { label: "Home", path: "/", icon: FiHome },
              { label: "Desktop", path: "/Desktop", icon: FiFolder },
              { label: "Documents", path: "/Documents", icon: FiHardDrive },
              { label: "Recent", path: "recent", icon: FiClock },
            ].map(({ label, path, icon: Icon }) => (
              <button
                key={path}
                type="button"
                onClick={() => openPath(path)}
                aria-current={currentPath === path ? "page" : undefined}
                className={clsx(
                  "w-full rounded-lg px-3 py-2 text-left flex items-center gap-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                  currentPath === path
                    ? "bg-[var(--accent)] text-white font-semibold shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon aria-hidden="true" className="shrink-0" />{" "}
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="mt-7 px-4 py-1.5 text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1">
            Internal Systems
          </div>
          <div className="space-y-1 px-2.5">
            {[
              { label: "Security Hub", path: "/Projects/Cyber_Security" },
              { label: "Binaries", path: "/Downloads" },
            ].map(({ label, path }) => (
              <button
                key={path}
                type="button"
                onClick={() => openPath(path)}
                aria-current={currentPath === path ? "page" : undefined}
                className={clsx(
                  "w-full rounded-lg px-3 py-2 text-left flex items-center gap-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                  currentPath === path
                    ? "bg-[var(--accent)] text-white font-semibold shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                <FiChevronRight aria-hidden="true" className="shrink-0" />{" "}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Toolbar */}
          <header className="h-12 bg-[#f7f5f2] flex items-center px-4 border-b border-[#e4ddd8] space-x-2 shrink-0">
            <button
              type="button"
              className="md:hidden rounded p-2 text-[var(--ink)]"
              aria-label="Browse locations"
              aria-expanded={showMobileLocations}
              onClick={() => setShowMobileLocations(!showMobileLocations)}
            >
              <FiMenu />
            </button>
            <nav className="flex items-center space-x-1 min-w-0 overflow-x-auto">
              {getBreadcrumbs().map((crumb, idx, arr) => (
                <React.Fragment key={idx}>
                  <button
                    className={clsx(
                      "px-2 py-1 rounded cursor-pointer transition-colors text-sm outline-none whitespace-nowrap",
                      idx === arr.length - 1
                        ? "text-[var(--ink)] font-bold"
                        : "text-[#61525d] hover:bg-[#ebe4df]",
                    )}
                    onClick={() => {
                      if (crumb === "Home") openPath("/");
                      else if (crumb === "Recent") openPath("recent");
                      else {
                        const targetPath =
                          "/" + arr.slice(1, idx + 1).join("/");
                        openPath(targetPath);
                      }
                    }}
                  >
                    {crumb.replace(/_/g, " ")}
                  </button>
                  {idx < arr.length - 1 && (
                    <FiChevronRight className="text-[var(--accent-text)] text-xs shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </nav>

            <div className="ml-auto w-48 lg:w-64 h-8 rounded-full border border-[#d6cdc7] bg-white/80 flex items-center px-3 text-[var(--ink)] text-sm hidden sm:flex focus-within:border-[var(--accent)]">
              <FiSearch className="mr-2 text-[#61525d] shrink-0" />
              <input
                type="text"
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none w-full placeholder:text-[#61525d]/70"
              />
            </div>
          </header>

          {showMobileLocations && (
            <nav
              aria-label="Locations"
              className="md:hidden flex flex-wrap gap-2 bg-[#300a24] border-b border-[#e4ddd8] p-3"
            >
              {[
                ["Home", "/"],
                ["Desktop", "/Desktop"],
                ["Documents", "/Documents"],
                ["Recent", "recent"],
                ["Security Hub", "/Projects/Cyber_Security"],
                ["Binaries", "/Downloads"],
              ].map(([label, path]) => (
                <button
                  type="button"
                  key={path}
                  onClick={() => openPath(path)}
                  className={clsx(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                    currentPath === path
                      ? "bg-[var(--accent)] text-white"
                      : "bg-white/10 text-white/85 hover:bg-white/20",
                  )}
                >
                  {label}
                </button>
              ))}
            </nav>
          )}

          <section className="flex-1 flex overflow-hidden relative">
            <div
              className="flex-1 p-5 sm:p-6 overflow-y-auto bg-[#f7f5f2]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            >
              {currentPath === "/Desktop/Achievements" && (
                <div
                  style={{ background: heroTheme.heroGradient }}
                  className="-mx-5 -mt-5 sm:-mx-6 sm:-mt-6 mb-6 px-6 py-7 text-white border-b border-[#e4ddd8]"
                >
                  <p className="text-xs font-medium text-[var(--accent)]">
                    Honors &amp; Competitions
                  </p>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Awards &amp; Achievements
                  </h2>
                  <p className="mt-1.5 text-sm text-white/75">
                    Select any achievement below to inspect its certificate.
                  </p>
                </div>
              )}
              {currentPath === "/Desktop/Achievements" ? (
                <div className="divide-y divide-[#e4ddd8] border-b border-[#e4ddd8]">
                  {achievements
                    .filter((achievement) =>
                      `${achievement.title} ${achievement.organizer} ${achievement.year}`
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()),
                    )
                    .map((achievement) => (
                      <button
                        key={achievement.certificate}
                        type="button"
                        onClick={() => {
                          const file = VFS["/Desktop/Achievements"].find(
                            (item) => item.link === achievement.certificate,
                          );
                          if (file)
                            setRecentItems((previous) =>
                              [
                                file,
                                ...previous.filter(
                                  (recent) => recent.link !== file.link,
                                ),
                              ].slice(0, 12),
                            );
                          openWindow("imageviewer", {
                            link: achievement.certificate,
                            name: achievement.title,
                          });
                        }}
                        className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                      >
                        <div className="flex min-w-0 items-start gap-3.5">
                          <FcApproval size={28} className="mt-0.5 shrink-0" />
                          <span className="min-w-0">
                            <strong className="block text-base font-bold text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text)]">
                              {achievement.title}
                            </strong>
                            <span className="block text-sm text-[#61525d] mt-0.5">
                              {achievement.organizer} · {achievement.year}
                            </span>
                          </span>
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-[var(--accent-text)] opacity-80 transition-opacity group-hover:opacity-100">
                          {"certificateLabel" in achievement
                            ? achievement.certificateLabel
                            : "View certificate"}
                        </span>
                      </button>
                    ))}
                </div>
              ) : (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-3">
                  {filteredFiles.map((item, idx) => {
                    const isSelected = selectedFile?.name === item.name;
                    return (
                      <button
                        type="button"
                        key={idx}
                        className={clsx(
                          "flex flex-col items-center justify-start p-3.5 rounded-xl cursor-pointer group transition-all border text-left focus-visible:outline-2 focus-visible:outline-[var(--accent)]",
                          isSelected
                            ? "bg-white/90 border-[var(--accent)]/50 shadow-sm scale-[1.02]"
                            : "border-transparent hover:bg-[#ebe4df]/70 hover:border-[#e4ddd8]",
                        )}
                        onClick={() => handleItemClick(item)}
                        onDoubleClick={() => openFile(item)}
                      >
                        {item.icon ? (
                          item.icon
                        ) : item.type === "folder" ? (
                          <FcFolder
                            size={44}
                            className="drop-shadow-sm mb-2 group-hover:scale-110 transition-transform"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-white border border-[#e4ddd8] shadow-xs rounded-lg flex items-center justify-center mb-2 group-hover:border-[#cfc5bf]">
                            <span className="text-[10px] font-bold text-[#61525d] uppercase tracking-tighter">
                              {item.name.split(".").pop()}
                            </span>
                          </div>
                        )}
                        <span
                          className={clsx(
                            "text-xs text-center break-words w-full mt-1.5 transition-colors",
                            isSelected
                              ? "text-[var(--accent)] font-bold"
                              : "text-[#4b4248] group-hover:text-[var(--ink)]",
                          )}
                        >
                          {item.name.replace(/_/g, " ")}
                        </span>
                      </button>
                    );
                  })}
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
                className="absolute inset-0 z-10 w-full bg-[#f7f5f2] flex flex-col animate-in slide-in-from-right-8 duration-300 md:static md:w-84 md:border-l border-[#e4ddd8]"
              >
                <div className="h-12 border-b border-[#e4ddd8] flex items-center justify-between px-4 bg-[#f2eeea]">
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="md:hidden text-sm font-semibold text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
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
                    className="hidden md:block text-[#61525d] hover:text-[var(--accent)] rounded-full p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  >
                    <FiX />
                  </button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto">
                  <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 bg-white border border-[#e4ddd8] rounded-2xl flex items-center justify-center shadow-xs">
                      {selectedFile.icon ? (
                        selectedFile.icon
                      ) : (
                        <FcDocument size={56} className="drop-shadow-sm" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-bold text-xl text-[var(--ink)] text-center mb-1 leading-tight">
                    {selectedFile.name.replace(/_/g, " ")}
                  </h3>
                  <button
                    type="button"
                    onClick={() => openFile(selectedFile)}
                    className="mt-4 mb-5 w-full rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {selectedFile.name === "Damindu_De_Silva_CV.pdf"
                      ? "Open PDF"
                      : selectedFile.name.toLowerCase().endsWith(".pdf")
                        ? "View report"
                        : "Open file"}
                  </button>
                  {selectedFile.date &&
                    !["Today", "Recent"].includes(selectedFile.date) && (
                      <p className="mb-5 text-center text-xs text-[#61525d]">
                        {selectedFile.date}
                      </p>
                    )}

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
