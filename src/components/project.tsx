import type { Project } from "@/lib/projects";
import type { NavItem } from "./SectionNav";
import { DetailBody, DetailHero, type DetailLink } from "./detail";

/* ── Category label (restrained: coloured text, no fill) ──────────────── */

export function CategoryBadge({ label }: { label: string }) {
  return <span className="label">{label}</span>;
}

/* ── Draft notice ───────────────────────────────────────────────────────── */

export function DraftNotice() {
  return (
    <aside className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] p-5">
      <p className="eyebrow">Draft</p>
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
  const l = project.links ?? {};
  const links: DetailLink[] = [
    l.repository && { label: "GitHub", href: l.repository },
    l.demo && { label: l.demoLabel ?? "Live demo", href: l.demo },
    l.notebook && { label: l.notebookLabel ?? "Notebook", href: l.notebook },
    l.report && { label: "Report", href: l.report },
  ].filter(Boolean) as DetailLink[];

  return (
    <DetailHero
      back={{ href: "/projects", label: "Projects" }}
      eyebrow={
        <p className="label">
          {project.categories.join(" · ")}
        </p>
      }
      title={project.title}
      summary={project.shortDescription}
      meta={meta}
      links={links}
      note={project.confidentialityNote}
    />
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
  return <DetailBody nav={nav}>{children}</DetailBody>;
}
