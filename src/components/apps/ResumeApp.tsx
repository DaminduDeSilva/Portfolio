"use client";

import React from "react";
import Window from "../desktop/Window";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import { FiDownload, FiExternalLink, FiFileText } from "react-icons/fi";

export default function ResumeApp() {
  const { wallpaperKey } = useSystemContext();
  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;

  return (
    <Window id="resume" defaultSize={{ width: 850, height: 900 }}>
      <div className="font-ubuntu h-full w-full bg-[#f7f5f2] flex flex-col text-[var(--ink)]">
        {/* Wallpaper-synced PDF viewer header */}
        <header
          style={{ background: heroTheme.heroGradient }}
          className="h-12 border-b border-white/10 flex items-center justify-between gap-2 px-4 sticky top-0 text-white z-10 shrink-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FiFileText size={15} className="shrink-0 text-[var(--accent)]" />
            <span className="text-xs sm:text-sm font-semibold truncate">
              Damindu_De_Silva_CV.pdf
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Open PDF</span>
              <FiExternalLink size={12} />
            </a>
            <a
              href="/resume.pdf"
              download="Damindu_De_Silva_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-3.5 py-1 text-xs font-semibold transition-colors shadow"
            >
              <FiDownload size={12} />
              <span>Download</span>
            </a>
          </div>
        </header>

        {/* PDF / Mobile Image Frame */}
        <div
          className="flex-1 w-full relative overflow-y-auto bg-[#f7f5f2]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          {/* Mobile inline CV page render */}
          <div className="md:hidden p-3 pb-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/resume-page-1.png"
              alt="Damindu De Silva CV"
              className="w-full h-auto rounded-xl border border-[#e4ddd8] shadow-xl bg-white"
            />
          </div>

          {/* Desktop native PDF viewer */}
          <object
            data="/resume.pdf#view=FitH"
            type="application/pdf"
            className="hidden md:block absolute inset-0 w-full h-full"
          >
            <div className="flex flex-col items-center justify-center p-8 h-full text-center">
              <p className="mb-4 text-sm text-[#4b4248]">
                This browser cannot display the PDF inline.
              </p>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-6 py-2 text-sm font-semibold transition-colors shadow"
              >
                Open CV PDF
              </a>
            </div>
          </object>
        </div>
      </div>
    </Window>
  );
}
