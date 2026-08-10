import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data/catalog';

export default function HeroShell() {
  const heroProduct = products[0];
  const accentProduct = products[3];

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="page-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:grid-cols-[0.86fr_1.14fr] lg:items-end lg:gap-14 lg:px-10 lg:pb-20 lg:pt-20">
        <div className="relative z-10 max-w-2xl lg:pb-7">
          <p className="eyebrow">The modern essentials edit</p>
          <h1 className="mt-7 font-display text-[clamp(4.1rem,8vw,8rem)] leading-[0.78] tracking-[-0.07em] text-text">
            More taste.<br /><span className="text-primary">Less excess.</span>
          </h1>
          <p className="mt-8 max-w-md text-base leading-7 text-textMuted sm:text-lg sm:leading-8">
            A sharper point of view on everyday pieces — chosen for character, quality, and a price that makes sense.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/products" className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-background transition hover:-translate-y-0.5 hover:bg-accent">
              Shop the edit <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/#the-edit" className="inline-flex rounded-full border border-border bg-surfaceMuted px-6 py-3.5 text-sm font-semibold text-text transition hover:border-primary hover:text-primary">
              Meet the collection
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-7 border-t border-border pt-5 text-xs text-textMuted sm:mt-16">
            <div><p className="font-display text-2xl text-text">06</p><p className="mt-1 uppercase tracking-[0.12em]">considered pieces</p></div>
            <div className="h-8 w-px bg-border" />
            <p className="max-w-[13rem] leading-5">An evolving collection with a clear point of view.</p>
          </div>
        </div>

        <div className="relative min-h-[30rem] sm:min-h-[38rem] lg:min-h-[43rem]">
          <div className="absolute inset-[2%_0_0_6%] bg-primary/8" />
          <div className="absolute inset-y-0 right-[4%] w-[72%] overflow-hidden bg-surface sm:right-[7%] sm:w-[69%]">
            <Image
              src={heroProduct.images[0]}
              alt={heroProduct.name}
              fill
              priority
              sizes="(max-width: 1023px) 88vw, 49vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/5" />
            <Link href={`/product/${heroProduct.slug}`} className="absolute inset-0" aria-label={`View ${heroProduct.name}`} />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">Featured object</p>
                <p className="mt-2 text-lg font-medium text-text sm:text-xl">{heroProduct.name}</p>
              </div>
              <span className="font-display text-3xl text-text">₹{heroProduct.price}</span>
            </div>
          </div>
          <div className="absolute bottom-[7%] left-0 hidden w-[29%] border border-border bg-surface p-3 shadow-2xl shadow-black/30 sm:block">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={accentProduct.images[0]} alt="A detail from the current collection" fill sizes="18vw" className="object-cover" />
            </div>
            <p className="mt-3 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-textMuted">Everyday, elevated</p>
          </div>
          <p className="absolute -right-4 top-[11%] origin-top-right rotate-90 text-[0.63rem] font-bold uppercase tracking-[0.22em] text-textMuted sm:right-0">BudgetBazar / 2026</p>
        </div>
      </div>
    </section>
  );
}
