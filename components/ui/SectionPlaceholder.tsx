import type { ReactNode } from 'react';

interface SectionPlaceholderProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export default function SectionPlaceholder({ title, description, children }: SectionPlaceholderProps) {
  return (
    <section className="rounded-[2rem] border border-border bg-surface p-6 shadow-2xl shadow-black/20 sm:p-8">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-text sm:text-3xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-textMuted">{description}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
      </div>
    </section>
  );
}
