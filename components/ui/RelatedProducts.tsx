import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import type { Product } from '@/lib/types';

interface RelatedProductsProps { products: Product[]; }

export default function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <section className="border-t border-border pt-10 sm:pt-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="eyebrow">Continue looking</p><h2 className="mt-5 font-display text-4xl leading-none tracking-[-0.045em] text-text sm:text-5xl">More in the edit.</h2></div>
        <Link href="/products" className="inline-flex w-fit border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">See every piece</Link>
      </div>
      <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </section>
  );
}
