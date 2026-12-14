import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/projects";
import { PageHeader } from "@/components/ui/layout";
import { ProjectCard } from "@/components/entries";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Academic and independent projects in machine learning, reinforcement learning, data science, agentic AI and software engineering.",
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Academic and independent projects."
        description="Machine learning, data science, reinforcement learning, agentic AI and software engineering — projects from academic programmes, independent study and practical experimentation."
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
