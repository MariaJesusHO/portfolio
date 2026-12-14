import Link from "next/link";
import { ArrowRightIcon, ExternalIcon } from "./icons";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

const isExternal = (href: string) =>
  /^(https?:)?\/\//.test(href) || href.startsWith("mailto:");

/**
 * Link styled as a button. Internal hrefs use next/link; external hrefs open
 * in a new tab and get an "opens in new tab" hint for screen readers.
 * Files (e.g. a PDF) can be downloaded by passing `download`.
 */
export function ButtonLink({
  href,
  children,
  variant = "secondary",
  size = "md",
  icon,
  download,
  className = "",
  "aria-label": ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Leading icon element. */
  icon?: React.ReactNode;
  download?: string | boolean;
  className?: string;
  "aria-label"?: string;
}) {
  const cls = `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`;
  const external = isExternal(href) && !href.startsWith("mailto:");

  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {icon}
        {children}
        {external && (
          <>
            <ExternalIcon size={13} className="opacity-70" />
            <span className="sr-only">(opens in a new tab)</span>
          </>
        )}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {icon}
      {children}
    </Link>
  );
}

/** Text action with a trailing arrow (e.g. "View all projects →"). */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = isExternal(href) && !href.startsWith("mailto:");
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`text-link ${className}`}
      >
        {children}
        <ExternalIcon size={13} />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={`text-link ${className}`}>
      {children}
      <ArrowRightIcon size={15} />
    </Link>
  );
}

/**
 * Visual-only action label inside a linked block (card / row). The block's
 * title carries the real link; this keeps the action always visible without
 * adding a second, nested interactive element.
 */
export function ActionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span aria-hidden className="text-link linked-action">
      {children}
      <ArrowRightIcon size={15} />
    </span>
  );
}
