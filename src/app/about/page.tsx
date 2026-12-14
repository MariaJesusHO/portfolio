import type { Metadata } from "next";
import { education } from "@/lib/education";
import { EducationList } from "@/components/entries";
import { SectionHeader, TagList } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Systems Engineering student and Product & UX Designer developing technical expertise in artificial intelligence, machine learning and intelligent systems.",
};

/**
 * Optional portrait. Leave undefined to render the page without a photo;
 * set to e.g. { src: "/images/portrait.jpg", alt: "…" } once a photo exists.
 * The intro grid adapts without a redesign.
 */
const portrait: { src: string; alt: string } | undefined = undefined;

/** What I'm studying and building towards. */
const studyAreas: [string, string][] = [
  [
    "Applied Artificial Intelligence",
    "Machine learning, deep learning and the engineering of intelligent systems.",
  ],
  [
    "Machine Learning & Reinforcement Learning",
    "Supervised and unsupervised learning, MDPs, policy optimisation and controlled experimentation.",
  ],
  [
    "Intelligent Systems",
    "State representation, decision-making under uncertainty and scalable AI architectures.",
  ],
  [
    "Applied Research & Experimentation",
    "Hypothesis-driven investigation, controlled experiments and evidence-based conclusions.",
  ],
];

/** Established through professional practice. */
const expertise: [string, string][] = [
  [
    "Product & UX Design",
    "Over eight years across fintech, civic tech, enterprise systems and social-impact products.",
  ],
  [
    "Software Engineering",
    "Software architecture, AI-assisted development and design-to-code implementation.",
  ],
  [
    "Agentic AI",
    "LLM workflow orchestration, multi-agent coordination and human-in-the-loop validation.",
  ],
];

const skills: { group: string; items: string[] }[] = [
  { group: "Programming & Data", items: ["Python", "SQL", "NumPy", "pandas", "SQLite"] },
  {
    group: "Machine Learning",
    items: [
      "scikit-learn",
      "Supervised learning",
      "Unsupervised learning",
      "Reinforcement learning",
      "Model evaluation",
    ],
  },
  {
    group: "AI & Automation",
    items: ["LLM workflow orchestration", "Multi-agent workflows", "Claude Code"],
  },
  {
    group: "Software Engineering",
    items: ["Git", "Software architecture", "AI-assisted React / TypeScript"],
  },
];

const glance: [string, string][] = [
  ["Based in", "Peru"],
  ["Studying", "Systems Engineering, UPC (expected 2028)"],
  ["In UX since", "2018"],
  ["Open to", "Collaborations & good conversations"],
];

function AreaList({ items }: { items: [string, string][] }) {
  return (
    <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map(([title, desc]) => (
        <div key={title} className="py-4">
          <dt className="text-[16px] font-semibold text-[var(--title)]">{title}</dt>
          <dd className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{desc}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function About() {
  return (
    <>
      {/* ── Introduction ──────────────────────────────────────────────── */}
      <section className="container-page pt-10 pb-12 sm:pt-14">
        <div
          className={`grid gap-10 lg:gap-16 ${
            portrait
              ? "lg:grid-cols-[minmax(0,1fr)_280px]"
              : "lg:grid-cols-[minmax(0,1fr)_300px]"
          }`}
        >
          <div className="max-w-[680px]">
            <p className="eyebrow">About</p>
            <h1 className="t-page mt-3">Hi, I&apos;m Maje.</h1>
            <p className="mt-2 text-lg font-medium text-[var(--accent)]">
              Systems Engineering student · Applied AI · Product &amp; UX Designer.
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-[var(--muted)]">
              <p>
                I study Systems Engineering at UPC and have worked in product
                and UX design since 2018 — across fintech, civic tech,
                enterprise systems and social-impact products. I am now
                developing technical expertise in artificial intelligence,
                machine learning and intelligent systems through coursework,
                international programmes and independent projects.
              </p>
              <p>
                Human-centred design gives me a particular lens on AI: I care
                not only about whether an intelligent system works, but about how
                it reasons, where it fails and what it means for the people who
                rely on it. My goal is to pursue an MSc in Artificial
                Intelligence in Europe and move towards AI engineering and
                applied research.
              </p>
            </div>
          </div>

          <aside className="self-start">
            {portrait && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={portrait.src}
                alt={portrait.alt}
                className="mb-6 aspect-[4/5] w-full rounded-[var(--radius-lg)] border border-[var(--line)] object-cover"
              />
            )}
            <dl className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] px-5 py-4">
              {glance.map(([k, v], i) => (
                <div key={k} className={i > 0 ? "mt-3 border-t border-[var(--line)] pt-3" : ""}>
                  <dt className="eyebrow !text-[11px]">{k}</dt>
                  <dd className="mt-0.5 text-[15px] text-[var(--ink)]">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* ── Areas: study vs. established expertise ───────────────────── */}
      <section className="section border-t border-[var(--line)]" aria-labelledby="focus-h">
        <div className="container-page">
          <SectionHeader id="focus-h" title="Focus" />
          <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="eyebrow mb-3">Areas of study</h3>
              <AreaList items={studyAreas} />
            </div>
            <div>
              <h3 className="eyebrow mb-3">Professional expertise</h3>
              <AreaList items={expertise} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Technical skills ─────────────────────────────────────────── */}
      <section className="section border-t border-[var(--line)]" aria-labelledby="skills-h">
        <div className="container-page">
          <SectionHeader id="skills-h" title="Technical skills" />
          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ group, items }) => (
              <div key={group}>
                <h3 className="mb-2.5 text-[15px] font-semibold text-[var(--title)]">{group}</h3>
                <TagList tags={items} label={group} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education & training ─────────────────────────────────────── */}
      <section
        id="education"
        className="section scroll-mt-16 border-t border-[var(--line)]"
        aria-labelledby="education-h"
      >
        <div className="container-page">
          <SectionHeader id="education-h" title="Education and training" />
          <EducationList items={education} variant="detailed" />
        </div>
      </section>

      {/* ── Outside work + contact ───────────────────────────────────── */}
      <section className="section border-t border-[var(--line)]">
        <div className="container-page grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="t-h2">Outside work</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              I run, play tennis and take far too many photos — and I usually
              have at least one completely unnecessary research rabbit hole
              open. I love travelling slowly, getting to know different cultures
              and rarely pass up a museum.
            </p>
          </div>
          <div>
            <h2 className="t-h2">Get in touch</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              Open to collaborations, research conversations and interesting
              problems.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href="mailto:redacted@example.invalid" variant="primary" icon={<MailIcon />}>
                Email
              </ButtonLink>
              <ButtonLink
                href="https://www.linkedin.com/in/maria-jesus-ho/?locale=en-US"
                icon={<LinkedInIcon />}
              >
                LinkedIn
              </ButtonLink>
              <ButtonLink href="https://github.com/MariaJesusHO" icon={<GitHubIcon />}>
                GitHub
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
