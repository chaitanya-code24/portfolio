"use client";

import { useEffect, useRef, useState } from "react";
import ProjectRow from "./ProjectRow";
import ProjectArt from "./ProjectArt";
import Reveal from "./Reveal";
import { projects } from "@/data/projects";

/* Work list with a floating preview card that trails the cursor (desktop only). */
export default function ProjectList() {
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const tick = () => {
      const dx = target.x - pos.x;
      pos.x += dx * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      const rot = Math.max(-14, Math.min(14, dx * 0.12));
      if (card.current) {
        card.current.style.transform = `translate3d(${pos.x + 28}px, ${pos.y - 110}px, 0) rotate(${rot}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="border-b border-line" onMouseLeave={() => setActive(null)}>
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 70}>
            <div
              onMouseEnter={() => {
                setActive(i);
                setShown(i);
              }}
            >
              <ProjectRow project={project} index={i} />
            </div>
          </Reveal>
        ))}
      </div>

      <div
        ref={card}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden [@media(pointer:fine)]:block"
      >
        <div
          className="h-56 w-44 overflow-hidden rounded-xl border border-ink/10 shadow-[0_24px_50px_-20px_rgba(20,20,19,0.6)] transition-[opacity,scale] duration-300"
          style={{ opacity: active === null ? 0 : 1, scale: active === null ? "0.6" : "1" }}
        >
          <ProjectArt id={projects[shown].id} />
        </div>
      </div>
    </>
  );
}
