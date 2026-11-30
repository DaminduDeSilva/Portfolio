"use client";

import { useWindowContext } from "@/contexts/WindowContext";
import { BsFiletypePdf } from "react-icons/bs";
import { FiUser, FiFileText, FiMail, FiLayers } from "react-icons/fi";
import { FcApproval, FcFolder } from "react-icons/fc";

export default function DesktopIcons() {
  const { openWindow } = useWindowContext();

  const icons = [
    {
      id: "resume",
      label: "Resume.pdf",
      icon: <BsFiletypePdf size={34} className="text-red-400" />,
    },
    {
      id: "about_me",
      label: "About_me.html",
      icon: <FiUser size={34} className="text-[#E95420]" />,
    },
    {
      id: "skills",
      label: "technologies.html",
      icon: <FiFileText size={40} className="text-[#E95420]" />,
    },
    {
      id: "projects",
      label: "Projects.html",
      icon: <FiLayers size={34} className="text-[#E95420]" />,
    },
    {
      id: "achievements",
      label: "Achievements",
      icon: <FcApproval size={38} className="drop-shadow-sm" />,
    },
    {
      id: "contact",
      label: "Contact",
      icon: <FiMail size={34} className="text-[#E95420]" />,
    },
    {
      id: "files",
      label: "Files",
      icon: <FcFolder size={38} className="drop-shadow-sm" />,
    },
  ];

  const openIcon = (id: string) => {
    if (id === "about_me") openWindow("about");
    if (id === "resume") openWindow("resume");
    if (id === "projects") openWindow("showcase");
    if (id === "achievements") openWindow("projects", { initialPath: "/Desktop/Achievements" });
    if (id === "skills") openWindow("skills");
    if (id === "contact") openWindow("contact");
    if (id === "files") openWindow("projects", { initialPath: "/" });
  };

  return (
    <div id="desktop-icons" className="absolute inset-0 z-0 overflow-x-auto overflow-y-hidden p-2 sm:p-4 grid grid-flow-col grid-rows-[repeat(auto-fill,108px)] auto-cols-[112px] content-start justify-start gap-2 sm:gap-4">
      {icons.map((icon) => (
        <button
          key={icon.id}
          type="button"
          aria-label={`Open ${icon.label}`}
          className="relative flex-none flex flex-col items-center justify-center w-28 h-26 rounded-lg hover:bg-white/10 cursor-pointer transition-colors group select-none focus-visible:outline-2 focus-visible:outline-[#E95420]"
          onClick={() => openIcon(icon.id)}
        >
          <div className="text-white drop-shadow-md group-hover:scale-105 transition-transform">
            {icon.icon}
          </div>
          <span className="mt-1 text-xs text-white drop-shadow-md text-center max-w-[108px] leading-tight font-medium px-1 rounded bg-black/20 break-words">
            {icon.label}
          </span>
        </button>
      ))}
    </div>
  );
}
