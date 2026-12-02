"use client";

import React from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import { FiFileText } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownViewerApp() {
  const { windows } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;
  const params = windows.markdownviewer?.params;
  const content = params?.content;
  const name = params?.name || "Document Preview";

  if (!windows.markdownviewer?.isOpen) return null;

  return (
    <Window id="markdownviewer" defaultSize={{ width: 840, height: 620 }}>
      <div className="font-ubuntu h-full w-full bg-[#f7f5f2] flex flex-col text-[var(--ink)]">
        {/* Wallpaper-Synced Toolbar */}
        <header
          style={{ background: heroTheme.heroGradient }}
          className="h-12 border-b border-white/10 flex items-center justify-between px-5 text-white z-10 shrink-0"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <FiFileText size={16} className="shrink-0 text-[var(--accent)]" />
            <span className="text-sm font-semibold truncate">{name}</span>
          </div>
          <span className="hidden sm:inline text-[11px] font-medium text-white/60">
            Document
          </span>
        </header>

        {/* Warm Paper Editorial Document */}
        <div
          className="flex-1 w-full overflow-auto px-6 py-8 sm:px-12 sm:py-10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          <article
            className="mx-auto max-w-3xl text-[#4b4248] leading-relaxed
            [&>h1]:text-3xl [&>h1]:font-bold [&>h1]:tracking-tight [&>h1]:mb-5 [&>h1]:pb-3 [&>h1]:border-b [&>h1]:border-[#e4ddd8] [&>h1]:text-[var(--ink)]
            [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:tracking-tight [&>h2]:mt-8 [&>h2]:mb-3 [&>h2]:text-[var(--ink)]
            [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mt-6 [&>h3]:mb-3 [&>h3]:pb-2 [&>h3]:border-b [&>h3]:border-[#e4ddd8] [&>h3]:text-[var(--ink)]
            [&>p]:mb-4 [&>p]:leading-relaxed
            [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-5 [&>ul>li]:mb-2 [&>ul>li]:marker:text-[var(--accent)]
            [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-5 [&>ol>li]:mb-2 [&>ol>li]:marker:text-[var(--accent)]
            [&_a]:font-semibold [&_a]:text-[var(--accent-text)] [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-[var(--accent)]
            [&_pre]:bg-[#300a24] [&_pre]:text-white/90 [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:mb-6 [&_pre]:text-sm
            [&_code]:bg-[#ebe4df] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[var(--accent-text)] [&_code]:text-sm
            [&>blockquote]:border-l-2 [&>blockquote]:border-[var(--accent)] [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-[#61525d] [&>blockquote]:my-5
          "
          >
            {content ? (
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
                {content}
              </ReactMarkdown>
            ) : (
              <div className="text-[#61525d] text-center mt-12 text-sm">
                No content provided.
              </div>
            )}
          </article>
        </div>
      </div>
    </Window>
  );
}
