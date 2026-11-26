import ProjectArt, { artTheme } from "./ProjectArt";
import { projects } from "@/data/projects";

export default function CardFan() {
  const mid = (projects.length - 1) / 2;
  return (
    <div className="fan relative mx-auto h-44 w-full max-w-2xl md:h-60" aria-label="Project cards">
      {projects.map((p, i) => {
        const o = i - mid;
        return (
          <a
            key={p.id}
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            title={`${p.title} on GitHub`}
            className="fan-card absolute left-1/2 top-2 h-36 w-28 overflow-hidden rounded-xl border border-ink/10 shadow-[0_18px_40px_-18px_rgba(20,20,19,0.55)] md:h-48 md:w-36"
            style={
              {
                "--o": o,
                "--ao": Math.abs(o),
                animationDelay: `${300 + i * 90}ms`,
                zIndex: 10 - Math.round(Math.abs(o) * 2),
              } as React.CSSProperties
            }
          >
            <ProjectArt id={p.id} />
            <span
              className="absolute inset-x-0 bottom-0 truncate px-2.5 py-2 font-mono text-[0.6rem] uppercase tracking-wider"
              style={{ color: artTheme[p.id]?.fg, background: `linear-gradient(transparent, ${artTheme[p.id]?.bg})` }}
            >
              {p.title}
            </span>
          </a>
        );
      })}
    </div>
  );
}
