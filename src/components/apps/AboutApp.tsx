"use client";

import React, { useState, useEffect } from "react";
import {
  FiPackage,
  FiCheckCircle,
} from "react-icons/fi";
import { useWindowContext } from "@/contexts/WindowContext";
import Window from "../desktop/Window";
import { achievements } from "@/data/achievements";
import { certifications, profile } from "@/data/profile";
import { currentProjects } from "@/data/currentProjects";

export default function AboutApp() {
  const { windows, closeWindow, openWindow } = useWindowContext();
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!windows.about.isOpen) return;
    const frame = requestAnimationFrame(() => { setStep(1); setProgress(0); });
    return () => cancelAnimationFrame(frame);
  }, [windows.about.isOpen]);

  // Keep the transition brief so visitors can continue to the portfolio.
  useEffect(() => {
    if (step !== 7) return;
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 20));
    }, 100);
    const complete = setTimeout(() => setStep(8), 650);
    return () => {
      clearInterval(interval);
      clearTimeout(complete);
    };
  }, [step]);

  const handleNext = () => {
    if (step === 6) setProgress(0);
    setStep((prev) => (prev >= 6 ? 7 : prev + 1));
  };
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));
  const handleCancel = () => closeWindow("about");

  const steps = [
    "Intro",
    "About",
    "Education",
    "Experience",
    "Projects",
    "Achievements",
    "Installing",
    "Complete",
  ];

  const renderSidebar = () => (
    <aside className="hidden md:flex w-1/3 min-h-0 bg-[#300a24] text-white p-5 flex-col border-r border-[#E95420]/30">
        <div className="flex items-center space-x-3 mb-4 shrink-0">
          <FiPackage size={48} className="text-[#E95420]" />
          <h1 className="text-2xl font-bold font-ubuntu">About_me.deb</h1>
        </div>

        <ul className="min-h-0 overflow-y-auto space-y-1 pr-2">
          {steps.map((label, i) => {
            const num = i + 1;
            const isActive = step === num;
            return (
              <li
                key={num}
              ><button type="button" aria-current={isActive ? "step" : undefined}
                className={`w-full flex items-center text-left cursor-pointer group transition-all p-2 -mx-2 rounded-lg focus-visible:outline-2 focus-visible:outline-[#E95420] ${isActive ? "bg-white/10" : "hover:bg-white/5"}`}
                onClick={() => {
                  if (num === 7) setProgress(0);
                  setStep(num);
                }}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#E95420] scale-110 shadow-lg shadow-[#E95420]/30"
                      : step > num
                        ? "bg-green-500"
                        : "bg-white/20 group-hover:bg-white/30"
                  }`}
                >
                  {step > num ? "✓" : num}
                </div>
                <span
                  className={`ml-3 text-sm transition-colors ${isActive ? "text-white font-bold" : "text-white/70 group-hover:text-white"}`}
                >
                  {label}
                </span>
              </button></li>
            );
          })}
        </ul>
    </aside>
  );

  const renderContent = () => {
    switch (step) {
      case 1: // INTRO
        return (
          <div className="space-y-6 text-[#2c001e]">
            <div className="flex items-center gap-4 border-b border-[#e8e2dd] pb-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#E95420] text-3xl font-bold text-white shadow-sm" aria-hidden="true">DS</div>
              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 01 / 08</p>
                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">Damindu De Silva</h2>
                <p className="mt-1 text-sm text-[#59524e]">{profile.role} · Cybersecurity</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold">Building secure, useful software.</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-[#514b47]">I gained DevOps experience with production systems at Sri Lanka Telecom. My current projects explore AI agent security and identity verification.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["Focus", profile.focus],
                ["Current work", "AI agent security"],
                ["Based in", profile.location],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-[#e8e2dd] bg-white px-4 py-3 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#a94a25]">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-[#2c001e]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 2: // ABOUT
        return (
          <div className="space-y-5 text-[#2c001e]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 02 / 08</p>
              <h2 className="mt-1 text-2xl font-bold">About me</h2>
              <p className="mt-2 text-[#59524e]">My background and the work I care about.</p>
            </div>
            <div className="rounded-xl border border-[#e8e2dd] bg-white p-5 shadow-sm">
              <h3 className="font-bold text-[#2c001e]">Current path</h3>
              <p className="mt-2 leading-relaxed text-[#514b47]">I am a final-year Computer Science &amp; Engineering student at the University of Moratuwa, specializing in cybersecurity.</p>
            </div>
            <div className="rounded-xl border border-[#e8e2dd] bg-white p-5 shadow-sm">
              <h3 className="font-bold text-[#2c001e]">What I enjoy building</h3>
              <p className="mt-2 leading-relaxed text-[#514b47]">I focus on cybersecurity, DevOps, and backend development. I enjoy Linux systems and building tools that solve security problems.</p>
            </div>
          </div>
        );

      case 3: // EDUCATION
        return (
          <div className="text-[#2c001e]">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 03 / 08</p>
            <h2 className="text-2xl font-bold mb-4 text-[#2c001e]">
              Education
            </h2>
            <div className="space-y-6">
              <div className="bg-white p-5 border border-[#e8e2dd] rounded-xl shadow-sm">
                <p className="font-bold text-lg">
                  BSc. Engineering (Hons) in Computer Science and Engineering
                </p>
                <p className="text-gray-600 font-medium">
                  University of Moratuwa (2023 - Present)
                </p>
                <p className="text-[#E95420] font-bold mt-2 inline-block bg-[#fff3ef] px-2 py-0.5 rounded border border-[#ffd8cc]">
                  CGPA: {profile.cgpa} · Cybersecurity specialization
                </p>
              </div>
              <div className="bg-white p-5 border border-[#e8e2dd] rounded-xl shadow-sm">
                <p className="font-bold text-lg">
                  G.C.E. Advanced Level Examination
                </p>
                <p className="text-gray-600 font-medium">
                  Maliyadeva College, Kurunegala (2021) [2022]
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  Physical Science Stream - 3 As (Distinction)
                </p>
                <p className="text-gray-500 text-sm mt-1 font-bold">
                  Z-score: 2.3958 | Island Rank: 262
                </p>
              </div>
            </div>
          </div>
        );

      case 4: // EXPERIENCE
        return (
          <div className="text-[#2c001e]">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 04 / 08</p>
            <h2 className="text-2xl font-bold mb-4 text-[#2c001e]">
              Experience
            </h2>
            <div className="space-y-6">
              <div className="bg-white p-5 border border-[#e8e2dd] rounded-xl shadow-sm">
                <p className="font-bold text-lg border-b pb-2 mb-2">
                  DevOps Engineer Intern (Dec 2025 – May 2026)
                </p>
                <p className="text-gray-600 font-bold mb-3">
                  Sri Lanka Telecom PLC
                </p>
                <ul className="list-disc ml-5 space-y-2 text-gray-700">
                  <li>
                    Deployed web applications on Linux and Windows servers and automated releases with GitHub Actions.
                  </li>
                  <li>
                    Expanded the MySLT dashboard with SNMP server metrics and Fluent Bit logs; corrected inaccurate CPU readings and missing logs.
                  </li>
                  <li>Reworked MongoDB aggregation to count unique customers correctly, reducing average dashboard response time from about 7 seconds to 1 second.</li>
                  <li>Set up Nagios alerts with n8n workflows and hardened applications with security headers, restricted CORS, and rate limits.</li>
                </ul>
              </div>
            </div>

            <h2 className="text-xl font-bold mt-6 mb-4 text-[#2c001e]">
              Volunteering
            </h2>
            <div className="space-y-4">
              <div className="bg-white p-4 border border-[#e8e2dd] rounded-xl shadow-sm">
                <p className="font-bold text-md text-gray-900">
                  Cyber Rush Dev Team (2025)
                </p>
                <p className="text-gray-600 text-sm">
                  Designed interactive cryptography CTF challenges.
                </p>
              </div>
              <div className="bg-white p-4 border border-[#e8e2dd] rounded-xl shadow-sm">
                <p className="font-bold text-md text-gray-900">
                  CSE 40 Logistics Committee (2025)
                </p>
                <p className="text-gray-600 text-sm">
                  Organized the 40th anniversary of UoM CSE Dept.
                </p>
              </div>
              <div className="bg-white p-4 border border-[#e8e2dd] rounded-xl shadow-sm">
                <p className="font-bold text-md text-gray-900">
                  IESL Robogames (2024/2025)
                </p>
                <p className="text-gray-600 text-sm">
                  Member of logistics team for Sri Lanka&apos;s largest robotics
                  competition.
                </p>
              </div>
            </div>
          </div>
        );

      case 5: // PROJECTS
        return (
          <div className="text-[#2c001e]">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 05 / 08</p>
            <h2 className="text-2xl font-bold mb-4">Projects Portfolio</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {currentProjects.map((project) => (
                <article key={project.title} className="rounded-xl border border-[#e8e2dd] bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold text-[#a94a25]">{project.category} · {project.dates}</p>
                  <h3 className="mt-1 font-bold">{project.title}</h3>
                  <p className="mt-1 text-xs text-[#61525d]">{project.stack}</p>
                  <p className="mt-2 text-sm text-[#514b47]">{project.description}</p>
                  {"url" in project && <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-[#b3441d] hover:underline">View source ↗</a>}
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm text-[#61525d]">Explore earlier projects in the Files app.</p>
          </div>
        );

      case 6: // ACHIEVEMENTS
        return (
          <div className="text-[#2c001e]">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 06 / 08</p>
            <h2 className="text-2xl font-bold mb-4 text-[#2c001e]">
              Awards & Achievements
            </h2>
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <button key={achievement.certificate} type="button" onClick={() => openWindow("imageviewer", { link: achievement.certificate, name: achievement.title })} className="group flex w-full items-start gap-3 rounded-xl border border-[#e8e2dd] bg-white p-4 text-left shadow-sm transition-colors hover:border-[#E95420] focus-visible:outline-2 focus-visible:outline-[#E95420]">
                  <FiCheckCircle className="mt-1 shrink-0 text-[#E95420]" />
                  <span className="min-w-0 flex-1">
                    <strong className="block text-[#2c001e] group-hover:text-[#b3441d]">{achievement.title}</strong>
                    <span className="block text-sm text-[#61525d]">{achievement.organizer} · {achievement.year}</span>
                    <span className="mt-1 block text-xs font-semibold text-[#b3441d]">View certificate</span>
                  </span>
                </button>
              ))}

              <div className="mt-4 rounded-xl border border-[#e8e2dd] bg-white p-5 shadow-sm">
                <h3 className="font-bold text-lg mb-2 text-gray-800">
                  Certifications
                </h3>
                <ul className="space-y-2">
                  {certifications.map((certificate) => (
                    <li key={certificate.url}>
                      <a href={certificate.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#b3441d] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-[#E95420]">
                        {certificate.title} — {certificate.issuer} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      case 7: // INSTALLING
        return (
          <div className="text-[#2c001e]">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 07 / 08</p>
            <h2 className="text-2xl font-bold mb-4 text-[#2c001e]">
              Installing dependencies...
            </h2>

            <div className="bg-[#300a24] text-green-400 font-mono p-4 mb-4 rounded border border-gray-600 shadow-inner h-32 overflow-hidden flex flex-col justify-end">
              <div>&gt; sudo apt-get install damindu-core-deps</div>
              <div>&gt; Unpacking skills...</div>
              <div>&gt; Setting up workspace...</div>
              <div className="animate-pulse">&gt; _</div>
            </div>

            <div className="w-full bg-gray-200 h-4 rounded overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-[#E95420] to-[#c64010] h-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        );

      case 8: // COMPLETE
        return (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-800">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#a94a25]">Step 08 / 08</p>
            <div className="bg-green-100 p-6 rounded-full mb-6">
              <FiCheckCircle size={64} className="text-green-500" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Installation Complete</h2>
            <p className="text-gray-600">
              The environment is now ready. Click <b>Finish</b> to explore the
              portfolio!
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Window id="about" defaultSize={{ width: 900, height: 600 }}>
      <div className="font-ubuntu flex w-full h-full bg-[#f7f5f2]">
        {renderSidebar()}

        <div className="flex-1 min-w-0 flex flex-col px-4 py-4 sm:px-8 sm:py-7 overflow-hidden">
          <label className="md:hidden flex items-center gap-2 mb-3 text-sm font-semibold text-[#300a24]">Section
            <select aria-label="About section" value={step} onChange={(event) => setStep(Number(event.target.value))} className="min-w-0 flex-1 rounded-md border border-[#cfc5bf] bg-white px-2 py-2 text-[#300a24]">
              {steps.map((label, index) => <option value={index + 1} key={label}>{index + 1}. {label}</option>)}
            </select>
          </label>
          <div className="flex-1 min-h-0 overflow-y-auto pr-2 pb-2">
            {renderContent()}
          </div>

          <div className="mt-4 flex justify-end gap-3 shrink-0 border-t border-[#e8e2dd] pt-4">
            {step > 1 && step < 7 && (
              <button onClick={handleBack} className="rounded-md border border-[#cfc5bf] bg-white px-4 py-2 text-[#514b47] hover:bg-[#eee9e5]">
                Back
              </button>
            )}

            {step < 7 && (
              <button
                onClick={handleNext}
                className="rounded-md bg-[#E95420] px-5 py-2 font-medium text-white hover:bg-[#cb4213]"
              >
                Next
              </button>
            )}

            {step === 7 && (
              <button
                disabled
                className="rounded-md bg-[#b5aaa4] px-4 py-2 text-white cursor-not-allowed"
              >
                Installing...
              </button>
            )}

            {step === 8 && (
              <button
                onClick={handleCancel}
                className="rounded-md bg-[#E95420] px-5 py-2 font-medium text-white hover:bg-[#cb4213]"
              >
                Finish
              </button>
            )}
          </div>
        </div>
      </div>
    </Window>
  );
}
