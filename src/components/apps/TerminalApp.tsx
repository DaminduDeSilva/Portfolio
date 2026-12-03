"use client";

import React, { useState, useRef, useEffect } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import {
  useVfs,
  HOME_DIR,
  normalizeVfsPath,
  resolvePath,
  formatTildePath,
} from "@/contexts/VfsContext";
import { profile } from "@/data/profile";
import { currentProjects } from "@/data/currentProjects";

interface OutputLine {
  id: number;
  text: React.ReactNode;
}

function TerminalPrompt({ dir }: { dir: string }) {
  return (
    <span className="select-none font-bold shrink-0">
      <span className="text-[#8ae234]">damindu@portfolio</span>
      <span className="text-white">:</span>
      <span className="text-[#729fcf]">{dir}</span>
      <span className="text-white">$ </span>
    </span>
  );
}

const BUILTIN_COMMANDS = [
  "help",
  "pwd",
  "cd",
  "ls",
  "cat",
  "tree",
  "open",
  "about",
  "projects",
  "skills",
  "contact",
  "clear",
  "exit",
];

export default function TerminalApp() {
  const { windows, closeWindow, openWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const { listDir, isDir, getNode, recordRecent } = useVfs();

  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  const [cwd, setCwd] = useState<string>(HOME_DIR);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const [output, setOutput] = useState<OutputLine[]>([
    { id: 1, text: "Portfolio Shell — damindu.work" },
    { id: 2, text: "Type 'help' to see available commands." },
  ]);

  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync cwd when launched via "Open in Terminal" from File Explorer
  const initialPath = windows.terminal.params?.initialPath;
  useEffect(() => {
    if (!initialPath) return;
    const norm = normalizeVfsPath(initialPath);
    if (isDir(norm)) {
      const frame = requestAnimationFrame(() => setCwd(norm));
      return () => cancelAnimationFrame(frame);
    }
  }, [initialPath, isDir]);

  // Auto scroll only the terminal container (never the outer mobile viewport)
  useEffect(() => {
    const el = terminalScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [output]);

  const tildeCwd = formatTildePath(cwd);

  const renderTreeLines = (dirPath: string, prefix = ""): React.ReactNode[] => {
    const entries = listDir(dirPath);
    const lines: React.ReactNode[] = [];
    entries.forEach((entry, idx) => {
      const isLast = idx === entries.length - 1;
      const connector = isLast ? "└── " : "├── ";
      const childPrefix = prefix + (isLast ? "    " : "│   ");
      lines.push(
        <div key={entry.path}>
          <span>{prefix + connector}</span>
          <span
            className={
              entry.type === "folder" ? "text-[#729fcf] font-bold" : "text-white"
            }
          >
            {entry.name}
            {entry.type === "folder" ? "/" : ""}
          </span>
        </div>
      );
      if (entry.type === "folder") {
        lines.push(...renderTreeLines(entry.path, childPrefix));
      }
    });
    return lines;
  };

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey && e.key.toLowerCase() === "c") {
      const selected = window.getSelection()?.toString();
      if (selected) return;
      e.preventDefault();
      setOutput((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: (
            <span>
              <TerminalPrompt dir={tildeCwd} />
              {input}^C
            </span>
          ),
        },
      ]);
      setInput("");
      setHistIdx(-1);
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setOutput([]);
      return;
    }

    // Up/Down command history
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx =
        histIdx === -1 ? cmdHistory.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === -1) return;
      if (histIdx >= cmdHistory.length - 1) {
        setHistIdx(-1);
        setInput("");
      } else {
        const nextIdx = histIdx + 1;
        setHistIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
      return;
    }

    // Tab autocomplete for commands and paths in cwd
    if (e.key === "Tab") {
      e.preventDefault();
      const parts = input.split(/\s+/);
      if (parts.length <= 1) {
        const prefix = parts[0]?.toLowerCase() ?? "";
        const match = BUILTIN_COMMANDS.find((c) => c.startsWith(prefix));
        if (match) setInput(match + " ");
      } else {
        const partial = parts[parts.length - 1];
        const entries = listDir(cwd);
        const match = entries.find((item) =>
          item.name.toLowerCase().startsWith(partial.toLowerCase())
        );
        if (match) {
          parts[parts.length - 1] =
            match.type === "folder" ? `${match.name}/` : match.name;
          setInput(parts.join(" "));
        }
      }
      return;
    }

    if (e.key === "Enter") {
      const raw = input.trim();
      if (raw) {
        setCmdHistory((prev) => [...prev, raw]);
      }
      setHistIdx(-1);

      const tokens = raw.split(/\s+/);
      const command = (tokens[0] || "").toLowerCase();
      const args = tokens.slice(1);

      const newOutput: OutputLine[] = [
        ...output,
        {
          id: Date.now(),
          text: (
            <span>
              <TerminalPrompt dir={tildeCwd} />
              {input}
            </span>
          ),
        },
      ];

      switch (command) {
        case "help":
          newOutput.push(
            { id: Date.now() + 1, text: "Filesystem & navigation:" },
            { id: Date.now() + 2, text: "  pwd           Print working directory" },
            { id: Date.now() + 3, text: "  cd [dir]      Change directory (., .., ~)" },
            { id: Date.now() + 4, text: "  ls [-l] [dir] List directory contents" },
            { id: Date.now() + 5, text: "  cat <file>    Read file contents" },
            { id: Date.now() + 6, text: "  tree [dir]    Show directory tree" },
            { id: Date.now() + 7, text: "  open <target> Open file or folder in GUI" },
            { id: Date.now() + 8, text: "Portfolio shortcuts:" },
            { id: Date.now() + 9, text: "  about | projects | skills | contact | clear | exit" }
          );
          break;

        case "pwd":
          newOutput.push({ id: Date.now() + 1, text: cwd });
          break;

        case "cd": {
          const target = resolvePath(cwd, args[0]);
          if (isDir(target)) {
            setCwd(target);
          } else {
            newOutput.push({
              id: Date.now() + 1,
              text: `bash: cd: ${args[0]}: No such directory`,
            });
          }
          break;
        }

        case "ls": {
          const longFormat = args.includes("-l") || args.includes("-la");
          const pathArg = args.find((a) => !a.startsWith("-"));
          const target = pathArg ? resolvePath(cwd, pathArg) : cwd;
          if (!isDir(target)) {
            newOutput.push({
              id: Date.now() + 1,
              text: `ls: cannot access '${pathArg}': No such directory`,
            });
            break;
          }
          const entries = listDir(target);
          if (longFormat) {
            newOutput.push({
              id: Date.now() + 1,
              text: (
                <div className="space-y-0.5">
                  {entries.map((item) => (
                    <div key={item.path} className="flex gap-3 flex-wrap">
                      <span className="text-white/60">{item.permissions}</span>
                      <span className="w-16 text-white/70">{item.size}</span>
                      <span className="w-24 text-white/60">{item.date}</span>
                      <span
                        className={
                          item.type === "folder"
                            ? "text-[#729fcf] font-bold"
                            : "text-white"
                        }
                      >
                        {item.name}
                        {item.type === "folder" ? "/" : ""}
                      </span>
                    </div>
                  ))}
                </div>
              ),
            });
          } else {
            newOutput.push({
              id: Date.now() + 1,
              text: (
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-bold">
                  {entries.map((item) => (
                    <span
                      key={item.path}
                      className={
                        item.type === "folder" ? "text-[#729fcf]" : "text-white"
                      }
                    >
                      {item.name}
                      {item.type === "folder" ? "/" : ""}
                    </span>
                  ))}
                </div>
              ),
            });
          }
          break;
        }

        case "tree": {
          const target = args[0] ? resolvePath(cwd, args[0]) : cwd;
          if (!isDir(target)) {
            newOutput.push({
              id: Date.now() + 1,
              text: `tree: '${args[0]}': No such directory`,
            });
          } else {
            newOutput.push({
              id: Date.now() + 1,
              text: (
                <div>
                  <div className="text-[#729fcf] font-bold">
                    {formatTildePath(target)}
                  </div>
                  {renderTreeLines(target)}
                </div>
              ),
            });
          }
          break;
        }

        case "cat": {
          if (!args[0]) {
            newOutput.push({ id: Date.now() + 1, text: "usage: cat <file>" });
            break;
          }
          const target = resolvePath(cwd, args[0]);
          const node =
            getNode(target) ??
            listDir(cwd).find(
              (n) => n.name.toLowerCase() === args[0].toLowerCase()
            );
          if (!node) {
            newOutput.push({
              id: Date.now() + 1,
              text: `cat: ${args[0]}: No such file`,
            });
          } else if (node.type === "folder") {
            newOutput.push({
              id: Date.now() + 1,
              text: `cat: ${args[0]}: Is a directory`,
            });
          } else {
            recordRecent(node);
            newOutput.push({
              id: Date.now() + 1,
              text: node.content || "(empty file)",
            });
          }
          break;
        }

        case "open": {
          if (!args[0]) {
            openWindow("projects", { initialPath: cwd });
            newOutput.push({
              id: Date.now() + 1,
              text: `Opened ${tildeCwd} in Files.`,
            });
            break;
          }
          const target = resolvePath(cwd, args[0]);
          if (isDir(target)) {
            openWindow("projects", { initialPath: target });
            newOutput.push({
              id: Date.now() + 1,
              text: `Opened ${formatTildePath(target)} in Files.`,
            });
            break;
          }
          const node =
            getNode(target) ??
            listDir(cwd).find(
              (n) => n.name.toLowerCase() === args[0].toLowerCase()
            );
          if (!node) {
            newOutput.push({
              id: Date.now() + 1,
              text: `open: ${args[0]}: No such file or directory`,
            });
          } else {
            recordRecent(node);
            if (node.appId) {
              openWindow(node.appId, node.appParams);
            } else {
              openWindow("markdownviewer", {
                content: node.content || "",
                name: node.name,
              });
            }
            newOutput.push({
              id: Date.now() + 1,
              text: `Opened ${node.name}.`,
            });
          }
          break;
        }

        case "about":
          newOutput.push(
            {
              id: Date.now() + 1,
              text: "Hi, I'm Damindu De Silva! A Computer Science & Engineering undergraduate at the University of Moratuwa.",
            },
            {
              id: Date.now() + 2,
              text: "I focus on cybersecurity, DevOps, and backend development. I am based in Kuliyapitiya, Sri Lanka.",
            }
          );
          break;

        case "projects":
          newOutput.push(
            {
              id: Date.now() + 1,
              text: <span className="text-[#729fcf] font-bold">~/Projects</span>,
            },
            ...currentProjects.map((project, index) => ({
              id: Date.now() + 2 + index,
              text: `  ${index === currentProjects.length - 1 ? "└" : "├"}── ${project.title}`,
            }))
          );
          break;

        case "skills":
          newOutput.push(
            { id: Date.now() + 1, text: "Languages   : Python, Java, C, C++, JavaScript" },
            { id: Date.now() + 2, text: "Fields      : Cybersecurity, DevOps, Backend Development" },
            { id: Date.now() + 3, text: "Databases   : MongoDB, MySQL, PostgreSQL" }
          );
          break;

        case "contact":
          newOutput.push(
            { id: Date.now() + 1, text: `Email    : ${profile.email}` },
            { id: Date.now() + 2, text: "GitHub   : github.com/DaminduDeSilva" }
          );
          break;

        case "clear":
          setOutput([]);
          setInput("");
          return;

        case "exit":
        case "quit":
          setInput("");
          closeWindow("terminal");
          return;

        case "":
          break;

        default:
          newOutput.push({
            id: Date.now() + 1,
            text: `${command}: command not found (type 'help')`,
          });
      }

      setOutput(newOutput);
      setInput("");
    }
  };

  return (
    <Window id="terminal" defaultSize={{ width: 950, height: 650 }}>
      <div
        style={{ backgroundColor: heroTheme.heroBg }}
        className="w-full h-full min-h-0 text-[#eeeeee] font-mono text-sm flex flex-col overflow-hidden transition-colors duration-300"
      >
        <div
          ref={terminalScrollRef}
          className="flex-1 min-h-0 p-4 overflow-y-auto overflow-x-hidden cursor-text break-words"
          onClick={() => inputRef.current?.focus()}
        >
          {output.map((line) => (
            <div
              key={line.id}
              className="whitespace-pre-wrap break-words leading-relaxed tracking-wide mb-0.5"
            >
              {line.text}
            </div>
          ))}
          <div className="flex items-center mt-1 pb-6">
            <TerminalPrompt dir={tildeCwd} />
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleCommand}
              className="flex-1 min-w-0 bg-transparent outline-none border-none text-[#eeeeee] selection:bg-white/30 selection:text-white"
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </div>
      </div>
    </Window>
  );
}
