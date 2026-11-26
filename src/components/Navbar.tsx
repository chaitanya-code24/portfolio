"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LocalTime from "./LocalTime";
import { links as profile } from "@/data/profile";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/projects", label: "Index" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
      <nav className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Home">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-paper transition-colors group-hover:bg-accent">
            <span className="serif text-lg italic leading-none">c</span>
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">Chaitanya Lokhande</span>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          <span className="label">
            India — <LocalTime />
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-7">
          <ul className="flex items-center gap-4 text-sm sm:gap-6">
            {links.map((link) => {
              const active = link.href === "/projects" && pathname === "/projects";
              return (
                <li key={link.href} className={link.href === "/#skills" ? "hidden md:block" : ""}>
                  <Link
                    href={link.href}
                    className={`link-draw pb-0.5 transition-colors ${
                      active ? "text-accent" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-4 py-1.5 text-sm text-paper transition-colors hover:bg-accent"
          >
            Résumé
          </a>
        </div>
      </nav>
    </header>
  );
}
