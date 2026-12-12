import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Academic CV",
  description:
    "Academic CV of Maria-Jesus Huaccha — Systems Engineering student and Product & UX Designer.",
};

// Set to true and place the file at public/cv.docx to enable the download link.
const CV_AVAILABLE = true;

export default function CVPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--faint)]">
        Academic CV
      </p>
      <h1 className="mt-6 font-serif text-4xl tracking-tight sm:text-5xl">
        Maria-Jesus Huaccha
      </h1>
      <p className="mt-4 text-lg text-[var(--muted)]">
        Systems Engineering student · Applied AI · Product & UX Design
      </p>

      <div className="mt-12 space-y-4 text-[var(--muted)]">
        <p>
          My academic CV covers my education in Systems Engineering at UPC,
          international programmes, academic projects in machine learning and
          reinforcement learning, technical skills and professional experience.
        </p>

        {CV_AVAILABLE ? (
          <div className="mt-8">
            <a
              href="/cv.docx"
              download="Maria-Jesus-Huaccha-Academic-CV.docx"
              className="inline-flex rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90"
            >
              Download Academic CV
            </a>
          </div>
        ) : (
          <p className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm">
            The PDF will be available here shortly. In the meantime, please{" "}
            <a
              href="mailto:redacted@example.invalid"
              className="text-[var(--accent)] underline hover:no-underline"
            >
              get in touch by email
            </a>{" "}
            to request a copy.
          </p>
        )}
      </div>

      <div className="mt-12 flex flex-wrap gap-3 text-sm">
        <Link
          href="/about"
          className="rounded-full border border-[var(--line)] px-5 py-2.5 text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
        >
          About me
        </Link>
        <Link
          href="/projects"
          className="rounded-full border border-[var(--line)] px-5 py-2.5 text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}
