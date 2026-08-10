import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  children: ReactNode;
}

export default function SectionCard({ title, children }: SectionCardProps) {
  return (
    <section className="rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-black/10">
      <h2 className="mb-4 text-2xl font-semibold text-text">{title}</h2>
      <div className="text-textMuted">{children}</div>
    </section>
  );
}
