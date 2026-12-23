"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, DownloadIcon, MenuIcon } from "./ui/icons";
import type { CvInfo } from "@/lib/cv";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/case-studies", label: "Professional Work" },
  { href: "/about", label: "About" },
];

/** Home matches exactly; sections stay active on nested routes. */
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

function CvLink({ cv, block = false }: { cv: CvInfo; block?: boolean }) {
  return (
    <a
      href={cv.href}
      download={cv.fileName}
      className={`btn btn-primary btn-sm ${block ? "w-full !min-h-11" : ""}`}
      aria-label={`Download CV (PDF, ${cv.sizeLabel})`}
    >
      <DownloadIcon size={15} />
      Download CV
      {block && (
        <span aria-hidden className="font-normal opacity-80">
          PDF · {cv.sizeLabel}
        </span>
      )}
    </a>
  );
}

export default function SiteHeader({ cv }: { cv: CvInfo | null }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  // The menu is tied to the route it was opened on, so navigating closes it.
  const open = openPath === pathname;
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg)]/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[var(--bg)] focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-serif whitespace-nowrap text-[17px] tracking-tight text-[var(--title)]"
        >
          Maria Jesus Huaccha
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex h-10 items-center rounded-md px-3 text-[15px] transition-colors ${
                      active
                        ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent-strong)]"
                        : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span aria-hidden className="mx-2 h-6 w-px bg-[var(--line)]" />
          {cv && <CvLink cv={cv} />}
          <span className="ml-1">
            <ThemeToggle />
          </span>
        </nav>

        {/* Mobile / tablet */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="icon-btn !w-auto gap-2 px-2.5 text-sm font-medium text-[var(--ink)]"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            <span className="max-[359px]:sr-only">Menu</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id={menuId}
          aria-label="Main"
          className="border-t border-[var(--line)] bg-[var(--bg)] lg:hidden"
        >
          <div className="container-page py-3">
            <ul>
              {navLinks.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenPath(null)}
                      className={`flex min-h-12 items-center rounded-md border-l-2 px-3 text-base ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent-strong)]"
                          : "border-transparent text-[var(--ink)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {cv && (
              <div className="mt-3 border-t border-[var(--line)] pt-4 pb-2">
                <CvLink cv={cv} block />
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
