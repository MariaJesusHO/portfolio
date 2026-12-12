"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const allLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/case-studies", label: "Professional Work" },
  { href: "/about", label: "About" },
  { href: "/cv", label: "CV" },
];

const mobileLinks = allLinks.filter(
  (l) => l.href === "/projects" || l.href === "/about"
);

export function NavLinks({ mobile }: { mobile?: boolean }) {
  const pathname = usePathname();
  const links = mobile ? mobileLinks : allLinks;

  return (
    <>
      {links.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={
              active
                ? "text-[var(--ink)] font-medium"
                : "text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
            }
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}
