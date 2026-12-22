import type { Metadata } from "next";
import { withCover } from "@/lib/covers";
import { getFeaturedProjects } from "@/lib/projects";
import { research } from "@/lib/research";
import { getPublishedCaseStudies } from "@/lib/case-studies";
import { education } from "@/lib/education";
import { ButtonLink } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/layout";
import {
  ArticleList,
  CaseStudyList,
  EducationList,
  ProjectCard,
} from "@/components/entries";

export const metadata: Metadata = {
  title: "Maria Jesus Huaccha | Systems Engineering & Artificial Intelligence",
  description:
    "Systems Engineering student developing expertise in artificial intelligence through reinforcement learning, machine learning and research projects, with professional experience as a Senior UX Designer.",
};

/* Academic summary. Verified facts only (mirrors About and the CV); holds
   the academic detail so the intro paragraph doesn't repeat it. */
const glance: [string, string][] = [
  ["Studying", "Systems Engineering, UPC — expected 2028"],
  ["Recent training", "Reinforcement Learning, UPC Winter School · Data Science with Python, Oxford"],
  ["Professional experience", "Senior UX Designer, since 2018"],
];

export default function Home() {
  const featuredProjects = getFeaturedProjects().map(withCover);

  return (
    <>
      {/* ── 1. Introduction ─────────────────────────────────────────────── */}
      <section className="container-page pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div>
            <p className="eyebrow">Systems Engineering · Artificial Intelligence</p>
            <h1 className="t-hero mt-4 max-w-[22ch]">
              What does a learning agent{" "}
              <span className="text-[var(--accent)]">need to know</span> to
              make a good decision?
            </h1>
            <p className="t-lead mt-5 max-w-[60ch]">
              I&apos;m Maje, a Systems Engineering student developing
              expertise in artificial intelligence, with substantial
              professional experience as a Senior UX Designer. In design, I
              often ask what someone needs to know to make a good decision.
              Lately, I&apos;ve been asking the same question about learning
              agents.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex flex-wrap gap-3">
                <ButtonLink
                  href="https://github.com/MariaJesusHO"
                  variant="primary"
                  icon={<GitHubIcon />}
                >
                  GitHub
                </ButtonLink>
                <ButtonLink
                  href="https://www.linkedin.com/in/maria-jesus-ho/?locale=en-US"
                  icon={<LinkedInIcon />}
                >
                  LinkedIn
                </ButtonLink>
              </div>
            </div>
          </div>

          <dl
            aria-label="Academic summary"
            className="grid gap-4 border-t border-[var(--line)] pt-6 sm:grid-cols-3 lg:block lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
          >
            {glance.map(([k, v], i) => (
              <div key={k} className={i > 0 ? "lg:mt-4" : ""}>
                <dt className="eyebrow !text-[11px]">{k}</dt>
                <dd className="mt-0.5 text-[15px] leading-snug text-[var(--ink)]">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 2. Selected technical projects ──────────────────────────────── */}
      <section className="section border-t border-[var(--line)]" aria-labelledby="projects-h">
        <div className="container-page">
          <SectionHeader
            id="projects-h"
            title="Selected projects"
            action={{ href: "/projects", label: "View all projects" }}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Research ─────────────────────────────────────────────────── */}
      <section className="section border-t border-[var(--line)]" aria-labelledby="research-h">
        <div className="container-page">
          <SectionHeader
            id="research-h"
            title="Research"
            action={{ href: "/research", label: "View all articles" }}
          />
          <ArticleList items={research.slice(0, 2)} />
        </div>
      </section>

      {/* ── 4. Academic background ──────────────────────────────────────── */}
      <section className="section border-t border-[var(--line)]" aria-labelledby="education-h">
        <div className="container-page">
          <SectionHeader
            id="education-h"
            title="Academic background"
            action={{ href: "/about#education", label: "More about me" }}
          />
          <EducationList items={education} variant="compact" />
        </div>
      </section>

      {/* ── 5. Professional work ────────────────────────────────────────── */}
      <section className="section border-t border-[var(--line)]" aria-labelledby="work-h">
        <div className="container-page">
          <SectionHeader
            id="work-h"
            title="Professional work"
            action={{ href: "/case-studies", label: "View all case studies" }}
          />
          <CaseStudyList items={getPublishedCaseStudies()} />
        </div>
      </section>

      {/* ── 6. Contact ──────────────────────────────────────────────────── */}
      <section className="border-t border-[var(--line)] bg-[var(--surface)]" aria-labelledby="contact-h">
        <div className="container-page flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="contact-h" className="t-h3 !text-[22px]">
              Open to collaborations, research conversations and interesting
              problems.
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink
              href="https://www.linkedin.com/in/maria-jesus-ho/?locale=en-US"
              variant="primary"
              icon={<LinkedInIcon />}
            >
              Connect on LinkedIn
            </ButtonLink>
            <ButtonLink href="/about">About me</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
