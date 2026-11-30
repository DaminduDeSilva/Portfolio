"use client";

import React from "react";
import Window from "../desktop/Window";
import { useSystemContext, Wallpapers } from "@/contexts/SystemContext";

export default function SettingsApp() {
  const { wallpaperKey, setWallpaper } = useSystemContext();
  const wallpaperLabels: Record<keyof typeof Wallpapers, string> = {
    ubuntuDefault: "Ubuntu Aurora",
    ubuntuPurple: "Ubuntu Purple",
    darkminimal: "Dark Minimal",
  };

  return (
    <Window id="settings" defaultSize={{ width: 900, height: 650 }}>
      <div className="bg-[#f2f2f2] h-full w-full flex text-[#333]">
        {/* Settings Sidebar */}
        <div className="w-32 sm:w-48 bg-[#e8e8e8] border-r border-[#d4d4d4] py-4 h-full">
          <ul className="space-y-1">
            <li className="px-4 py-2 bg-[#d4d4d4] font-medium text-sm rounded mx-2">Background</li>
          </ul>
        </div>

        {/* Settings Content */}
        <div className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <h2 className="text-2xl font-light mb-6">Background</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(Object.keys(Wallpapers) as Array<keyof typeof Wallpapers>).map((key) => (
              <button type="button"
                key={key} 
                aria-label={wallpaperLabels[key]}
                onClick={() => setWallpaper(key)}
                aria-pressed={wallpaperKey === key}
                className={`relative w-full h-32 rounded-lg cursor-pointer overflow-hidden border-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E95420] ${
                  wallpaperKey === key ? "border-[#E95420] shadow-lg" : "border-transparent hover:border-gray-400"
                }`}
              >
                {/* Use a simple div with background image to preview */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${Wallpapers[key]})` }}
                />
                <div className="absolute bottom-0 w-full bg-black/50 text-white text-xs text-center py-1 font-medium capitalize">
                  {wallpaperLabels[key]}
                </div>
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-8">
            Select a wallpaper to instantly change the desktop background.
          </p>
        </div>
      </div>
    </Window>
  );
}
