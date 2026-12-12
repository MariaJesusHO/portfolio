import type { Metadata } from "next";
import Link from "next/link";
import { research } from "@/lib/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Technical articles and applied studies on reinforcement learning, machine learning, data science and intelligent systems.",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
          Research
        </p>
        <h1 className="mt-6 font-serif text-4xl tracking-tight sm:text-5xl">
          Working through hard problems, in writing.
        </h1>
        <p className="mt-6 text-lg text-[var(--muted)]">
          Technical articles and applied studies — reinforcement learning, data
          science and the engineering of intelligent systems.
        </p>
      </header>

      <ul className="mt-14 divide-y divide-[var(--line)] border-t border-[var(--line)]">
        {research.map((r) => (
          <li key={r.slug}>
            <Link href={`/research/${r.slug}`} className="group block py-8 transition-colors">
              <p className="text-sm text-[var(--faint)] transition-colors group-hover:text-[var(--muted)]">
                {r.kind}
                {r.institution ? ` · ${r.institution}` : ""}
                {r.readingTime ? ` · ${r.readingTime}` : ""}
              </p>
              <h2 className="mt-2 font-serif text-2xl tracking-tight text-[var(--title)] transition-colors group-hover:text-[var(--accent)]">
                {r.title}
              </h2>
              <p className="mt-3 text-[var(--muted)]">{r.summary}</p>
              {r.authors && r.authors.length > 1 && (
                <p className="mt-3 text-sm text-[var(--faint)]">
                  With {r.authors.filter((a) => a !== "Maria-Jesus Huaccha").join(", ")}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-block text-sm font-medium text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
                Read article →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
