"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

interface NavBarProps {
  totalFindings: number;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/stories", label: "Top stories" },
  { href: "/bills", label: "Bills in Parliament" },
  { href: "/law", label: "Law in force" },
  { href: "/investigations", label: "Investigations" },
  { href: "/explore", label: "Explore all" },
  { href: "/method", label: "How we did it" },
];

const THEME_EVENT = "uk-law-lint-theme-change";

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  return () => window.removeEventListener(THEME_EVENT, onStoreChange);
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavBar({ totalFindings }: NavBarProps) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("uk-law-lint-theme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="valyu-container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-[var(--ink)] no-underline"
          >
            <span className="valyu-mono inline-flex h-6 w-6 items-center justify-center bg-[var(--plum)] text-[11px] font-medium text-white">
              §
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.02em]">
              AI Review of UK Law
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "whitespace-nowrap border-b-2 border-[var(--plum)] px-2.5 py-2 text-[13.5px] font-semibold text-[var(--plum)]"
                      : "whitespace-nowrap border-b-2 border-transparent px-2.5 py-2 text-[13.5px] font-medium text-[var(--slate)] transition-colors hover:text-[var(--plum)]"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <span className="valyu-mono hidden text-[11px] text-[var(--muted)] md:inline-block xl:hidden">
              {totalFindings} findings
            </span>
            <a
              href="https://github.com/yorkeccak/uk-law-review"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source code and dataset on GitHub"
              title="Open source on GitHub"
              className="valyu-mono inline-flex h-8 items-center gap-1.5 border border-[var(--line)] bg-[var(--paper)] px-2.5 text-[11px] uppercase tracking-[0.06em] text-[var(--slate)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-[14px] w-[14px] shrink-0 fill-current"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
              className="valyu-mono inline-flex h-8 items-center border border-[var(--line)] bg-[var(--paper)] px-2.5 text-[11px] uppercase tracking-[0.06em] text-[var(--slate)] transition-colors hover:border-[var(--plum)] hover:text-[var(--plum)]"
            >
              {theme === "light" ? "Dark" : "Light"}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="valyu-mono inline-flex h-8 items-center border border-[var(--line)] bg-[var(--paper)] px-3 text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] xl:hidden"
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="flex flex-col border-t border-[var(--line)] bg-[var(--paper)] py-2 xl:hidden"
          >
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={
                    active
                      ? "border-b border-[var(--line-soft)] px-2 py-2.5 text-[15px] font-semibold text-[var(--plum)] last:border-b-0"
                      : "border-b border-[var(--line-soft)] px-2 py-2.5 text-[15px] font-medium text-[var(--slate)] hover:text-[var(--plum)] last:border-b-0"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
