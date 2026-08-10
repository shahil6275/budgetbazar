import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import type { Product } from '@/lib/types';

interface NewArrivalsProps {
  products: Product[];
}

export default function NewArrivals({ products }: NewArrivalsProps) {
  return (
    <section>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Just landed</p>
          <h2 className="mt-5 font-display text-5xl leading-[0.9] tracking-[-0.055em] text-text sm:text-6xl">New energy, same point of view.</h2>
        </div>
        <Link href="/products?category=new-arrivals" className="inline-flex w-fit items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Explore new arrivals <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="mt-9 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}