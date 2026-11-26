import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ProjectList from "@/components/ProjectList";
import CardFan from "@/components/CardFan";
import AgentGraph from "@/components/AgentGraph";
import { EdgeBlur, RotatingBadge, SurpriseMe } from "@/components/Playful";
import { moreWork } from "@/data/projects";
import { education, experience, links, skills } from "@/data/profile";

const marquee = [
  "RAG",
  "GraphRAG",
  "LangGraph",
  "MCP",
  "Langfuse",
  "FastAPI",
  "PyTorch",
  "YOLO",
  "Qdrant",
  "PostgreSQL",
  "Next.js",
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="shell flex min-h-[calc(100svh-4rem)] flex-col justify-between pb-10 pt-16 md:pt-24">
          <div className="flex items-start justify-between gap-6">
            <p className="label rise">Chaitanya Lokhande — Portfolio</p>
            <p className="label rise hidden text-right md:block" style={{ animationDelay: "120ms" }}>
              Generative AI Engineer @ Cevanos
              <br />
              Jr. Data Scientist @ Cogninest.AI
            </p>
          </div>

          <div className="mt-10 md:mt-6">
            <CardFan />
          </div>

          <h1 className="serif relative my-10 text-[clamp(3.4rem,10vw,10rem)] leading-[0.88]">
            <span className="rise block" style={{ animationDelay: "150ms" }}>
              AI / ML engineer
            </span>
            <span className="rise block" style={{ animationDelay: "300ms" }}>
              building{" "}
              <em className="relative inline-block text-accent">
                agentic
                <svg
                  className="squiggle absolute -bottom-[0.12em] left-0 h-[0.22em] w-full overflow-visible"
                  viewBox="0 0 200 20"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 12 Q 18 2 34 12 T 66 12 T 98 12 T 130 12 T 162 12 T 198 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength={1}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </em>
            </span>
            <span className="rise block" style={{ animationDelay: "450ms" }}>
              &amp; RAG systems<span className="text-accent">.</span>
            </span>
            <RotatingBadge className="absolute bottom-0 right-0 hidden md:block" />
          </h1>

          <div
            className="rise grid gap-8 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-end"
            style={{ animationDelay: "650ms" }}
          >
            <p className="max-w-lg text-[1.05rem] leading-relaxed text-ink-2">
              I&apos;m Chaitanya — I build LLM applications, retrieval pipelines and AI agents,
              from multi-tenant GraphRAG infrastructure to real-time computer vision on GPU.
              Mostly Python and FastAPI, with Next.js on the front.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-sm text-paper transition-colors hover:bg-accent"
              >
                Selected work
                <span className="grid h-9 w-9 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-90">
                  ↓
                </span>
              </Link>
              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-ink/25 px-6 text-sm transition-colors hover:border-ink"
              >
                Résumé ↗
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-ink/25 px-6 text-sm transition-colors hover:border-ink"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="overflow-hidden border-y border-line py-5" aria-label="Core technologies">
          <div className="marquee flex w-max gap-12">
            {[...marquee, ...marquee, ...marquee].map((item, i) => (
              <span key={i} className="serif flex items-center gap-12 whitespace-nowrap text-3xl italic text-ink-2">
                {item}
                <span className="text-base not-italic text-accent">✦</span>
              </span>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="shell scroll-mt-16 pt-28 md:pt-40">
          <Reveal>
            <p className="label">(01) — Experience</p>
          </Reveal>
          {experience.map((job) => (
            <Reveal key={job.company} className="mt-10 grid gap-8 border-t border-line pt-10 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h3 className="serif text-5xl leading-none md:text-6xl">{job.company}</h3>
                <p className="mt-4 text-ink-2">{job.role}</p>
                <p className="label mt-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  {job.period}
                </p>
                <p className="label mt-1">{job.meta}</p>
              </div>
              <div>
              <p className="serif mb-8 text-2xl leading-snug md:text-3xl">{job.summary}</p>
              <ul className="space-y-5">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-4 leading-relaxed text-ink-2">
                    <span className="serif mt-0.5 text-lg italic text-accent">→</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              </div>
            </Reveal>
          ))}
        </section>

        {/* WORK */}
        <section id="work" className="shell scroll-mt-16 pt-28 md:pt-40">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="label">(02) — Selected work</p>
              <h2 className="serif mt-5 text-6xl leading-none md:text-8xl">
                Things I&apos;ve <em>built</em>
              </h2>
            </div>
            <Link href="/projects" className="link-draw self-start text-sm text-ink-2 md:self-end">
              Full index with details →
            </Link>
          </Reveal>

          <ProjectList />

          <Reveal className="mt-12 grid gap-6 md:grid-cols-[14rem_1fr]">
            <p className="label pt-1">Also on GitHub</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {moreWork.map((w) => (
                <li key={w.href}>
                  <a href={w.href} target="_blank" rel="noopener noreferrer" className="group text-ink-2 hover:text-ink">
                    <span className="link-draw">{w.title}</span>{" "}
                    <span className="label">/ {w.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* SKILLS */}
        <section id="skills" className="shell scroll-mt-16 pt-28 md:pt-40">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="label">(03) — Toolkit</p>
              <h2 className="serif mt-5 text-6xl leading-none md:text-8xl">
                What I <em>work</em> with
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 border-b border-line">
            {skills.map((s, i) => (
              <Reveal
                key={s.group}
                delay={i * 50}
                className="grid gap-4 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:items-baseline"
              >
                <p className="label">{s.group}</p>
                <p className="serif text-2xl leading-snug md:text-3xl">
                  {s.items.map((item, j) => (
                    <span key={item}>
                      <span className="wiggle">{item}</span>
                      {j < s.items.length - 1 && <span className="text-accent"> / </span>}
                    </span>
                  ))}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ABOUT + EDUCATION */}
        <section id="about" className="shell scroll-mt-16 pt-28 md:pt-40">
          <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="label">(04) — About</p>
              <figure className="mt-8 aspect-[4/5] max-w-xs overflow-hidden rounded-xl bg-ink shadow-[0_24px_50px_-24px_rgba(20,20,19,0.6)] transition-transform duration-500 hover:-rotate-2">
                <div className="flex h-full flex-col p-5 text-paper">
                  <span className="label !text-paper/50">Fig. 01 — a question, end to end</span>
                  <div className="min-h-0 flex-1 py-2">
                    <AgentGraph />
                  </div>
                  <figcaption className="label !text-paper/70">LLMs / Retrieval / Agents / Vision</figcaption>
                </div>
              </figure>
            </Reveal>

            <Reveal delay={120}>
              <p className="serif text-4xl leading-[1.15] md:text-5xl">
                I like the hard middle of AI products — the retrieval, the orchestration, the
                guardrails — where a demo becomes something you can{" "}
                <em className="text-accent">trust</em>.
              </p>
              <p className="mt-8 max-w-xl leading-relaxed text-ink-2">
                At Cevanos I work on governed, production-ready AI agents — orchestration, RAG,
                guardrails and Langfuse tracing — and at Cogninest.AI I build multi-tenant GraphRAG
                infrastructure for an agent platform. On my own time I ship
                full-stack projects — hybrid-search chatbots, agent frameworks and real-time vision
                systems. Strong in Python and FastAPI, backed by formal training in data science and AI.
              </p>

              <ul className="mt-12 border-t border-line">
                {education.map((e) => (
                  <li key={e.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                    <div>
                      <p className="font-medium">{e.title}</p>
                      <p className="text-sm text-ink-2">{e.place}</p>
                    </div>
                    <p className="label sm:pt-1">{e.period}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <SurpriseMe />
      <EdgeBlur />
    </>
  );
}
