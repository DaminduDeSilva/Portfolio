"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/profile";
import { currentProjects } from "@/data/currentProjects";
import type { AppId } from "./WindowContext";

export const HOME_DIR = "/home/damindu";

export interface VfsNode {
  type: "folder" | "file";
  name: string;
  /** Full canonical path, e.g. /home/damindu/Projects/Cyber_Security */
  path: string;
  /** Parent directory path */
  parentPath: string;
  permissions: string;
  size: string;
  date: string;
  content?: string;
  link?: string;
  appId?: AppId;
  appParams?: { initialPath?: string; link?: string; name?: string; content?: string };
}

const VFS_TREE: Record<string, VfsNode[]> = {
  "/home/damindu": [
    {
      type: "folder",
      name: "Desktop",
      path: "/home/damindu/Desktop",
      parentPath: "/home/damindu",
      permissions: "drwxr-xr-x",
      size: "4.0 KB",
      date: "Today",
    },
    {
      type: "folder",
      name: "Documents",
      path: "/home/damindu/Documents",
      parentPath: "/home/damindu",
      permissions: "drwxr-xr-x",
      size: "4.0 KB",
      date: "Today",
    },
    {
      type: "folder",
      name: "Projects",
      path: "/home/damindu/Projects",
      parentPath: "/home/damindu",
      permissions: "drwxr-xr-x",
      size: "4.0 KB",
      date: "Today",
    },
    {
      type: "file",
      name: "README.md",
      path: "/home/damindu/README.md",
      parentPath: "/home/damindu",
      permissions: "-rw-r--r--",
      size: "1.2 KB",
      date: "Today",
      content:
        "# Portfolio Files\n\nBrowse my projects, achievements, certifications, and CV. Use **Files** or **Terminal** (`cd`, `ls`, `cat`, `tree`, `open`) to explore.",
    },
  ],
  "/home/damindu/Desktop": [
    {
      type: "folder",
      name: "Achievements",
      path: "/home/damindu/Desktop/Achievements",
      parentPath: "/home/damindu/Desktop",
      permissions: "drwxr-xr-x",
      size: "4.0 KB",
      date: "2026",
    },
    {
      type: "file",
      name: "About_me.html",
      path: "/home/damindu/Desktop/About_me.html",
      parentPath: "/home/damindu/Desktop",
      permissions: "-rw-r--r--",
      size: "18 KB",
      date: "Recent",
      appId: "about",
      content:
        "### About Me\n\nInteractive web profile showcasing my background, experience, projects, and awards.",
    },
    {
      type: "file",
      name: "Projects.html",
      path: "/home/damindu/Desktop/Projects.html",
      parentPath: "/home/damindu/Desktop",
      permissions: "-rw-r--r--",
      size: "24 KB",
      date: "Recent",
      appId: "showcase",
      content:
        "### Projects Showcase\n\nInteractive showcase of my cybersecurity, DevOps, and full-stack builds.",
    },
    {
      type: "file",
      name: "technologies.html",
      path: "/home/damindu/Desktop/technologies.html",
      parentPath: "/home/damindu/Desktop",
      permissions: "-rw-r--r--",
      size: "12 KB",
      date: "Recent",
      appId: "skills",
      content:
        "### Technologies\n\nInteractive overview of my security, backend, frontend, and DevOps stack.",
    },
    {
      type: "file",
      name: "Achievements.html",
      path: "/home/damindu/Desktop/Achievements.html",
      parentPath: "/home/damindu/Desktop",
      permissions: "-rw-r--r--",
      size: "14 KB",
      date: "Recent",
      appId: "achievements",
      content:
        "### Achievements & Certifications\n\nCompetition awards, hackathon finals, and verified certificates.",
    },
    {
      type: "file",
      name: "Resume.pdf",
      path: "/home/damindu/Desktop/Resume.pdf",
      parentPath: "/home/damindu/Desktop",
      permissions: "-rw-r--r--",
      size: "348 KB",
      date: "Today",
      link: "/resume.pdf",
      appId: "resume",
      content:
        "### Damindu De Silva — CV\n\nCybersecurity, DevOps, and backend development. Open this file to view the PDF.",
    },
    {
      type: "file",
      name: "Contact",
      path: "/home/damindu/Desktop/Contact",
      parentPath: "/home/damindu/Desktop",
      permissions: "-rw-r--r--",
      size: "4 KB",
      date: "Recent",
      appId: "contact",
      content: "### Contact\n\nEmail, GitHub, LinkedIn, and website links.",
    },
  ],
  "/home/damindu/Documents": [
    {
      type: "file",
      name: "Certifications.txt",
      path: "/home/damindu/Documents/Certifications.txt",
      parentPath: "/home/damindu/Documents",
      permissions: "-rw-r--r--",
      size: "4 KB",
      date: "2025",
      content: `### Professional Certifications\n\n${certifications
        .map(
          (certificate) =>
            `- [${certificate.title}](${certificate.url}) — ${certificate.issuer}`
        )
        .join("\n")}`,
    },
    {
      type: "file",
      name: "Resume.pdf",
      path: "/home/damindu/Documents/Resume.pdf",
      parentPath: "/home/damindu/Documents",
      permissions: "-rw-r--r--",
      size: "348 KB",
      date: "Today",
      link: "/resume.pdf",
      appId: "resume",
      content:
        "### Damindu De Silva — CV\n\nCybersecurity, DevOps, and backend development. Open this file to view the PDF.",
    },
  ],
  "/home/damindu/Projects": [
    {
      type: "folder",
      name: "Cyber_Security",
      path: "/home/damindu/Projects/Cyber_Security",
      parentPath: "/home/damindu/Projects",
      permissions: "drwxr-xr-x",
      size: "4.0 KB",
      date: "2026",
    },
    {
      type: "folder",
      name: "DevOps_Cloud",
      path: "/home/damindu/Projects/DevOps_Cloud",
      parentPath: "/home/damindu/Projects",
      permissions: "drwxr-xr-x",
      size: "4.0 KB",
      date: "2026",
    },
    {
      type: "folder",
      name: "Full_Stack",
      path: "/home/damindu/Projects/Full_Stack",
      parentPath: "/home/damindu/Projects",
      permissions: "drwxr-xr-x",
      size: "4.0 KB",
      date: "2025",
    },
  ],
  "/home/damindu/Projects/Cyber_Security": [
    ...currentProjects
      .filter((project) => project.path === "/Projects/Cyber_Security")
      .map((project) => {
        const name = `${project.title.replace(/[^a-zA-Z0-9]+/g, "_")}.md`;
        return {
          type: "file" as const,
          name,
          path: `/home/damindu/Projects/Cyber_Security/${name}`,
          parentPath: "/home/damindu/Projects/Cyber_Security",
          permissions: "-rw-r--r--",
          size: "6.4 KB",
          date: project.dates,
          content: `### ${project.title}\n\n${project.dates} · ${project.category}\n\n**Technologies:** ${project.stack}\n\n${project.description}`,
          link: "url" in project ? project.url : undefined,
        };
      }),
    {
      type: "file",
      name: "Web_Domain_Scanner.md",
      path: "/home/damindu/Projects/Cyber_Security/Web_Domain_Scanner.md",
      parentPath: "/home/damindu/Projects/Cyber_Security",
      permissions: "-rw-r--r--",
      size: "45 KB",
      date: "2025",
      content:
        "### Web Domain Scanner & Service Discovery\n\nPassive & active recon tool with AI LLM wordlist generation, CDN tracking, and API detection.\n\n**Technologies:** Python • RustScan • Nmap • Gemini API",
      link: "https://github.com/DaminduDeSilva/web-domain-scanner.git",
    },
    {
      type: "file",
      name: "Cryptographic_CTF.md",
      path: "/home/damindu/Projects/Cyber_Security/Cryptographic_CTF.md",
      parentPath: "/home/damindu/Projects/Cyber_Security",
      permissions: "-rw-r--r--",
      size: "12 KB",
      date: "2025",
      content:
        "### Cryptographic CTF Challenge - Web App\n\nSimulated challenge with AES-encrypted passwords & ECDSA private key recovery via nonce reuse attack patterns.\n\n**Technologies:** Python (Flask) • AES • ECDSA",
      link: "https://github.com/DaminduDeSilva/CTF-Challenge-Cryptography",
    },
    {
      type: "file",
      name: "Android_Sec_Analysis.pdf",
      path: "/home/damindu/Projects/Cyber_Security/Android_Sec_Analysis.pdf",
      parentPath: "/home/damindu/Projects/Cyber_Security",
      permissions: "-rw-r--r--",
      size: "1.2 MB",
      date: "2025",
      content:
        "### Android App Security Analysis\n\nOWASP Mobile security assessment finding insecure storage and weak authentication mechanisms in InsecureBankv2.\n\n**Tools:** Burp Suite • JADX • APKTool",
      link: "https://bit.ly/android-security-analysis",
    },
  ],
  "/home/damindu/Projects/DevOps_Cloud": [
    {
      type: "file",
      name: "CI_Insight.md",
      path: "/home/damindu/Projects/DevOps_Cloud/CI_Insight.md",
      parentPath: "/home/damindu/Projects/DevOps_Cloud",
      permissions: "-rw-r--r--",
      size: "14 KB",
      date: "2026",
      content:
        "### CI-Insight: Unified CI/CD Intelligence\n\nAn AI-powered CI/CD intelligence platform that unifies pipeline data, enables AI-driven security analysis, and supports DevSecOps workflows.\n\n**Technologies:** Next.js 16 • Tailwind CSS • App Router",
      link: "https://github.com/Dark-Side-Mora/ci-insight-presentation",
    },
  ],
  "/home/damindu/Projects/Full_Stack": [
    ...currentProjects
      .filter((project) => project.path === "/Projects/Full_Stack")
      .map((project) => {
        const name = `${project.title.replace(/[^a-zA-Z0-9]+/g, "_")}.md`;
        return {
          type: "file" as const,
          name,
          path: `/home/damindu/Projects/Full_Stack/${name}`,
          parentPath: "/home/damindu/Projects/Full_Stack",
          permissions: "-rw-r--r--",
          size: "8.2 KB",
          date: project.dates,
          content: `### ${project.title}\n\n${project.dates} · ${project.category}\n\n**Technologies:** ${project.stack}\n\n${project.description}`,
          link: "url" in project ? project.url : undefined,
        };
      }),
    {
      type: "file",
      name: "Supply_Chain_Platform.md",
      path: "/home/damindu/Projects/Full_Stack/Supply_Chain_Platform.md",
      parentPath: "/home/damindu/Projects/Full_Stack",
      permissions: "-rw-r--r--",
      size: "41 KB",
      date: "2025",
      content:
        "### Supply Chain Management Platform\n\nEnd-to-end global logistics dashboard capable of orchestrating complex railway and trucking transit operations simultaneously from one hub.\n\n**Technologies:** React.js • Node.js • MySQL",
      link: "https://github.com/DaminduDeSilva/Supply-Chain-Management-System",
    },
  ],
  "/home/damindu/Desktop/Achievements": achievements.map((achievement) => ({
    type: "file" as const,
    name: achievement.filename,
    path: `/home/damindu/Desktop/Achievements/${achievement.filename}`,
    parentPath: "/home/damindu/Desktop/Achievements",
    permissions: "-rw-r--r--",
    size: "420 KB",
    date: achievement.year,
    content: `### ${achievement.title}\n\n${achievement.organizer}\n\nYear: ${achievement.year}`,
    link: achievement.certificate,
    appId: "imageviewer" as AppId,
    appParams: { link: achievement.certificate, name: achievement.title },
  })),
};

