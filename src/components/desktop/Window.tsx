"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useWindowContext, AppId } from "@/contexts/WindowContext";
import { useSystemContext, WALLPAPER_CHROME } from "@/contexts/SystemContext";
import { FiX, FiMinus, FiSquare, FiArrowLeft } from "react-icons/fi";
import { clsx } from "clsx";

interface WindowProps {
  id: AppId;
  children: React.ReactNode;
  defaultPosition?: { x: number; y: number };
  defaultSize?: { width: number; height: number };
  defaultMaximized?: boolean;
}

export default function Window({
  id,
  children,
  defaultPosition,
  defaultSize = { width: 700, height: 500 },
  defaultMaximized = false,
}: WindowProps) {
  const {
    windows,
    closeWindow,
    minimizeWindow,
    focusWindow,
    focusedWindow,
  } = useWindowContext();
  const { wallpaperKey } = useSystemContext();
  const chrome = WALLPAPER_CHROME[wallpaperKey] ?? WALLPAPER_CHROME.ubuntuDefault;
  const windowData = windows[id];
  const windowRef = useRef<HTMLDivElement>(null);

  const [isMaximized, setIsMaximized] = useState(defaultMaximized);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [snapZone, setSnapZone] = useState<"top" | "left" | "right" | null>(null);
  const sizeRef = useRef<{ width: string; height: string } | null>(null);

  // Close focused window on Escape (unless typing in an input/textarea/select)
  useEffect(() => {
    if (!windowData.isOpen || windowData.isMinimized || focusedWindow !== id) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const tag = (document.activeElement?.tagName ?? "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      closeWindow(id);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [windowData.isOpen, windowData.isMinimized, focusedWindow, id, closeWindow]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const getInitialPos = () => {
        if (defaultPosition) return defaultPosition;
        const desktop = document.getElementById("main-desktop-area");
        const x = Math.max(0, ((desktop?.clientWidth ?? window.innerWidth) - defaultSize.width) / 2);
        const y = Math.max(0, ((desktop?.clientHeight ?? window.innerHeight) - defaultSize.height) / 2);
        return { x, y };
      };

      if (!mounted) {
        const frame = requestAnimationFrame(() => {
          setPosition(getInitialPos());
          if (window.innerWidth <= 768) setIsMaximized(true);
          setMounted(true);
        });
        return () => cancelAnimationFrame(frame);
      }

      const handleResize = () => {
        requestAnimationFrame(() => {
          const newWidth = window.innerWidth;

          // Auto-maximize on small screens
          if (newWidth <= 768 && !isMaximized) {
            setIsMaximized(true);
          }

          // Clamp position to new viewport
          if (isMaximized) return;
          setPosition((prev) => {
            if (!windowRef.current) return prev;
            const desktop = windowRef.current.parentElement;
            if (!desktop) return prev;
            const currentWidth = windowRef.current.offsetWidth || defaultSize.width;
            const currentHeight = windowRef.current.offsetHeight || defaultSize.height;

            return {
              x: Math.min(prev.x, Math.max(0, desktop.clientWidth - currentWidth)),
              y: Math.min(prev.y, Math.max(0, desktop.clientHeight - currentHeight)),
            };
          });
        });
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [defaultPosition, defaultSize, mounted, isMaximized]);

  useEffect(() => {
    if (!windowRef.current) return;
    if (isMaximized) {
      windowRef.current.style.width = "100%";
      windowRef.current.style.height = "100%";
    } else {
      if (sizeRef.current) {
        windowRef.current.style.width = sizeRef.current.width;
        windowRef.current.style.height = sizeRef.current.height;
      } else {
        // Use min to prevent exceeding viewport
        windowRef.current.style.width = `min(${defaultSize.width}px, 100%)`;
        windowRef.current.style.height = `min(${defaultSize.height}px, 100%)`;
      }
    }
  }, [isMaximized, windowData.isOpen, mounted, defaultSize]);

  const toggleMaximize = () => {
    if (!isMaximized && windowRef.current) {
      sizeRef.current = {
        width: windowRef.current.style.width || `${defaultSize.width}px`,
        height: windowRef.current.style.height || `${defaultSize.height}px`,
      };
    }
    setIsMaximized(!isMaximized);
  };

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized || !windowRef.current || e.button !== 0) return;
    const desktop = windowRef.current.parentElement;
    if (!desktop) return;

    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const startLeft = windowRef.current.offsetLeft;
    const startTop = windowRef.current.offsetTop;
    const width = windowRef.current.offsetWidth;
    const height = windowRef.current.offsetHeight;

    const desktopRect = desktop.getBoundingClientRect();
    let activeSnap: "top" | "left" | "right" | null = null;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const relX = moveEvent.clientX - desktopRect.left;
      const relY = moveEvent.clientY - desktopRect.top;

      let nextSnap: "top" | "left" | "right" | null = null;
      if (relY <= 14) nextSnap = "top";
      else if (relX <= 14) nextSnap = "left";
      else if (relX >= desktopRect.width - 14) nextSnap = "right";

      if (nextSnap !== activeSnap) {
        activeSnap = nextSnap;
        setSnapZone(nextSnap);
      }

      setPosition({
        x: Math.max(0, Math.min(startLeft + moveEvent.clientX - startX, desktop.clientWidth - width)),
        y: Math.max(0, Math.min(startTop + moveEvent.clientY - startY, desktop.clientHeight - height)),
      });
    };
    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      if (activeSnap === "top") {
        if (!isMaximized && windowRef.current) {
          sizeRef.current = {
            width: windowRef.current.style.width || `${defaultSize.width}px`,
            height: windowRef.current.style.height || `${defaultSize.height}px`,
          };
        }
        setIsMaximized(true);
      } else if (activeSnap === "left" || activeSnap === "right") {
        const halfW = Math.floor(desktop.clientWidth / 2);
        const fullH = desktop.clientHeight;
        if (windowRef.current) {
          windowRef.current.style.width = `${halfW}px`;
          windowRef.current.style.height = `${fullH}px`;
          sizeRef.current = { width: `${halfW}px`, height: `${fullH}px` };
        }
        setPosition({ x: activeSnap === "left" ? 0 : halfW, y: 0 });
      }
      setSnapZone(null);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const startResize = (e: React.PointerEvent) => {
    if (isMaximized || !windowRef.current) return;
    e.preventDefault();
    e.stopPropagation();

    // Bring window to front
    focusWindow(id);

    const startWidth = windowRef.current.offsetWidth;
    const startHeight = windowRef.current.offsetHeight;
    const startX = e.clientX;
    const startY = e.clientY;

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (!windowRef.current) return;
      const newWidth = Math.max(300, startWidth + (moveEvent.clientX - startX));
      const newHeight = Math.max(
        200,
        startHeight + (moveEvent.clientY - startY),
      );
      windowRef.current.style.width = `${newWidth}px`;
      windowRef.current.style.height = `${newHeight}px`;
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      if (windowRef.current) {
        sizeRef.current = {
          width: windowRef.current.style.width,
          height: windowRef.current.style.height,
        };
      }
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  if (!windowData.isOpen || !mounted) return null;

  return (
    <>
      {snapZone && (
        <div
          aria-hidden="true"
          style={{ zIndex: windowData.zIndex - 1 }}
          className={clsx(
            "pointer-events-none fixed rounded-xl border-2 border-[#E95420]/70 bg-[#E95420]/15 backdrop-blur-xs transition-all duration-150",
            snapZone === "top" && "inset-2",
            snapZone === "left" && "top-2 bottom-2 left-2 right-1/2",
            snapZone === "right" && "top-2 bottom-2 left-1/2 right-2"
          )}
        />
      )}
      <motion.div
        role="dialog"
        aria-label={windowData.title}
        aria-hidden={windowData.isMinimized}
        inert={windowData.isMinimized}
        ref={windowRef}
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{
          opacity: windowData.isMinimized ? 0 : 1,
          scale: windowData.isMinimized ? 0.92 : 1,
          y: windowData.isMinimized ? 24 : 0,
          pointerEvents: windowData.isMinimized ? "none" : "auto",
        }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      onPointerDown={() => focusWindow(id)}
      style={{
        position: "absolute",
        left: isMaximized ? 0 : position.x,
        top: isMaximized ? 0 : position.y,
        maxWidth: "100%",
        maxHeight: "100%",
        zIndex: windowData.zIndex,
        backgroundColor: chrome.barBg,
        borderColor: chrome.edgeBorder,
      }}
      className={clsx(
        "flex flex-col overflow-hidden backdrop-blur-xl min-w-[300px] min-h-[200px]",
        "max-sm:!fixed max-sm:!inset-0 max-sm:!left-0 max-sm:!top-0 max-sm:!w-full max-sm:!h-[100dvh] max-sm:!rounded-none",
        "border ring-1 ring-white/15 shadow-[0_28px_80px_-12px_rgba(0,0,0,0.85)] transition-colors duration-300",
        isMaximized ? "rounded-none" : "rounded-xl",
      )}
    >
      {/* Android Mobile Top Bar (< sm) */}
      <div
        style={{
          backgroundColor: chrome.titleBarBg,
          borderColor: chrome.edgeBorder,
        }}
        className="sm:hidden sticky top-0 z-30 h-12 w-full flex items-center gap-2 px-3 select-none text-white shrink-0 border-b transition-colors duration-300"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            closeWindow(id);
          }}
          aria-label="Back to home"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 active:scale-90 transition-all"
        >
          <FiArrowLeft size={19} className="text-white" />
        </button>
        <span className="text-sm font-semibold tracking-wide text-white truncate">
          {windowData.title}
        </span>
      </div>

      {/* Desktop Title Bar - Drag Handle (>= sm) */}
      <div
        style={{
          backgroundColor: chrome.titleBarBg,
          borderColor: chrome.edgeBorder,
        }}
        className="hidden sm:flex relative h-10 w-full items-center justify-end px-3 cursor-grab active:cursor-grabbing select-none text-white shrink-0 border-b transition-colors duration-300"
        onPointerDown={(e) => {
          focusWindow(id);
          startDrag(e);
        }}
        onDoubleClick={() => toggleMaximize()}
      >
        <span className="text-xs sm:text-sm font-medium tracking-wide text-gray-100 absolute left-2 sm:left-1/2 sm:-translate-x-1/2 max-w-[calc(100%-120px)] truncate">
          {windowData.title}
        </span>

        <div className="flex items-center gap-3 z-10">
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              minimizeWindow(id);
            }}
            className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition-all"
            title="Minimize"
          >
            <FiMinus size={12} className="text-white" />
          </button>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              toggleMaximize();
            }}
            className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition-all"
            title={isMaximized ? "Restore" : "Maximize"}
          >
            {isMaximized ? (
              <svg
                width="10"
                height="10"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-white"
              >
                <path d="M4 4h8v8H4z"></path>
              </svg>
            ) : (
              <FiSquare size={10} className="text-white" />
            )}
          </button>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              closeWindow(id);
            }}
            className="w-7 h-7 rounded-full bg-[#E95420] hover:bg-red-500 shadow-md flex items-center justify-center transition-all"
            title="Close"
          >
            <FiX size={12} className="text-white" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div
        className="flex-1 min-h-0 overflow-auto relative bg-[#2c001e]/70"
        onPointerDown={() => {
          focusWindow(id);
        }}
      >
        {children}
      </div>

      {/* Custom Resize Handle */}
      {!isMaximized && (
        <div
          onPointerDown={startResize}
          className="absolute bottom-0 right-0 w-6 h-6 cursor-se-resize flex items-end justify-end p-1 z-50"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="21" y1="12" x2="12" y2="21"></line>
            <line x1="21" y1="5" x2="5" y2="21"></line>
            <line x1="21" y1="19" x2="19" y2="21"></line>
          </svg>
        </div>
      )}
      </motion.div>
    </>
  );
}
