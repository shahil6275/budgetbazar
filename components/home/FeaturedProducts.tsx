import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import type { Product } from '@/lib/types';

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section id="the-edit" className="scroll-mt-28">
      <div className="grid gap-8 border-t border-border pt-8 lg:grid-cols-[0.64fr_1.36fr] lg:gap-12 lg:pt-12">
        <div className="flex flex-col justify-between lg:pb-3">
          <div>
            <p className="eyebrow">The edit</p>
            <h2 className="mt-5 max-w-sm font-display text-5xl leading-[0.9] tracking-[-0.055em] text-text sm:text-6xl">The pieces with presence.</h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-textMuted">A small, confident selection for wearing often and keeping close.</p>
          </div>
          <Link href="/products" className="mt-8 inline-flex w-fit items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary lg:mt-0">
            Shop all pieces <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}