"use client";

import React, { useState, useEffect } from "react";
import Window from "../desktop/Window";
import { useWindowContext } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_HERO } from "@/contexts/SystemContext";
import {
  FiDownload,
  FiImage,
  FiRotateCw,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";

export default function ImageViewerApp() {
  const { windows } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const heroTheme = WALLPAPER_HERO[wallpaperKey] ?? WALLPAPER_HERO.ubuntuDefault;
  const params = windows.imageviewer?.params;
  const link = params?.link;
  const name = params?.name || "Image Viewer";

  const defaultRotation =
    link === "/certificates/proxy-maze-2026-finals.jpg" ||
    link === "/certificates/bashaway-2026-winning-team.jpeg"
      ? 270
      : 0;
  const [rotation, setRotation] = useState(defaultRotation);
  const [scale, setScale] = useState(1);

  // Reset state when new image opens
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setRotation(defaultRotation);
      setScale(1);
    });
    return () => cancelAnimationFrame(frame);
  }, [link, defaultRotation]);

  if (!windows.imageviewer?.isOpen) return null;

  return (
    <Window id="imageviewer" defaultSize={{ width: 860, height: 640 }}>
      <div className="font-ubuntu h-full w-full bg-[#f7f5f2] flex flex-col text-[var(--ink)]">
        {/* Wallpaper-Synced Toolbar */}
        <header
          style={{ background: heroTheme.heroGradient }}
          className="min-h-12 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2 text-white z-10 shrink-0"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <FiImage size={16} className="shrink-0 text-[var(--accent)]" />
            <span className="text-sm font-semibold truncate">{name}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setScale((prev) => Math.max(0.25, prev - 0.25))}
              className="p-1.5 hover:bg-white/10 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              title="Zoom Out"
              aria-label="Zoom Out"
            >
              <FiZoomOut size={15} />
            </button>
            <span className="font-mono text-xs w-11 text-center text-white/80">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((prev) => Math.min(3, prev + 0.25))}
              className="p-1.5 hover:bg-white/10 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              title="Zoom In"
              aria-label="Zoom In"
            >
              <FiZoomIn size={15} />
            </button>
            <div className="w-px h-5 bg-white/15 mx-1" />
            <button
              type="button"
              onClick={() => setRotation((prev) => (prev + 90) % 360)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              title="Rotate Image"
            >
              <FiRotateCw size={13} />
              <span>Rotate</span>
            </button>
            {link && (
              <a
                href={link}
                download={name}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-3.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <FiDownload size={13} />
                <span>Download</span>
              </a>
            )}
          </div>
        </header>

        {/* Warm Paper Image Stage */}
        <div
          className="flex-1 w-full overflow-auto flex items-center justify-center relative p-6 sm:p-10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(44, 0, 30, 0.045) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          {link ? (
            <div
              style={{
                transform: `rotate(${rotation}deg) scale(${scale})`,
                transition: "transform 0.2s ease-in-out",
                display: "inline-block",
                transformOrigin: "center center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={link}
                alt={name}
                className="max-h-full max-w-full rounded-lg object-contain pointer-events-none shadow-2xl shadow-[#300a24]/20"
                style={{ maxHeight: "75vh" }}
              />
            </div>
          ) : (
            <div className="text-sm text-[#61525d]">No image specified.</div>
          )}
        </div>
      </div>
    </Window>
  );
}
