import type { Metadata } from "next";
import { education } from "@/lib/education";
import { EducationList } from "@/components/entries";
import { SectionHeader, TagList } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Systems Engineering student developing expertise in artificial intelligence, with professional experience as a Senior UX Designer.",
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
    "Reinforcement Learning",
    "MDP modelling, value iteration and Q-learning, state representation and multi-seed experiments.",
  ],
  [
    "Machine Learning & Deep Learning",
    "Tree ensembles, MLP, LSTM and GRU networks, imbalanced classification, decision thresholds and segmentation.",
  ],
  [
    "Agentic AI Workflows",
    "Multi-agent orchestration with Claude Code, component governance and human checkpoints.",
  ],
  [
    "Evaluation & Reproducibility",
    "Control experiments, paired bootstrap comparisons and reproducibility audits.",
  ],
];

/** Established through professional practice. */
const expertise: [string, string][] = [
  [
    "Product & UX Design",
    "Senior UX Designer with over eight years across fintech, civic tech, enterprise systems and social-impact products.",
  ],
  [
    "UX Engineering",
    "Design systems, accessibility and React / TypeScript prototypes, increasingly built with AI-assisted workflows.",
  ],
  [
    "Research & Evaluation",
    "User research, service design and usability heuristics: deciding what evidence a design decision needs.",
  ],
];

const skills: { group: string; items: string[] }[] = [
  { group: "Programming & Data", items: ["Python", "SQL", "NumPy", "pandas", "Jupyter"] },
  {
    group: "Machine Learning",
    items: [
      "scikit-learn",
      "TensorFlow / Keras",
      "Tree ensembles",
      "LSTM / GRU",
      "Clustering & PCA",
      "Q-learning & value iteration",
    ],
  },
  {
    group: "AI & Automation",
    items: ["Claude Code", "Multi-agent workflows", "Agent & skill specifications"],
  },
  {
    group: "Software & UX Engineering",
    items: ["Git", "React", "TypeScript", "Design systems", "Accessibility"],
  },
];

const glance: [string, string][] = [
  ["Based in", "Peru"],
  ["Studying", "Systems Engineering, UPC (expected 2028)"],
  ["Developing expertise in", "Artificial intelligence"],
  ["Professional experience", "Senior UX Designer, since 2018"],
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
              Systems Engineering student · Artificial intelligence · Senior UX Designer.
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-[var(--muted)]">
              <p>
                I&apos;m a Systems Engineering student at UPC developing
                expertise in artificial intelligence through coursework,
                international programmes and research projects, from
                reinforcement learning to machine learning evaluation. My goal
                is to pursue an MSc in Artificial Intelligence in Europe and
                move towards AI engineering and applied research.
              </p>
              <p>
                In design, I often ask what someone needs to know to make a good
                decision. Lately, I&apos;ve been asking the same question about
                learning agents: a Q-learning courier that cannot see both
                addresses, or a credit model whose scores only become decisions
                once someone sets a threshold.
              </p>
              <p>
                That question comes from professional practice. I have worked
                in product and UX design since 2018, most recently as a Senior
                UX Designer, across fintech, civic tech, enterprise systems and
                social-impact products. It shapes how I approach AI: not only
                whether a system works, but how it fails and what that means
                for the people who rely on it.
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
              <h3 className="eyebrow mb-3">Complementary professional experience</h3>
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
              <ButtonLink
                href="https://www.linkedin.com/in/maria-jesus-ho/?locale=en-US"
                variant="primary"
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
