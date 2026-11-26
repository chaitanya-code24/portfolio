import type { Project } from "@/data/projects";

export default function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} on GitHub`}
      className="row group relative block border-t border-line"
    >
      <span className="row-fill absolute inset-0 -z-10 bg-paper-2" aria-hidden />
      <div className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 md:grid-cols-[4rem_1.3fr_1fr_auto] md:gap-8 md:py-9">
        <span className="label self-start pt-3 md:pt-4">{String(index + 1).padStart(2, "0")}</span>

        <div>
          <p className="label mb-3 !text-accent">{project.category}</p>
          <h3 className="serif text-4xl leading-none transition-transform duration-500 group-hover:translate-x-2 md:text-6xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm text-ink-2 md:hidden">{project.shortDescription}</p>
        </div>

        <div className="hidden md:block">
          <p className="text-[0.95rem] leading-relaxed text-ink-2">{project.shortDescription}</p>
          <p className="label mt-3">{project.technologies.slice(0, 4).join(" · ")}</p>
        </div>

        <span className="row-arrow flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm transition-all duration-500 md:h-14 md:px-5">
          <GitHubIcon />
          <span className="hidden sm:inline">Code</span>
        </span>
      </div>
    </a>
  );
}

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
