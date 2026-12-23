import { LightboxImage } from "./LightboxImage";
import type { NavItem } from "./SectionNav";
import { DetailBody, DetailHero } from "./detail";
import type { CaseStudy } from "@/lib/case-studies";

/* ── "Coming soon" badge ───────────────────────────────────────────────── */

export function SoonBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-xs font-medium text-[var(--muted)]">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
      Coming soon
    </span>
  );
}

/* ── Hero band ─────────────────────────────────────────────────────────── */

export function CaseHero({
  cs,
  meta,
}: {
  cs: CaseStudy;
  /** Ordered label/value pairs for the meta grid (Timeline, Role, Domain…). */
  meta: [string, string][];
}) {
  return (
    <DetailHero
      back={{ href: "/case-studies", label: "Professional Work" }}
      eyebrow={<p className="label">Case study</p>}
      title={cs.title}
      summary={cs.tagline}
      meta={meta}
      links={cs.links}
      note={cs.confidentialityNote}
    />
  );
}

/* ── Body layout: sticky nav + article ─────────────────────────────────── */

export function CaseBody({
  nav,
  children,
}: {
  nav: NavItem[];
  children: React.ReactNode;
}) {
  return <DetailBody nav={nav}>{children}</DetailBody>;
}

/* ── Section wrapper ───────────────────────────────────────────────────── */

export function Section({
  id,
  tag,
  title,
  children,
}: {
  id: string;
  tag?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        {tag && <p className="label">{tag}</p>}
        <h2 className="t-h2">{title}</h2>
      </div>
      {children}
    </section>
  );
}

/* ── Prose helpers ─────────────────────────────────────────────────────── */

export function Lead({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">{children}</p>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="leading-relaxed text-[var(--muted)]">{children}</p>
  );
}

/* ── Stat cards ────────────────────────────────────────────────────────── */

export function StatCards({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  return (
    <div className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
      {items.map((s) => (
        <div key={s.label} className="bg-[var(--surface)] p-5">
          <p className="t-h2 tabular-nums">{s.value}</p>
          <p className="mt-2 text-sm leading-snug text-[var(--muted)]">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ── Finding label (colored dot by type) ───────────────────────────────── */

const findingTones: Record<string, { dot: string; label: string }> = {
  research: { dot: "bg-sky-500", label: "User research finding" },
  desk: { dot: "bg-sky-500", label: "Desk research & survey finding" },
  testing: { dot: "bg-amber-500", label: "Usability testing finding" },
  interview: { dot: "bg-amber-500", label: "Interview finding" },
  decision: { dot: "bg-emerald-500", label: "Decision with Product Owner" },
  audit: { dot: "bg-emerald-500", label: "Heuristics audit finding" },
};

export type FindingKind = keyof typeof findingTones;

export function Finding({ kind }: { kind: FindingKind }) {
  const tone = findingTones[kind];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--line)] px-2 py-0.5 text-xs font-medium text-[var(--muted)]">
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
      {tone.label}
    </span>
  );
}

/* ── Insight block (feature / decision / heuristic) ────────────────────── */

export function Insight({
  title,
  findings,
  children,
}: {
  title: string;
  findings?: FindingKind[];
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4 border-t border-[var(--line)] pt-6">
      {findings && findings.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {findings.map((k) => (
            <Finding key={k} kind={k} />
          ))}
        </div>
      )}
      <h3 className="t-h3">
        {title}
      </h3>
      {children}
    </div>
  );
}

/* ── Persona card ──────────────────────────────────────────────────────── */

export function PersonaCard({
  name,
  quote,
  children,
}: {
  name: string;
  quote: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card space-y-3 p-5">
      <p className="t-h3 !text-lg">{name}</p>
      <p className="border-l-2 border-[var(--accent)] pl-3 text-sm italic text-[var(--muted)]">
        {quote}
      </p>
      <p className="text-sm leading-relaxed text-[var(--muted)]">{children}</p>
    </div>
  );
}

/* ── Figures ───────────────────────────────────────────────────────────── */

export function FigureRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-4">
      {children}
    </div>
  );
}

export function Figure(props: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  containerClassName?: string;
}) {
  return <LightboxImage {...props} />;
}

/**
 * Slot for an image that will be supplied later. Hidden on the public site so
 * no empty containers render; the label stays in the source as an asset
 * inventory. Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=1 locally to preview slots.
 */
const SHOW_PLACEHOLDERS = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "1";

export function ImagePlaceholder({
  label,
  ratio = "16 / 9",
  className = "",
}: {
  label: string;
  ratio?: string;
  className?: string;
}) {
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <figure className={className}>
      <div
        style={{ aspectRatio: ratio }}
        className="flex items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--line-strong)] bg-[var(--surface)] p-6 text-center"
      >
        <span className="max-w-xs text-xs uppercase tracking-wider text-[var(--faint)]">
          Image placeholder — {label}
        </span>
      </div>
    </figure>
  );
}
