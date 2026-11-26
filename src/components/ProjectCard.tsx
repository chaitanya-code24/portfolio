import type { Project } from "@/data/projects";
import { GitHubIcon } from "./ProjectRow";
import ProjectArt from "./ProjectArt";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      id={project.id}
      className="grid scroll-mt-20 gap-10 border-t border-line py-14 md:grid-cols-[0.35fr_1fr] md:gap-16 md:py-20"
    >
      <div className="flex flex-row justify-between md:flex-col md:justify-start md:gap-6">
        <span className="serif text-7xl italic leading-none text-accent md:text-8xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="label space-y-1 text-right md:text-left">
          <div>{project.year}</div>
          <div>{project.category}</div>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-hidden
          tabIndex={-1}
          className="mt-4 hidden h-52 w-40 -rotate-3 overflow-hidden rounded-xl border border-ink/10 shadow-[0_20px_40px_-20px_rgba(20,20,19,0.55)] transition-transform duration-500 hover:rotate-2 hover:scale-105 md:block"
        >
          <ProjectArt id={project.id} />
        </a>
      </div>

      <div>
        <h2 className="serif text-5xl leading-none md:text-7xl">{project.title}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">{project.description}</p>

        <ul className="mt-8 max-w-2xl space-y-3">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-4 leading-relaxed text-ink-2">
              <span className="serif mt-0.5 text-lg italic text-accent">→</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="label rounded-full border border-line px-3 py-1.5 !text-ink-2">
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-sm text-paper transition-colors hover:bg-accent"
        >
          <GitHubIcon />
          View on GitHub
          <span className="grid h-8 w-8 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:-rotate-45">
            →
          </span>
        </a>
      </div>
    </article>
  );
}
