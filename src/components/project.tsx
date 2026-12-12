import Link from "next/link";
import SectionNav, { type NavItem } from "./SectionNav";
import type { Project } from "@/lib/projects";

/* ── Category badge ─────────────────────────────────────────────────────── */

export function CategoryBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
      {label}
    </span>
  );
}

/* ── Draft notice ───────────────────────────────────────────────────────── */

export function DraftNotice() {
  return (
    <aside className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
        Draft
      </p>
      <p className="mt-2 text-[15px] text-[var(--muted)]">
        This project page is in progress. Notebooks, results and figures will be
        added once the work is finalised.
      </p>
    </aside>
  );
}

/* ── Project hero ───────────────────────────────────────────────────────── */

export function ProjectHero({
  project,
  meta,
}: {
  project: Project;
  /** Ordered label/value pairs for the meta grid. */
  meta: [string, string][];
}) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-16">
        <Link
          href="/projects"
          className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
        >
          ← Projects
        </Link>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.categories.map((cat) => (
            <CategoryBadge key={cat} label={cat} />
          ))}
        </div>

        <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--muted)] sm:text-xl">
          {project.shortDescription}
        </p>

        <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-[0.2em] text-[var(--faint)]">
                {k}
              </dt>
              <dd className="mt-2 text-[15px] text-[var(--ink)]">{v}</dd>
            </div>
          ))}
        </dl>

        {project.links && Object.values(project.links).some(Boolean) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.repository && (
              <a
                href={project.links.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] px-4 py-1.5 text-sm text-[var(--ink)] shadow-sm transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow"
              >
                GitHub ↗
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] px-4 py-1.5 text-sm text-[var(--ink)] shadow-sm transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow"
              >
                Live demo ↗
              </a>
            )}
            {project.links.notebook && (
              <a
                href={project.links.notebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] px-4 py-1.5 text-sm text-[var(--ink)] shadow-sm transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow"
              >
                Notebook ↗
              </a>
            )}
            {project.links.report && (
              <a
                href={project.links.report}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--line)] px-4 py-1.5 text-sm text-[var(--ink)] shadow-sm transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow"
              >
                Report ↗
              </a>
            )}
          </div>
        )}

        {project.confidentialityNote && (
          <p className="mt-8 max-w-2xl rounded-lg border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--muted)]">
            {project.confidentialityNote}
          </p>
        )}
      </div>
    </section>
  );
}

/* ── Body layout: sticky nav + article ─────────────────────────────────── */

export function ProjectBody({
  nav,
  children,
}: {
  nav: NavItem[];
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-6xl gap-12 px-6 py-16 sm:py-20">
      <SectionNav items={nav} />
      <article className="cs-body min-w-0 max-w-3xl flex-1 space-y-16">
        {children}
      </article>
    </div>
  );
}
