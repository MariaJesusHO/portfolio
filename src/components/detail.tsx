import Link from "next/link";
import SectionNav, { type NavItem } from "./SectionNav";
import { ArrowLeftIcon, ExternalIcon } from "./ui/icons";
import { MetaGrid } from "./ui/layout";

export type DetailLink = { label: string; href: string };

/**
 * Shared hero for project, case-study and research detail pages: back link
 * to the parent section, eyebrow, title, summary, metadata, external links
 * and an optional note. Sized for orientation, not as a splash screen.
 */
export function DetailHero({
  back,
  eyebrow,
  title,
  summary,
  meta,
  links,
  note,
}: {
  back: { href: string; label: string };
  eyebrow?: React.ReactNode;
  title: string;
  summary: string;
  meta: [string, string][];
  links?: DetailLink[];
  note?: string;
}) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--surface)]">
      <div className="container-page pt-6 pb-10 sm:pt-8 sm:pb-12">
        <Link
          href={back.href}
          className="inline-flex min-h-9 items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
        >
          <ArrowLeftIcon size={15} />
          {back.label}
        </Link>

        <div className="mt-5 max-w-3xl">
          {eyebrow && <div className="mb-3">{eyebrow}</div>}
          <h1 className="t-page">{title}</h1>
          <p className="t-lead mt-4">{summary}</p>
        </div>

        <div className="mt-8 max-w-3xl border-t border-[var(--line)] pt-6">
          <MetaGrid items={meta} />
        </div>

        {links && links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {links.map((link) => {
              const isFile = link.href.endsWith(".pdf");
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    {link.label}
                    {isFile && <span className="t-meta">PDF</span>}
                    <ExternalIcon size={13} className="opacity-70" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        {note && (
          <p className="mt-6 max-w-2xl border-l-2 border-[var(--line-strong)] pl-4 text-sm leading-relaxed text-[var(--muted)]">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}

/** Body layout: sticky in-page nav + reading-width article. */
export function DetailBody({
  nav,
  children,
}: {
  nav: NavItem[];
  children: React.ReactNode;
}) {
  return (
    <div className="container-page flex gap-12 py-12 sm:py-14">
      <SectionNav items={nav} />
      <article className="cs-body reading min-w-0 flex-1 space-y-14">
        {children}
      </article>
    </div>
  );
}
