"use client";

import React, { useState, useRef, useEffect } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import { profile } from "@/data/profile";
import { currentProjects } from "@/data/currentProjects";

interface OutputLine {
  id: number;
  text: React.ReactNode;
}

const Prompt = () => (
  <span className="select-none font-bold">
    <span className="text-[#8ae234]">damindu@portfolio</span><span className="text-white">:</span><span className="text-[#729fcf]">~</span><span className="text-white">$ </span>
  </span>
);

export default function TerminalApp() {
  const { closeWindow } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<OutputLine[]>([
    { id: 1, text: "Ubuntu 24.04 LTS (GNU/Linux 6.8.0-31-generic x86_64)" },
    { id: 2, text: " * Documentation:  https://help.ubuntu.com" },
    { id: 3, text: " * Management:     https://landscape.canonical.com" },
    { id: 4, text: " * Support:        https://ubuntu.com/pro" },
    { id: 5, text: "" },
    { id: 6, text: "Type 'help' to see available commands." },
  ]);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll only the terminal container (never the outer mobile viewport)
  useEffect(() => {
    const el = terminalScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [output]);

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
              <Prompt />
              {input}^C
            </span>
          ),
        },
      ]);
      setInput("");
      return;
    }

    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setOutput([]);
      return;
    }

    if (e.key === "Enter") {
      const command = input.trim().toLowerCase();

      // Echo command
      const newOutput: OutputLine[] = [
        ...output,
        {
          id: Date.now(),
          text: (
            <span>
              <Prompt />
              {input}
            </span>
          ),
        },
      ];

      // Parse command
      switch (command) {
        case "help":
          newOutput.push(
            { id: Date.now() + 1, text: "Available commands:" },
            { id: Date.now() + 2, text: "  about      Display short bio" },
            { id: Date.now() + 3, text: "  projects   List portfolio projects" },
            { id: Date.now() + 4, text: "  skills     List technical skills" },
            { id: Date.now() + 5, text: "  contact    Show contact information" },
            { id: Date.now() + 6, text: "  ls         List directory contents" },
            { id: Date.now() + 7, text: "  clear      Clear terminal output" },
            { id: Date.now() + 8, text: "  exit       Close terminal" },
          );
          break;
        case "exit":
        case "quit":
          setInput("");
          closeWindow("terminal");
          return;
        case "about":
          newOutput.push(
            {
              id: Date.now() + 1,
              text: "Hi, I'm Damindu De Silva! A Computer Science & Engineering undergraduate at the University of Moratuwa.",
            },
            {
              id: Date.now() + 2,
              text: "I focus on cybersecurity, DevOps, and backend development. I am based in Kuliyapitiya, Sri Lanka.",
            },
          );
          break;
        case "projects":
          newOutput.push(
            { id: Date.now() + 1, text: <span className="text-[#729fcf] font-bold">projects/</span> },
            ...currentProjects.map((project, index) => ({ id: Date.now() + 2 + index, text: `  ${index === currentProjects.length - 1 ? "└" : "├"}── ${project.title}` })),
          );
          break;
        case "skills":
          newOutput.push(
            { id: Date.now() + 1, text: "Languages   : Python, Java, C, C++, JavaScript" },
            { id: Date.now() + 2, text: "Fields      : Cybersecurity, DevOps, Backend Development" },
            { id: Date.now() + 3, text: "Databases   : MongoDB, MySQL, PostgreSQL" },
          );
          break;
        case "contact":
          newOutput.push(
            { id: Date.now() + 1, text: `Email    : ${profile.email}` },
            { id: Date.now() + 2, text: "GitHub   : github.com/DaminduDeSilva" },
          );
          break;
        case "ls":
          newOutput.push({
            id: Date.now() + 1,
            text: (
              <div className="flex gap-4 font-bold">
                <span className="text-[#729fcf]">Desktop/</span>
                <span className="text-[#729fcf]">Projects/</span>
                <span className="text-[#729fcf]">Documents/</span>
                <span className="text-white">Damindu_De_Silva_CV.pdf</span>
                <span className="text-white">README.md</span>
              </div>
            ),
          });
          break;
        case "clear":
          setOutput([]);
          setInput("");
          return;
        case "":
          break;
        default:
          if (command.startsWith("cat ")) {
            const file = command.split(" ")[1];
            if (file === "readme.md") {
              newOutput.push({
                id: Date.now() + 1,
                text: "Damindu De Silva — cybersecurity, DevOps, and backend development. Based in Kuliyapitiya, Sri Lanka.",
              });
            } else {
              newOutput.push({
                id: Date.now() + 1,
                text: `cat: ${file}: No such file or directory`,
              });
            }
          } else if (command.startsWith("cd ")) {
            const dir = command.split(" ")[1];
            if (dir === "projects") {
              newOutput.push({
                id: Date.now() + 1,
                text: "Projects: use the 'projects' command to list work, or open Files from the taskbar to browse it.",
              });
            } else {
              newOutput.push({
                id: Date.now() + 1,
                text: `bash: cd: ${dir}: No such file or directory`,
              });
            }
          } else {
            newOutput.push({
              id: Date.now() + 1,
              text: `${command}: command not found`,
            });
          }
      }

      setOutput(newOutput);
      setInput("");
    }
  };

  return (
    <Window id="terminal" defaultSize={{ width: 950, height: 650 }}>
      {/* Ubuntu Terminal Theme Options:
          Background: `#300a24`
          Text: `#eeeeee`
      */}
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
            <Prompt />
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
