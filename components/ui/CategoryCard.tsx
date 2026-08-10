import Image from 'next/image';
import Link from 'next/link';
import type { Category } from '@/lib/types';

interface CategoryCardProps {
  category: Category;
  featured?: boolean;
}

export default function CategoryCard({ category, featured = false }: CategoryCardProps) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className={`group relative isolate block overflow-hidden bg-surface ${featured ? 'min-h-[30rem] sm:min-h-[36rem]' : 'min-h-[20rem] sm:min-h-[23rem]'}`}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes={featured ? '(max-width: 1023px) 100vw, 55vw' : '(max-width: 639px) 100vw, 50vw'}
        className="object-cover transition duration-700 ease-refined group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-8">
        <div>
          <p className="text-[0.63rem] font-bold uppercase tracking-[0.18em] text-primary">Collection</p>
          <h3 className="mt-2 font-display text-4xl leading-none tracking-[-0.045em] text-text sm:text-5xl">{category.name}</h3>
          <p className="mt-3 max-w-xs text-sm leading-6 text-textMuted">{category.description}</p>
        </div>
        <span className="mb-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-text/40 text-xl text-text transition group-hover:border-primary group-hover:bg-primary group-hover:text-background">↗</span>
      </div>
    </Link>
  );
}