/** Normalize legacy/shorthand paths (e.g. "/", "/Projects", "~") to canonical /home/damindu/... */
export function normalizeVfsPath(rawPath: string): string {
  const trimmed = rawPath.trim();
  if (!trimmed || trimmed === "/" || trimmed === "~") return HOME_DIR;
  if (trimmed.startsWith("~/")) return `${HOME_DIR}/${trimmed.slice(2)}`;
  if (trimmed.startsWith("/home/damindu")) {
    return trimmed.length > 1 && trimmed.endsWith("/")
      ? trimmed.slice(0, -1)
      : trimmed;
  }
  const clean = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const candidate = `${HOME_DIR}${clean}`;
  return candidate.length > 1 && candidate.endsWith("/")
    ? candidate.slice(0, -1)
    : candidate;
}

export function formatTildePath(canonicalPath: string): string {
  if (canonicalPath === HOME_DIR) return "~";
  if (canonicalPath.startsWith(`${HOME_DIR}/`)) {
    return `~${canonicalPath.slice(HOME_DIR.length)}`;
  }
  return canonicalPath;
}

export function resolvePath(cwd: string, target?: string): string {
  if (!target || target === "~") return HOME_DIR;
  const base = normalizeVfsPath(cwd);
  let combined = target;

  if (target === "/") {
    return HOME_DIR;
  } else if (target.startsWith("~/")) {
    combined = `${HOME_DIR}/${target.slice(2)}`;
  } else if (target.startsWith("/home/damindu")) {
    combined = target;
  } else if (target.startsWith("/")) {
    combined = `${HOME_DIR}${target}`;
  } else {
    combined = `${base}/${target}`;
  }

  const parts = combined.split("/").filter(Boolean);
  const stack: string[] = [];
  for (const part of parts) {
    if (part === ".") continue;
    if (part === "..") {
      if (stack.length > 2) stack.pop(); // Clamp at /home/damindu
    } else {
      stack.push(part);
    }
  }
  const resolved = `/${stack.join("/")}`;
  return resolved.startsWith(HOME_DIR) ? resolved : HOME_DIR;
}

