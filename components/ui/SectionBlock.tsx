import type { ReactNode } from 'react';
import Link from 'next/link';

interface SectionBlockProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  children: ReactNode;
}

export default function SectionBlock({ title, description, actionLabel, actionHref, children }: SectionBlockProps) {
  return (
    <section className="rounded-[2rem] border border-border bg-surface p-6 shadow-2xl shadow-black/20 sm:p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-primary">{title}</p>
          <h2 className="mt-2 text-3xl font-semibold text-text sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-textMuted">{description}</p>
        </div>
        <Link href={actionHref} className="inline-flex items-center rounded-full border border-border bg-surfaceMuted px-5 py-3 text-sm font-semibold text-text transition hover:border-primary hover:text-primary">
          {actionLabel}
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
    </section>
  );
}
