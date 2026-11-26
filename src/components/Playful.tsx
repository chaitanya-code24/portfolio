"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/projects";

/* Rotating circular sticker. */
export function RotatingBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`badge group h-32 w-32 md:h-40 md:w-40 ${className}`} aria-hidden>
      <svg viewBox="0 0 160 160" className="spin-slow h-full w-full">
        <defs>
          <path id="badge-circle" d="M80 80 m-60 0 a60 60 0 1 1 120 0 a60 60 0 1 1 -120 0" />
        </defs>
        <circle cx="80" cy="80" r="78" fill="var(--paper)" stroke="var(--ink)" strokeOpacity=".15" />
        <text fontFamily="var(--font-geist-mono)" fontSize="10.5" letterSpacing="2.1" fill="var(--ink)">
          <textPath href="#badge-circle">LLM · RAG · AGENTS · VISION · OPEN TO WORK ·</textPath>
        </text>
      </svg>
      <span className="serif absolute inset-0 grid place-items-center text-5xl text-accent transition-transform duration-700 group-hover:rotate-180">
        ✦
      </span>
    </div>
  );
}

/* Floating pill that opens a random project on GitHub. */
export function SurpriseMe() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [last, setLast] = useState(-1);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = () => {
    let i = Math.floor(Math.random() * projects.length);
    if (i === last) i = (i + 1) % projects.length;
    setLast(i);
    setLabel(projects[i].title);
    window.open(projects[i].github, "_blank", "noopener,noreferrer");
    setTimeout(() => setLabel(null), 1800);
  };

  return (
    <button
      onClick={go}
      className="group fixed bottom-6 left-1/2 z-50 flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-[0_14px_30px_-12px_rgba(20,20,19,0.7)] transition-all duration-500 hover:bg-accent"
      style={{
        transform: `translateX(-50%) translateY(${visible ? 0 : 120}px)`,
        opacity: visible ? 1 : 0,
      }}
    >
      <span className="inline-block text-accent transition-transform duration-500 group-hover:rotate-180 group-hover:text-paper">
        ✦
      </span>
      {label ? `Opening ${label}…` : "Surprise me"}
    </button>
  );
}

/* Soft progressive blur along the bottom edge of the viewport. */
export function EdgeBlur() {
  return <div aria-hidden className="edge-blur pointer-events-none fixed inset-x-0 bottom-0 z-40 h-20" />;
}
