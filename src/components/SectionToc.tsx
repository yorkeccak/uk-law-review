"use client";

import { useEffect, useMemo, useState } from "react";

const SECTIONS = [
  { id: "lead-finding", label: "Lead story" },
  { id: "law-in-60s", label: "Law in 60s" },
  { id: "top-findings", label: "Active laws" },
  { id: "live-bills", label: "Live Bills" },
  { id: "how-it-works", label: "How it works" },
  { id: "explorer", label: "Explorer" },
  { id: "statute-book", label: "Statute book" },
  { id: "never-commenced", label: "Uncommenced" },
  { id: "what-happens-next", label: "What happens next" },
  { id: "method", label: "Method & FAQ" },
];

export function SectionToc({ hasAnalytics = true }: { hasAnalytics?: boolean }) {
  const sections = useMemo(
    () => (hasAnalytics ? SECTIONS : SECTIONS.filter((s) => s.id !== "statute-book")),
    [hasAnalytics]
  );

  const [activeId, setActiveId] = useState<string>("lead-finding");

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -65% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="Page sections"
      className="sticky top-[62px] z-40 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur-md"
    >
      <div className="valyu-container">
        <div className="flex items-center gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]">
          <span className="valyu-mono mr-2 hidden shrink-0 text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)] md:inline">
            Jump to
          </span>
          {sections.map((section) => {
            const active = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active ? "true" : undefined}
                className={
                  active
                    ? "valyu-mono shrink-0 border-b-2 border-[var(--plum)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--plum)]"
                    : "valyu-mono shrink-0 border-b-2 border-transparent px-2.5 py-1 text-[11.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                }
              >
                {section.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
