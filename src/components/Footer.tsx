import { links } from "@/data/profile";

const socials = [
  { href: links.github, label: "GitHub" },
  { href: links.linkedin, label: "LinkedIn" },
  { href: links.resume, label: "Résumé (PDF)" },
];

export default function Footer() {
  return (
    <footer id="contact" className="mt-32 bg-ink text-paper">
      <div className="shell pb-10 pt-24">
        <p className="label !text-paper/50">Contact</p>
        <h2 className="serif mt-8 text-[clamp(3.5rem,11vw,10rem)] leading-[0.9]">
          Have an idea?
          <br />
          <span className="italic text-accent">Let&apos;s build it.</span>
        </h2>

        <div className="mt-16 flex flex-col gap-10 border-t border-paper/15 pt-10 md:flex-row md:items-end md:justify-between">
          <a href={`mailto:${links.email}`} className="group inline-flex min-w-0 items-center gap-4 text-base sm:text-xl lg:text-2xl">
            <span className="link-draw truncate">{links.email}</span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-paper transition-transform duration-500 group-hover:-rotate-45">
              →
            </span>
          </a>

          <ul className="flex flex-wrap gap-8 text-sm text-paper/70">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-paper">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 flex flex-wrap justify-between gap-4 text-paper/40">
          <span className="label !text-inherit">© {new Date().getFullYear()} Chaitanya Lokhande</span>
          <span className="label !text-inherit">Designed &amp; built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
