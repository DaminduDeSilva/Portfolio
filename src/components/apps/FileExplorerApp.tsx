"use client";

import React, { useState, useEffect } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import {
  FiFolder,
  FiFileText,
  FiChevronRight,
  FiHardDrive,
  FiHome,
  FiSearch,
  FiClock,
  FiX,
  FiPackage,
  FiMenu,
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
      name: "About_me.deb",
      path: "/Desktop",
      content:
        "### Ubuntu Package: About Me\n\nThis is a simulated installer for my professional profile app.",
      size: "450 KB",
      date: "Recent",
      icon: <FiPackage size={44} className="text-[#E95420] mb-2" />,
    },
    {
      type: "file",
      name: "technologies.html",
      path: "/Desktop",
      content:
        "### Technologies\n\nOpen the Skills app to browse my technical experience.",
      size: "12 KB",
      date: "Recent",
      icon: <FiFileText size={44} className="text-cyan-500 mb-2" />,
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
      name: "About_me.deb",
      path: "/Downloads",
      content:
        "### Ubuntu Package: About Me\n\nThis is a simulated installer for my professional profile app.",
      size: "450 KB",
      date: "Recent",
      icon: <FiPackage size={44} className="text-[#E95420] mb-2" />,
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
    } else if (item.name === "Damindu_De_Silva_CV.pdf") {
      openWindow("resume");
    } else if (item.name === "About_me.deb") {
      openWindow("about");
    } else if (item.name === "technologies.html") {
      openWindow("skills");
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
      <div className="bg-[#f3f6fb] h-full w-full flex text-[#1f2937] font-sans">
        {/* Sidebar */}
        <aside className="hidden md:flex w-52 bg-[#eef2f9] border-r border-[#d5ddeb] py-4 flex-col">
          <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Quick Access
          </div>
          <div className="space-y-1 px-2">
            {[
              { label: "Home", path: "/", icon: FiHome },
              { label: "Desktop", path: "/Desktop", icon: FiFolder },
              { label: "Documents", path: "/Documents", icon: FiHardDrive },
              { label: "Recent", path: "recent", icon: FiClock },
            ].map(({ label, path, icon: Icon }) => (
              <button key={path} type="button" onClick={() => openPath(path)} aria-current={currentPath === path ? "page" : undefined} className={clsx("w-full rounded-lg px-3 py-2 text-left flex items-center gap-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#E95420]", currentPath === path ? "bg-[#E95420] text-white shadow-sm" : "text-slate-700 hover:bg-white")}>
                <Icon aria-hidden="true" /> <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Internal Systems
          </div>
          <div className="space-y-1 px-2">
            {[
              { label: "Security Hub", path: "/Projects/Cyber_Security" },
              { label: "Binaries", path: "/Downloads" },
            ].map(({ label, path }) => (
              <button key={path} type="button" onClick={() => openPath(path)} aria-current={currentPath === path ? "page" : undefined} className={clsx("w-full rounded-lg px-3 py-2 text-left flex items-center gap-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#E95420]", currentPath === path ? "bg-[#E95420] text-white shadow-sm" : "text-slate-700 hover:bg-white")}>
                <FiChevronRight aria-hidden="true" /> <span>{label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Toolbar */}
          <header className="h-12 bg-white flex items-center px-4 border-b border-[#d5ddeb] space-x-2 shrink-0">
            <button type="button" className="md:hidden rounded p-2 text-slate-700" aria-label="Browse locations" aria-expanded={showMobileLocations} onClick={() => setShowMobileLocations(!showMobileLocations)}><FiMenu /></button>
            <nav className="flex items-center space-x-1">
              {getBreadcrumbs().map((crumb, idx, arr) => (
                <React.Fragment key={idx}>
                  <button
                    className={clsx(
                      "p-1.5 rounded cursor-pointer transition-colors text-sm outline-none",
                      idx === arr.length - 1
                        ? "text-slate-900 font-bold"
                        : "text-slate-500 hover:bg-slate-100",
                    )}
                    onClick={() => {
                      if (crumb === "Home") openPath("/");
                      else if (crumb === "Recent") openPath("recent");
                      else {
                        // Reconstruct path for deeper folders
                        const targetPath =
                          "/" + arr.slice(1, idx + 1).join("/");
                        openPath(targetPath);
                      }
                    }}
                  >
                    {crumb.replace(/_/g, " ")}
                  </button>
                  {idx < arr.length - 1 && (
                    <FiChevronRight className="text-slate-400 text-xs shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </nav>

            <div className="ml-auto w-48 lg:w-64 h-8 rounded-md border border-[#d7deea] bg-[#f8fbff] flex items-center px-2 text-gray-900 text-sm hidden sm:flex">
              <FiSearch className="mr-2 text-slate-400" />
              <input
                type="text"
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none w-full placeholder:text-slate-400"
              />
            </div>
          </header>

          {showMobileLocations && <nav aria-label="Locations" className="md:hidden flex flex-wrap gap-2 bg-white border-b border-[#d5ddeb] p-2">
            {[["Home", "/"], ["Desktop", "/Desktop"], ["Documents", "/Documents"], ["Recent", "recent"], ["Security Hub", "/Projects/Cyber_Security"], ["Binaries", "/Downloads"]].map(([label, path]) => <button type="button" key={path} onClick={() => openPath(path)} className="rounded-md bg-slate-100 px-3 py-2 text-sm text-slate-800 focus-visible:outline-2 focus-visible:outline-[#E95420]">{label}</button>)}
          </nav>}

          <section className="flex-1 flex overflow-hidden relative">
            <div className="flex-1 p-4 overflow-y-auto bg-[#f8fbff]">
              {currentPath === "/Desktop/Achievements" && (
                <div className="mb-5">
                  <h2 className="text-xl font-bold text-[#2c001e]">Awards & Achievements</h2>
                  <p className="text-sm text-slate-600">Select an achievement to view its certificate.</p>
                </div>
              )}
              {currentPath === "/Desktop/Achievements" ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {achievements.filter((achievement) => `${achievement.title} ${achievement.organizer} ${achievement.year}`.toLowerCase().includes(searchQuery.toLowerCase())).map((achievement) => (
                    <button key={achievement.certificate} type="button" onClick={() => {
                      const file = VFS["/Desktop/Achievements"].find((item) => item.link === achievement.certificate);
                      if (file) setRecentItems((previous) => [file, ...previous.filter((recent) => recent.link !== file.link)].slice(0, 12));
                      openWindow("imageviewer", { link: achievement.certificate, name: achievement.title });
                    }} className="flex w-full gap-4 rounded-xl border border-[#e8e2dd] bg-white p-4 text-left shadow-sm transition-colors hover:border-[#E95420] focus-visible:outline-2 focus-visible:outline-[#E95420]">
                      <FcApproval size={34} className="shrink-0" />
                      <span className="min-w-0">
                        <strong className="block text-sm text-[#2c001e]">{achievement.title}</strong>
                        <span className="block text-xs text-slate-600 mt-1">{achievement.organizer} · {achievement.year}</span>
                        <span className="block text-xs font-semibold text-[#b3441d] mt-2">{"certificateLabel" in achievement ? achievement.certificateLabel : "View certificate"}</span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-4">
                {filteredFiles.map((item, idx) => {
                  const isSelected = selectedFile?.name === item.name;
                  return (
                    <button
                      type="button"
                      key={idx}
                      className={clsx(
                        "flex flex-col items-center justify-start p-4 rounded-xl cursor-pointer group transition-all border text-left focus-visible:outline-2 focus-visible:outline-[#E95420]",
                        isSelected
                          ? "bg-white border-[#E95420]/30 shadow-md scale-[1.02]"
                          : "border-transparent hover:bg-white hover:border-[#d7deea]",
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
                        <div className="w-12 h-12 bg-white border border-gray-100 shadow-sm rounded-lg flex items-center justify-center mb-2 group-hover:bg-slate-50">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                            {item.name.split(".").pop()}
                          </span>
                        </div>
                      )}
                      <span
                        className={clsx(
                          "text-xs text-center break-words w-full mt-2 transition-colors",
                          isSelected
                            ? "text-[#E95420] font-bold"
                            : "text-slate-600 group-hover:text-slate-900",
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
                <div className="text-slate-400 text-center w-full mt-20 flex flex-col items-center">
                  <FiSearch size={40} className="mb-4 opacity-20" />
                  <p className="text-sm">{currentPath === "recent" && !searchQuery ? "No recently opened items yet. Open a file or folder to see it here." : `No items matching "${searchQuery}"`}</p>
                </div>
              )}
            </div>

            {selectedFile && (
              <aside aria-label={`${selectedFile.name} details`} className="absolute inset-0 z-10 w-full bg-white flex flex-col animate-in slide-in-from-right-8 duration-300 md:static md:w-80 md:border-l border-[#d5ddeb]">
                <div className="h-12 border-b border-[#d5ddeb] flex items-center justify-between px-4 bg-slate-50/50">
                  <button type="button" onClick={() => setSelectedFile(null)} className="md:hidden text-sm font-semibold text-[#E95420] focus-visible:outline-2 focus-visible:outline-[#E95420]">← Back to files</button>
                  <span className="hidden md:inline text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Metadata
                  </span>
                  <button
                    type="button"
                    aria-label="Close file details"
                    onClick={() => setSelectedFile(null)}
                    className="hidden md:block text-slate-400 hover:text-red-500 rounded-full p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#E95420]"
                  >
                    <FiX />
                  </button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto">
                  <div className="flex justify-center mb-8">
                    <div className="w-28 h-28 bg-[#f8fbff] border border-gray-100 shadow-inner rounded-2xl flex items-center justify-center">
                      {selectedFile.icon ? (
                        selectedFile.icon
                      ) : (
                        <FcDocument size={64} className="drop-shadow-sm" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-bold text-xl text-slate-900 text-center mb-1 leading-tight">
                    {selectedFile.name.replace(/_/g, " ")}
                  </h3>
                  <button type="button" onClick={() => openFile(selectedFile)} className="mt-4 mb-5 w-full rounded-lg bg-[#E95420] px-4 py-3 font-semibold text-white hover:bg-[#c74617] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E95420]">{selectedFile.name === "Damindu_De_Silva_CV.pdf" ? "Open PDF" : selectedFile.name.toLowerCase().endsWith(".pdf") ? "View report" : "Open file"}</button>
                  {selectedFile.date && !["Today", "Recent"].includes(selectedFile.date) && <p className="mb-5 text-center text-xs text-slate-500">{selectedFile.date}</p>}

                  <div
                    className="text-sm text-slate-700 leading-relaxed bg-[#f8fbff] p-5 rounded-xl border border-blue-50 shadow-sm min-h-[100px] overflow-auto
                    [&>h1]:text-xl [&>h1]:font-bold [&>h1]:mb-3 [&>h1]:text-[#E95420]
                    [&>h2]:text-lg [&>h2]:font-semibold [&>h2]:mt-4 [&>h2]:mb-2 [&>h2]:text-slate-800
                    [&>h3]:text-base [&>h3]:font-medium [&>h3]:mt-3 [&>h3]:mb-1 [&>h3]:text-slate-800
                    [&>p]:mb-3 [&>p]:leading-relaxed
                    [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-3 [&>ul>li]:mb-1
                    [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-3 [&>ol>li]:mb-1
                    [&>a]:text-blue-600 [&>a]:underline [&>a:hover]:text-blue-800
                    [&>pre]:bg-slate-800 [&>pre]:p-3 [&>pre]:rounded-md [&>pre]:overflow-x-auto [&>pre]:mb-3 [&>pre]:text-slate-200
                    [&>code]:bg-slate-200 [&>code]:px-1.5 [&>code]:py-0.5 [&>code]:rounded [&>code]:text-red-600
                  "
                  >
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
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
