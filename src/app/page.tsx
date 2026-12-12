import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import { research } from "@/lib/research";
import { caseStudies } from "@/lib/case-studies";
import { CategoryBadge } from "@/components/project";
import { SoonBadge } from "@/components/case-study";

export const metadata: Metadata = {
  title: "Maria-Jesus Huaccha | Systems Engineering & Applied AI",
  description:
    "Systems Engineering student and Product & UX Designer developing technical expertise in artificial intelligence, machine learning and intelligent systems.",
};

const education = [
  {
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    degree: "Systems Engineering — Bachelor's degree in progress",
    period: "Expected 2028",
    note: "Data Structures & Algorithms, Calculus, Discrete Mathematics, Applied Statistics, Software Architecture",
  },
  {
    institution: "Oxford International Study Abroad Programme",
    degree: "Data Science with Python",
    period: "August 2026",
    note: "St Antony's College, Oxford · A+ Outstanding · 6 ECTS · Academic Excellence Scholarship",
  },
  {
    institution: "UPC International Winter School",
    degree: "Introduction to Reinforcement Learning",
    period: "July 2026",
    note: "Instructor: Prof. Valdinei Freire da Silva, University of São Paulo (USP)",
  },
  {
    institution: "Universidad de los Andes",
    degree: "Artificial Intelligence and Software Development",
    period: "August 2025",
    note: "International Academic Mission · Bogotá, Colombia · 30 study hours",
  },
];

export default function Home() {
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
          Systems Engineering · Applied AI
        </p>
        <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">
          Exploring how intelligent systems{" "}
          <span className="text-[var(--accent)]">learn, reason</span> and make
          decisions.
        </h1>
        <p className="mt-6 text-lg text-[var(--muted)]">
          I&apos;m Maje, a Systems Engineering student and experienced Product
          &amp; UX Designer developing technical expertise in artificial
          intelligence, machine learning and intelligent systems.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/cv.docx"
            download="Maria-Jesus-Huaccha-Academic-CV.docx"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm text-[var(--muted)] shadow-sm transition-all hover:border-[var(--muted)] hover:text-[var(--ink)] hover:shadow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="11" x2="12" y2="17" />
              <polyline points="9 14 12 17 15 14" />
            </svg>
            Academic CV
          </a>
          <a
            href="https://github.com/MariaJesusHO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm text-[var(--muted)] shadow-sm transition-all hover:border-[var(--muted)] hover:text-[var(--ink)] hover:shadow"
            aria-label="GitHub profile"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            GitHub
          </a>
        </div>
      </section>

      {/* ── Selected technical projects ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-2xl tracking-tight">
            Selected technical projects
          </h2>
          <span className="text-sm text-[var(--faint)]">2025–2026</span>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-md"
            >
              {/* Image / figure area */}
              <div className="flex aspect-[4/3] items-center justify-center bg-[var(--accent-soft)]">
                {project.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
                    {project.categories[0]}
                  </span>
                )}
              </div>
              {/* Card content */}
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs text-[var(--faint)]">
                  {project.categories.slice(0, 2).join(" · ")}
                  {" · "}
                  {project.context === "academic"
                    ? "Academic"
                    : project.context === "independent"
                    ? "Independent"
                    : "Professional"}
                </p>
                <h3 className="mt-1 font-serif text-lg tracking-tight text-[var(--title)]">
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--muted)]">
                  {project.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/projects"
            className="text-sm font-medium text-[var(--accent)] hover:underline"
          >
            Explore all projects →
          </Link>
        </div>
      </section>

      {/* ── Research & writing ─────────────────────────────────────────────── */}
      <section className="border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl tracking-tight">Research</h2>
            <Link
              href="/research"
              className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            >
              All articles →
            </Link>
          </div>
          <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
            {research.slice(0, 2).map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/research/${r.slug}`}
                  className="group block py-7 transition-colors"
                >
                  <p className="text-sm text-[var(--faint)] transition-colors group-hover:text-[var(--muted)]">
                    {r.kind}
                    {r.institution ? ` · ${r.institution}` : ""}
                    {r.readingTime ? ` · ${r.readingTime}` : ""}
                  </p>
                  <h3 className="mt-2 font-serif text-xl tracking-tight text-[var(--title)] transition-colors group-hover:text-[var(--accent)]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                    {r.summary}
                  </p>
                  <span className="mt-4 inline-block text-sm font-medium text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
                    Read article →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Academic background ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-8 font-serif text-2xl tracking-tight">
          Academic background
        </h2>
        <div className="space-y-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)]">
          {education.map((entry) => (
            <div
              key={entry.institution}
              className="bg-[var(--surface)] px-6 py-5"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-serif text-[17px] tracking-tight text-[var(--title)]">
                  {entry.degree}
                </p>
                <p className="shrink-0 text-sm text-[var(--faint)]">
                  {entry.period}
                </p>
              </div>
              <p className="mt-0.5 text-sm text-[var(--accent)]">
                {entry.institution}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                {entry.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Selected professional experience ──────────────────────────────── */}
      <section className="border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl tracking-tight">
              Professional work
            </h2>
            <Link
              href="/case-studies"
              className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            >
              All case studies →
            </Link>
          </div>
          <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
            {caseStudies.map((cs) => (
              <li key={cs.slug}>
                {cs.wip ? (
                  <div className="flex items-start justify-between gap-4 py-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="font-serif text-xl tracking-tight text-[var(--title)]">
                          {cs.title}
                        </p>
                        <SoonBadge />
                      </div>
                      <p className="mt-1 text-sm text-[var(--faint)]">
                        {cs.period} · {cs.role}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                        {cs.tagline}
                      </p>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="group block py-7 transition-colors"
                  >
                    <p className="font-serif text-xl tracking-tight text-[var(--title)] transition-colors group-hover:text-[var(--accent)]">
                      {cs.title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--faint)] transition-colors group-hover:text-[var(--muted)]">
                      {cs.period} · {cs.role}
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                      {cs.tagline}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-3 inline-block text-sm font-medium text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
                      View case study →
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────────── */}
      <section className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="max-w-xl font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
              Open to collaborations, research conversations and interesting
              problems.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm text-[var(--ink)] shadow-sm transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow"
            >
              About me
            </Link>
            <a
              href="mailto:redacted@example.invalid"
              className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