interface VfsContextType {
  listDir: (path: string) => VfsNode[];
  isDir: (path: string) => boolean;
  getNode: (path: string) => VfsNode | undefined;
  recentItems: VfsNode[];
  recordRecent: (node: VfsNode) => void;
}

const VfsContext = createContext<VfsContextType | undefined>(undefined);

export function VfsProvider({ children }: { children: ReactNode }) {
  const [recentItems, setRecentItems] = useState<VfsNode[]>([]);

  const isDir = useCallback((path: string) => {
    const norm = normalizeVfsPath(path);
    return Boolean(VFS_TREE[norm]);
  }, []);

  const listDir = useCallback((path: string): VfsNode[] => {
    const norm = normalizeVfsPath(path);
    return VFS_TREE[norm] ?? [];
  }, []);

  const getNode = useCallback((path: string): VfsNode | undefined => {
    const norm = normalizeVfsPath(path);
    if (norm === HOME_DIR) {
      return {
        type: "folder",
        name: "damindu",
        path: HOME_DIR,
        parentPath: "/home",
        permissions: "drwxr-xr-x",
        size: "4.0 KB",
        date: "Today",
      };
    }
    const lastSlash = norm.lastIndexOf("/");
    const parent = norm.slice(0, lastSlash) || HOME_DIR;
    const name = norm.slice(lastSlash + 1);
    const siblings = VFS_TREE[parent] ?? [];
    return siblings.find((n) => n.name === name);
  }, []);

  const recordRecent = useCallback((node: VfsNode) => {
    setRecentItems((prev) =>
      [node, ...prev.filter((item) => item.path !== node.path)].slice(0, 12)
    );
  }, []);

  return (
    <VfsContext.Provider
      value={{ listDir, isDir, getNode, recentItems, recordRecent }}
    >
      {children}
    </VfsContext.Provider>
  );
}

export function useVfs() {
  const ctx = useContext(VfsContext);
  if (!ctx) throw new Error("useVfs must be used within a VfsProvider");
  return ctx;
}
