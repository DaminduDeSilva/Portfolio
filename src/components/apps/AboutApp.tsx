"use client";

import React from "react";
import { useWindowContext } from "@/contexts/WindowContext";
import Window from "../desktop/Window";
import V2ApertureMarquee from "./about/V2ApertureMarquee";

export default function AboutApp() {
  const { windows } = useWindowContext();

  return (
    <Window id="about" defaultSize={{ width: 980, height: 660 }}>
      {windows.about.isOpen ? <V2ApertureMarquee /> : null}
    </Window>
  );
}
