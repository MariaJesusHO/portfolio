import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublishedProjects, getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Section } from "@/components/case-study";
import { SoonBadge } from "@/components/case-study";
import Link from "next/link";

// Projects with dedicated pages are excluded from this dynamic template.
const dedicatedPages = [
  "credit-card-default-prediction",
  "refood",
  "rl-delivery-optimisation",
  "oxford-data-science",
  "multi-agent-ux-flow",
];

export function generateStaticParams() {
  return getPublishedProjects()
    .filter((p) => !dedicatedPages.includes(p.slug))
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  return {
    title: project?.title ?? "Project",
    description: project?.shortDescription,
  };
}

const templateSections = [
  { id: "overview", heading: "Overview" },
  { id: "research-question", heading: "Research question" },
  { id: "methodology", heading: "Methodology" },
  { id: "results", heading: "Results" },
  { id: "discussion", heading: "Discussion & limitations" },
  { id: "contributions", heading: "My contributions" },
];

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.status !== "published") notFound();

  const meta: [string, string][] = [
    ["Year", project.year],
    ["Context", project.context.charAt(0).toUpperCase() + project.context.slice(1)],
    ...(project.collaboration === "group"
      ? [["Collaboration", "Group project"] as [string, string]]
      : []),
    ...(project.individualFollowUp
      ? [["Individual follow-up", project.individualFollowUp] as [string, string]]
      : []),
    ...(project.institution
      ? [["Institution", project.institution] as [string, string]]
      : []),
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />
      <ProjectBody nav={templateSections.map((s) => ({ id: s.id, label: s.heading }))}>
        <div className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] p-5">
          <SoonBadge />
          <p className="text-[17px] text-[var(--ink)]">
            This project page is in progress.
          </p>
          {project.links && Object.values(project.links).some(Boolean) && (
            <p className="text-sm text-[var(--muted)]">
              The work is available on{" "}
              {[
                project.links.repository && {
                  label: "GitHub",
                  href: project.links.repository,
                },
                project.links.demo && {
                  label: "Live demo",
                  href: project.links.demo,
                },
                project.links.report && {
                  label: "Report",
                  href: project.links.report,
                },
              ]
                .filter(Boolean)
                .map((link, i, arr) => (
                  <span key={(link as { href: string }).href}>
                    {i > 0 && (i === arr.length - 1 ? " and " : ", ")}
                    <a
                      href={(link as { href: string }).href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="prose-link"
                    >
                      {(link as { label: string }).label}
                    </a>
                  </span>
                ))}
              .
            </p>
          )}
          {project.relatedResearch && project.relatedResearch.length > 0 && (
            <p className="text-sm text-[var(--muted)]">
              Related article:{" "}
              <Link
                href={`/research/${project.relatedResearch[0]}`}
                className="prose-link"
              >
                Read the research article →
              </Link>
            </p>
          )}
        </div>

        {templateSections.map((section) => (
          <Section key={section.id} id={section.id} title={section.heading}>
            <p className="italic text-[var(--faint)]">Content coming soon.</p>
          </Section>
        ))}
      </ProjectBody>
    </>
  );
}
