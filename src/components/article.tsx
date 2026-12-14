import type { ResearchPiece } from "@/lib/research";
import { DetailHero } from "./detail";

/* ── Hero for a research piece — shared DetailHero keyed to a ResearchPiece */

export function ArticleHero({
  piece,
  meta,
  links,
}: {
  piece: ResearchPiece;
  /** Ordered label/value pairs for the meta grid. */
  meta: [string, string][];
  /** Optional external actions (original PDF, repo…). */
  links?: { label: string; href: string }[];
}) {
  return (
    <DetailHero
      back={{ href: "/research", label: "Research" }}
      eyebrow={
        <p className="label">
          {piece.kind}
          {piece.institution ? ` · ${piece.institution}` : ""}
        </p>
      }
      title={piece.title}
      summary={piece.summary}
      meta={meta}
      links={links}
    />
  );
}

/* ── Data table ────────────────────────────────────────────────────────────
   Renders a captioned, themed table. Cells accept strings or nodes. */

export function DataTable({
  head,
  rows,
  caption,
  /** Right-align every column except the first (typical for numeric tables). */
  numeric = false,
}: {
  head: React.ReactNode[];
  rows: React.ReactNode[][];
  caption?: string;
  numeric?: boolean;
}) {
  const cellAlign = (i: number) =>
    numeric && i > 0 ? "text-right tabular-nums" : "text-left";
  return (
    <figure className="space-y-3">
      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--line)]">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--surface)]">
              {head.map((h, i) => (
                <th
                  key={i}
                  className={`px-4 py-3 font-medium text-[var(--title)] ${cellAlign(
                    i
                  )}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr
                key={r}
                className="border-t border-[var(--line)] align-top"
              >
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={`px-4 py-3 ${
                      c === 0
                        ? "font-medium text-[var(--ink)]"
                        : "text-[var(--muted)]"
                    } ${cellAlign(c)}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="t-meta">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ── Callout / aside note ──────────────────────────────────────────────────*/

export function Callout({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="rounded-r-[var(--radius)] border-l-2 border-[var(--accent)] bg-[var(--surface)] px-5 py-4">
      {label && (
        <p className="label mb-1.5">
          {label}
        </p>
      )}
      <div className="space-y-3 text-[var(--muted)] leading-relaxed">
        {children}
      </div>
    </aside>
  );
}

/* ── Simple bulleted takeaways list ────────────────────────────────────────*/

export function KeyList({
  items,
}: {
  items: { term: string; detail: React.ReactNode }[];
}) {
  return (
    <ul className="space-y-5">
      {items.map((it) => (
        <li key={it.term} className="border-t border-[var(--line)] pt-5">
          <p className="t-h3 !text-lg">
            {it.term}
          </p>
          <p className="mt-2 leading-relaxed text-[var(--muted)]">
            {it.detail}
          </p>
        </li>
      ))}
    </ul>
  );
}
