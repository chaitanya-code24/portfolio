import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { moreWork, projects } from "@/data/projects";
import { links } from "@/data/profile";
import { EdgeBlur, SurpriseMe } from "@/components/Playful";

export const metadata = {
  title: "Index — Chaitanya Lokhande",
  description: "AI/ML projects: RAG platforms, agent frameworks, computer vision and LLM tools.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="shell">
        <section className="pb-16 pt-20 md:pt-28">
          <p className="label rise">Index — {projects.length} projects</p>
          <h1
            className="serif rise mt-8 text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.9]"
            style={{ animationDelay: "150ms" }}
          >
            The <em className="text-accent">work</em>,
            <br />
            in detail.
          </h1>
          <p className="rise mt-10 max-w-xl text-lg leading-relaxed text-ink-2" style={{ animationDelay: "300ms" }}>
            Every project is open source. Hosted demos come and go, but the code, the READMEs and
            the setup steps all live on GitHub, so you can read or run any of them yourself.
          </p>
        </section>

        <div className="border-b border-line">
          {projects.map((project, i) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal className="grid gap-6 py-16 md:grid-cols-[0.35fr_1fr] md:gap-16">
          <p className="label pt-1">Smaller experiments</p>
          <ul className="border-t border-line">
            {moreWork.map((w) => (
              <li key={w.href}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-baseline justify-between gap-4 border-b border-line py-4 transition-colors hover:text-accent"
                >
                  <span className="serif text-2xl">{w.title}</span>
                  <span className="label">{w.tag} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="pb-8 text-center">
          <p className="text-ink-2">
            Everything else lives on{" "}
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="serif link-draw text-2xl italic text-ink">
              GitHub ↗
            </a>
          </p>
        </Reveal>
      </main>
      <Footer />
      <SurpriseMe />
      <EdgeBlur />
    </>
  );
}
