import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedProjects } from "@/lib/projects";
import { CategoryBadge } from "@/components/project";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Academic and independent projects in machine learning, reinforcement learning, data science, agentic AI and software engineering.",
};

const contextLabel: Record<string, string> = {
  academic: "Academic",
  independent: "Independent",
  professional: "Professional",
};

const collaborationLabel: Record<string, string> = {
  individual: "Individual",
  group: "Group",
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
          Projects
        </p>
        <h1 className="mt-6 font-serif text-4xl tracking-tight sm:text-5xl">
          Academic and independent projects.
        </h1>
        <p className="mt-6 text-lg text-[var(--muted)]">
          Machine learning, data science, reinforcement learning, agentic AI and
          software engineering — projects from academic programmes, independent
          study and practical experimentation.
        </p>
      </header>

      <ul className="mt-14 divide-y divide-[var(--line)] border-t border-[var(--line)]">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="group block py-8 transition-colors"
            >
              <div className="flex flex-wrap gap-1.5">
                {project.categories.map((cat) => (
                  <CategoryBadge key={cat} label={cat} />
                ))}
              </div>
              <h2 className="mt-3 font-serif text-2xl tracking-tight text-[var(--title)] transition-colors group-hover:text-[var(--accent)]">
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--faint)] transition-colors group-hover:text-[var(--muted)]">
                {project.year} · {contextLabel[project.context]} ·{" "}
                {collaborationLabel[project.collaboration]}
                {project.institution ? ` · ${project.institution}` : ""}
              </p>
              <p className="mt-3 text-[var(--muted)]">
                {project.shortDescription}
              </p>
              {project.acknowledgements && (
                <p className="mt-2 text-sm text-[var(--faint)]">
                  {project.acknowledgements}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-block text-sm font-medium text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
                View project →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
