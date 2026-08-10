import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data/catalog';

export default function EditorialSection() {
  const watch = products[4];

  return (
    <section className="relative overflow-hidden bg-surface text-text">
      <div className="grid lg:grid-cols-[1fr_1fr]">
        <div className="relative min-h-[24rem] sm:min-h-[33rem]">
          <Image src={watch.images[0]} alt={watch.name} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex min-h-[24rem] flex-col justify-between p-7 sm:min-h-[33rem] sm:p-10 lg:p-14">
          <div>
            <p className="flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.17em] text-primary"><span className="h-px w-7 bg-current" />Objects of attention</p>
            <h2 className="mt-7 max-w-md font-display text-5xl leading-[0.87] tracking-[-0.055em] sm:text-6xl">Useful things, made memorable.</h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-textMuted">The best essentials never need to shout. They earn their place through a considered line, a material you want to touch, and the way they improve an ordinary day.</p>
          </div>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-t border-border pt-5">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-textMuted">From the collection</p>
              <p className="mt-1 text-lg font-medium">{watch.name}</p>
            </div>
            <Link href={`/product/${watch.slug}`} className="inline-flex items-center gap-3 border-b border-primary pb-2 text-sm font-semibold transition hover:text-primary">See the details <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
