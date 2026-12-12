import type { Metadata } from "next";
import { ImagePlaceholder } from "@/components/case-study";

export const metadata: Metadata = {
  title: "About",
  description:
    "Systems Engineering student and Product & UX Designer developing technical expertise in artificial intelligence, machine learning and intelligent systems.",
};

const focusAreas: [string, string][] = [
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
    "Software Engineering",
    "Software architecture, AI-assisted development and design-to-code implementation.",
  ],
  [
    "Agentic AI",
    "LLM workflow orchestration, multi-agent coordination and human-in-the-loop validation.",
  ],
  [
    "Applied Research & Experimentation",
    "Hypothesis-driven investigation, controlled experiments and evidence-based conclusions.",
  ],
];

const skills: { group: string; items: string[] }[] = [
  {
    group: "Programming & Data",
    items: ["Python", "SQL", "NumPy", "pandas", "SQLite"],
  },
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
    items: [
      "LLM workflow orchestration",
      "Multi-agent workflows",
      "Claude Code",
    ],
  },
  {
    group: "Software Engineering",
    items: [
      "Git",
      "Software architecture",
      "AI-assisted React / TypeScript",
    ],
  },
];

const education = [
  {
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    degree: "Systems Engineering — Bachelor's degree in progress",
    period: "Expected 2028",
    detail:
      "Data Structures & Algorithms, Calculus, Discrete Mathematics, Computational Mathematics, Applied Statistics, Software Architecture, Database Systems.",
  },
  {
    institution: "Oxford International Study Abroad Programme",
    degree: "Data Science with Python",
    period: "2–15 August 2026",
    detail:
      "Hosted at St Antony's College, Oxford, United Kingdom. Final grade: A+ (Outstanding). 6 ECTS, 150 study hours.",
    award: "Academic Excellence Scholarship 2026",
  },
  {
    institution: "UPC International Winter School",
    degree: "Introduction to Reinforcement Learning",
    period: "20–24 July 2026",
    detail:
      "Instructor: Prof. Valdinei Freire da Silva, University of São Paulo (USP), Brazil. Held at UPC, Lima.",
  },
  {
    institution: "Universidad de los Andes",
    degree: "Artificial Intelligence and Software Development",
    period: "4–8 August 2025",
    detail:
      "International Academic Mission · Bogotá, Colombia · 30 study hours.",
  },
];

const glance: [string, string][] = [
  ["Based in", "Peru"],
  ["In UX since", "2018"],
  ["Studying", "Systems Engineering (UPC, expected 2028)"],
  ["Research interests", "ML, RL, Intelligent Systems, Agentic AI"],
  ["Open to", "Collaborations & good conversations"],
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
        About
      </p>
      <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">
        Systems Engineering student, AI explorer, product designer.
      </h1>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        {/* Main column */}
        <div className="space-y-6 text-[var(--muted)] leading-relaxed">
          <p>
            I&apos;m Maje, a Systems Engineering student at UPC and an
            experienced Product &amp; UX Designer with over eight years working
            across fintech, civic tech, enterprise systems and social-impact
            products. I am now developing technical expertise in artificial
            intelligence, machine learning and intelligent systems — through
            academic coursework, international programmes and independent
            projects.
          </p>
          <p>
            My background in human-centred design gives me an unusual lens on
            AI: I care not only about whether an intelligent system works, but
            about how it reasons, where it fails and what it means for the
            people who rely on it. My long-term goal is to pursue an MSc in
            Artificial Intelligence in Europe and transition towards AI
            engineering and applied research.
          </p>

          {/* Focus areas */}
          <div className="pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
              Areas of focus
            </p>
            <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
              {focusAreas.map(([title, desc]) => (
                <div key={title} className="bg-[var(--surface)] p-5">
                  <h2 className="font-serif text-lg tracking-tight text-[var(--title)]">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical skills */}
          <div className="pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
              Technical skills
            </p>
            <div className="mt-6 space-y-4">
              {skills.map(({ group, items }) => (
                <div key={group}>
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-[var(--faint)]">
                    {group}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
              Education & training
            </p>
            <div className="mt-6 space-y-6">
              {education.map((entry) => (
                <div
                  key={entry.institution}
                  className="border-t border-[var(--line)] pt-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <p className="font-serif text-[17px] tracking-tight text-[var(--title)]">
                      {entry.degree}
                    </p>
                    <p className="shrink-0 text-sm text-[var(--faint)]">
                      {entry.period}
                    </p>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                    {entry.institution}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {entry.detail}
                  </p>
                  {"award" in entry && entry.award && (
                    <p className="mt-2 text-xs text-[var(--muted)]">
                      ◇ {entry.award}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Outside work */}
          <div className="pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
              Outside work
            </p>
            <p className="mt-4">
              I run, play tennis and take far too many photos — and I usually
              have at least one completely unnecessary research rabbit hole open.
              I love travelling slowly, getting to know different cultures and
              rarely pass up a museum.
            </p>
          </div>

          {/* Connect */}
          <div className="flex flex-wrap gap-3 pt-4">
            <a
              href="https://www.linkedin.com/in/maria-jesus-ho/?locale=en-US"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm text-[var(--ink)] shadow-sm transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/MariaJesusHO"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm text-[var(--ink)] shadow-sm transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow"
            >
              GitHub ↗
            </a>
            <a
              href="mailto:redacted@example.invalid"
              className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Aside: portrait + facts */}
        <aside className="space-y-6">
          <ImagePlaceholder label="Portrait / photo of Maria-Jesus" ratio="4 / 5" />
          <dl className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
            {glance.map(([k, v], i) => (
              <div
                key={k}
                className={
                  i > 0 ? "mt-4 border-t border-[var(--line)] pt-4" : ""
                }
              >
                <dt className="text-xs uppercase tracking-[0.2em] text-[var(--faint)]">
                  {k}
                </dt>
                <dd className="mt-1.5 text-[15px] text-[var(--ink)]">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
