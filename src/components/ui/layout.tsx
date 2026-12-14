import { ArrowLink } from "./Button";

/* ── Section heading with an aligned section-level action ───────────────── */

export function SectionHeader({
  title,
  id,
  action,
  description,
}: {
  title: string;
  id?: string;
  action?: { href: string; label: string };
  description?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="max-w-2xl">
        <h2 id={id} className="t-h2">
          {title}
        </h2>
        {description && <p className="mt-2 text-[var(--muted)]">{description}</p>}
      </div>
      {action && <ArrowLink href={action.href}>{action.label}</ArrowLink>}
    </div>
  );
}

/* ── Page header for index pages (Projects, Research, Professional Work) ── */

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-page pt-10 pb-8 sm:pt-14 sm:pb-10">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="t-page mt-3 max-w-3xl">{title}</h1>
      {description && <p className="t-lead mt-4 max-w-2xl">{description}</p>}
      {children}
    </header>
  );
}

/* ── Metadata line: values joined by a middle dot ─────────────────────── */

export function MetaLine({
  items,
  className = "",
}: {
  items: (string | undefined | false)[];
  className?: string;
}) {
  const parts = items.filter(Boolean) as string[];
  return (
    <p className={`t-meta ${className}`}>
      {parts.map((p, i) => (
        <span key={p}>
          {i > 0 && (
            <span aria-hidden className="mx-1.5">
              ·
            </span>
          )}
          {p}
        </span>
      ))}
    </p>
  );
}

/* ── Label / value metadata grid (detail-page heroes) ─────────────────── */

export function MetaGrid({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-4 min-[480px]:grid-cols-2 md:grid-cols-3">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="eyebrow !text-[11px]">{k}</dt>
          <dd className="mt-1 text-[15px] leading-snug text-[var(--ink)]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── Static tag list (skills, topics) ─────────────────────────────────── */

export function TagList({
  tags,
  className = "",
  label,
}: {
  tags: string[];
  className?: string;
  /** Accessible name for the list, e.g. "Topics". */
  label?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label={label}>
      {tags.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}
