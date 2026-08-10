import Link from 'next/link';
import CategoryCard from '@/components/ui/CategoryCard';
import type { Category } from '@/lib/types';

interface CategoriesSectionProps {
  categories: Category[];
}

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  const [newArrivals, bestSellers, trending] = categories;

  return (
    <section className="grid gap-8 lg:grid-cols-[0.58fr_1.42fr] lg:gap-12">
      <div className="flex flex-col justify-between py-3 lg:py-8">
        <div>
          <p className="eyebrow">Choose your direction</p>
          <h2 className="mt-5 max-w-md font-display text-5xl leading-[0.9] tracking-[-0.055em] text-text sm:text-6xl">Start with a feeling.</h2>
          <p className="mt-6 max-w-sm text-sm leading-7 text-textMuted">Find what fits your rhythm — the newest drop, the enduring favourite, or something setting the pace.</p>
        </div>
        <Link href="/products" className="mt-9 inline-flex w-fit items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary lg:mt-0">
          See every collection <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:row-span-2"><CategoryCard category={newArrivals} featured /></div>
        <CategoryCard category={bestSellers} />
        <CategoryCard category={trending} />
      </div>
    </section>
  );
}