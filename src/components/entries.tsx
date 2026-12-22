import Link from "next/link";
import type { Project } from "@/lib/projects";
import type { ResearchPiece } from "@/lib/research";
import type { CaseStudy } from "@/lib/case-studies";
import type { EducationEntry } from "@/lib/education";
import { ActionLabel } from "./ui/Button";
import { MetaLine, TagList } from "./ui/layout";

const contextLabel: Record<Project["context"], string> = {
  academic: "Academic",
  independent: "Independent",
  professional: "Professional",
};

/* ── Project card ──────────────────────────────────────────────────────────
   Two variants, chosen by data: a media card when a genuine cover image
   exists, otherwise a text-first card. No empty media containers. One link
   (the title) is stretched over the card. */

export function ProjectCard({
  project,
  headingLevel = "h3",
  showTags = false,
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
  showTags?: boolean;
}) {
  const H = headingLevel;
  return (
    <article className="card linked-block flex flex-col overflow-hidden">
      {/* Editorial illustration at its native 16:9, so nothing is cropped
          or stretched. Covers are exported at 16:9 (see Project.coverImage). */}
      {project.coverImage && (
        <div className="border-b border-[var(--line)] bg-[var(--surface)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.coverImage}
            alt={project.coverAlt ?? ""}
            width={1600}
            height={900}
            className="block aspect-[16/9] h-auto w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="label">{project.categories[0]}</p>
        <H className="t-h3 linked-title mt-2 transition-colors">
          <Link href={`/projects/${project.slug}`} className="stretched-link">
            {project.cardTitle ?? project.title}
          </Link>
        </H>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
          {project.cardSummary ?? project.shortDescription}
        </p>
        {showTags && (
          <TagList tags={project.tags.slice(0, 4)} className="mt-4" label="Topics" />
        )}
        {/* Footer: same structure on every card, pinned to the bottom, with
            the follow-up line reserved from md up so metadata lines up
            across a row. */}
        <div className="mt-auto pt-5">
          <MetaLine
            items={[
              project.year,
              contextLabel[project.context],
              project.collaboration === "group" ? "Group project" : "Individual project",
            ]}
          />
          <p className="t-meta md:min-h-[2lh]">
            {project.individualFollowUp &&
              `Individual follow-up: ${project.individualFollowUp.charAt(0).toLowerCase()}${project.individualFollowUp.slice(1)}`}
          </p>
          <div className="mt-3">
            <ActionLabel>View project</ActionLabel>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ── Editorial row (shared by articles and case studies) ──────────────────
   Compact list entry: metadata column, title, description, always-visible
   action. Divider-separated, not elevated. */

function EditorialRow({
  href,
  aside,
  meta,
  title,
  description,
  tags,
  action,
  headingLevel = "h3",
}: {
  href: string;
  aside: React.ReactNode;
  meta?: React.ReactNode;
  title: string;
  description: string;
  tags?: string[];
  action: string;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <li className="linked-block grid gap-x-10 gap-y-2 border-b border-[var(--line)] py-6 first:border-t md:grid-cols-[200px_1fr]">
      <div className="t-meta md:pt-1">{aside}</div>
      <div className="min-w-0">
        <H className="t-h3 linked-title transition-colors">
          <Link href={href} className="stretched-link">
            {title}
          </Link>
        </H>
        {meta}
        <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[var(--muted)]">
          {description}
        </p>
        {tags && tags.length > 0 && (
          <TagList tags={tags} className="mt-3" label="Topics" />
        )}
        <div className="mt-3">
          <ActionLabel>{action}</ActionLabel>
        </div>
      </div>
    </li>
  );
}

function formatMonth(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function ArticleList({
  items,
  showTags = false,
  headingLevel,
}: {
  items: ResearchPiece[];
  showTags?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul>
      {items.map((r) => {
        const coauthors = r.authors?.filter((a) => a !== "Maria Jesus Huaccha");
        return (
          <EditorialRow
            key={r.slug}
            href={`/research/${r.slug}`}
            headingLevel={headingLevel}
            aside={
              <>
                <span className="block font-medium text-[var(--accent)]">{r.kind}</span>
                <span className="block">
                  {formatMonth(r.date)}
                  {r.readingTime ? ` · ${r.readingTime}` : ""}
                </span>
              </>
            }
            meta={
              (r.institution || (coauthors && coauthors.length > 0)) && (
                <MetaLine
                  className="mt-1"
                  items={[
                    r.institution,
                    coauthors && coauthors.length > 0
                      ? `With ${coauthors.join(", ")}`
                      : undefined,
                  ]}
                />
              )
            }
            title={r.title}
            description={r.summary}
            tags={showTags ? r.tags : undefined}
            action="Read article"
          />
        );
      })}
    </ul>
  );
}

export function CaseStudyList({
  items,
  showTags = true,
  headingLevel,
}: {
  items: CaseStudy[];
  showTags?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul>
      {items.map((cs) => (
        <EditorialRow
          key={cs.slug}
          href={`/case-studies/${cs.slug}`}
          headingLevel={headingLevel}
          aside={
            <>
              <span className="block font-medium text-[var(--accent)]">Case study</span>
              <span className="block">{cs.period}</span>
            </>
          }
          meta={<MetaLine className="mt-1" items={[cs.role]} />}
          title={cs.title}
          description={cs.tagline}
          tags={showTags ? cs.tags : undefined}
          action="View case study"
        />
      ))}
    </ul>
  );
}

/* ── Education list (static, non-interactive) ──────────────────────────── */

export function EducationList({
  items,
  variant = "compact",
}: {
  items: EducationEntry[];
  variant?: "compact" | "detailed";
}) {
  return (
    <ol>
      {items.map((e) => (
        <li
          key={e.programme}
          className="grid gap-x-10 gap-y-1 border-b border-[var(--line)] py-5 first:border-t md:grid-cols-[200px_1fr]"
        >
          <p className="t-meta tabular-nums md:pt-0.5">
            {variant === "detailed" ? e.periodDetailed : e.period}
          </p>
          <div>
            <h3 className="text-[17px] font-semibold leading-snug text-[var(--title)]">
              {e.programme}
            </h3>
            <p className="mt-0.5 text-[15px] text-[var(--ink)]">{e.institution}</p>
            <p className="mt-1 max-w-[72ch] text-sm leading-relaxed text-[var(--muted)]">
              {variant === "detailed" ? e.detail : e.summary}
            </p>
            {e.award && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <circle cx="12" cy="9" r="6" />
                  <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                </svg>
                {e.award}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
