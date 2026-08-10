import Link from 'next/link';

export default function WhyBudgetBazar() {
  return (
    <section className="border-y border-border py-10 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-14">
        <p className="eyebrow self-start">Why BudgetBazar</p>
        <div>
          <p className="font-display text-4xl leading-[0.95] tracking-[-0.045em] text-text sm:text-5xl">Premium should feel considered, not out of reach.</p>
          <div className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-3">
            <p className="text-sm leading-6 text-textMuted"><span className="block text-[0.68rem] font-bold uppercase tracking-[0.15em] text-text">Curated, not crowded</span><span className="mt-2 block">A focused edit with more intention behind every choice.</span></p>
            <p className="text-sm leading-6 text-textMuted"><span className="block text-[0.68rem] font-bold uppercase tracking-[0.15em] text-text">Clear value</span><span className="mt-2 block">The details that matter, without the unnecessary markup.</span></p>
            <Link href="/products" className="group flex items-end justify-between border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Find your next piece <span className="text-lg transition group-hover:translate-x-1" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
