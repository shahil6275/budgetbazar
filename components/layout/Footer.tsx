import Link from 'next/link';

const links = [
  { label: 'Shop all', href: '/products' },
  { label: 'New arrivals', href: '/products?category=new-arrivals' },
  { label: 'Best sellers', href: '/products?category=best-sellers' },
  { label: 'Your account', href: '/account' }
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:px-10 lg:py-16">
        <div className="max-w-xl">
          <p className="eyebrow">BudgetBazar</p>
          <h2 className="mt-5 font-display text-4xl leading-[0.94] tracking-[-0.045em] text-text sm:text-5xl">Premium experience.<br />Smarter prices.</h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-textMuted">A considered destination for pieces with presence, selected to make everyday choices feel more intentional.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:max-w-md sm:justify-self-end">
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-textMuted">Discover</p>
            <div className="mt-5 grid gap-3">
              {links.map((link) => <Link key={link.label} href={link.href} className="text-sm text-text/85 transition hover:text-primary">{link.label}</Link>)}
            </div>
          </div>
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-textMuted">About the edit</p>
            <div className="mt-5 grid gap-3 text-sm text-text/85">
              <Link href="/#the-edit" className="transition hover:text-primary">Our point of view</Link>
              <Link href="/shipping" className="transition hover:text-primary">Shipping</Link>
              <Link href="/customer" className="transition hover:text-primary">Customer experience</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 border-t border-border px-5 py-5 text-[0.68rem] uppercase tracking-[0.13em] text-textMuted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>© 2026 BudgetBazar</p>
        <p>Curated with intention</p>
      </div>
    </footer>
  );
}
