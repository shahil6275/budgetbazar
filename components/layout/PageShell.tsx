import type { ReactNode } from 'react';

interface PageShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function PageShell({ title, description, children }: PageShellProps) {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <header className="mb-12 max-w-3xl">
        <p className="eyebrow">BudgetBazar</p>
        <h1 className="mt-5 font-display text-5xl leading-[0.92] tracking-[-0.05em] text-text sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-textMuted">{description}</p>
      </header>
      <div className="space-y-6">{children}</div>
    </main>
  );
}
