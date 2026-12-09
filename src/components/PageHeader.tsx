import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro: string;
  aside?: ReactNode;
}

export function PageHeader({ eyebrow, title, intro, aside }: PageHeaderProps) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 sm:py-12">
      <div className="valyu-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[760px]">
            <div className="valyu-eyebrow mb-3">{eyebrow}</div>
            <h1 className="valyu-serif text-[34px] leading-[1.08] tracking-[-0.02em] text-[var(--ink)] sm:text-[44px]">
              {title}
            </h1>
            <p className="mt-3 text-[16.5px] leading-[1.55] text-[var(--body)]">{intro}</p>
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
