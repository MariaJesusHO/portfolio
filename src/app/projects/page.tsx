import type { Metadata } from "next";
import { withCover } from "@/lib/covers";
import { getPublishedProjects } from "@/lib/projects";
import { PageHeader } from "@/components/ui/layout";
import { ProjectCard } from "@/components/entries";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Reinforcement learning, machine learning and agentic AI projects, plus software shaped by UX practice. Team and individual work are marked on each project.",
};

export default function ProjectsPage() {
  const projects = getPublishedProjects().map(withCover);

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Academic and independent projects."
        description="Reinforcement learning, machine learning and agentic AI, plus software shaped by UX practice. Each project page separates team work from my individual contributions."
      />
      <div className="container-page pb-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              headingLevel="h2"
              showTags
            />
          ))}
        </div>
      </div>
    </>
  );
}
