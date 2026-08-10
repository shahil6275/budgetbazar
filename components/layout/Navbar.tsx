'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CloseIcon, MenuIcon, SearchIcon, ShoppingCartIcon, UserIcon } from '@/components/ui/icons';

const navItems = [
  { label: 'Shop', href: '/products' },
  { label: 'New arrivals', href: '/products?category=new-arrivals' },
  { label: 'Best sellers', href: '/products?category=best-sellers' },
  { label: 'Our edit', href: '/#the-edit' }
];

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-textMuted transition hover:bg-surface hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {children}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setOpen(false);
    window.addEventListener('resize', closeMenu);
    return () => window.removeEventListener('resize', closeMenu);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.75rem] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-primary/40 bg-primary/10 font-display text-xl leading-none text-primary transition group-hover:border-primary group-hover:bg-primary group-hover:text-background">B</span>
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-text">BudgetBazar</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-textMuted transition hover:text-text">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center border-r border-border pr-2 sm:flex">
            <IconLink href="/products" label="Search products"><SearchIcon /></IconLink>
            <IconLink href="/account" label="Your account"><UserIcon /></IconLink>
          </div>
          <IconLink href="/cart" label="View cart"><ShoppingCartIcon /></IconLink>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-text transition hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className={`overflow-hidden border-t border-border bg-surfaceMuted transition-[max-height,opacity] duration-300 lg:hidden ${open ? 'max-h-[25rem] opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav aria-label="Mobile navigation" className="mx-auto grid max-w-[1440px] gap-1 px-5 py-4 sm:px-8">
          {navItems.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-border py-4 text-sm font-medium text-text last:border-0"
            >
              <span>{item.label}</span>
              <span className="font-display text-2xl text-primary">0{index + 1}</span>
            </Link>
          ))}
          <div className="mt-3 flex gap-2 sm:hidden">
            <IconLink href="/products" label="Search products"><SearchIcon /></IconLink>
            <IconLink href="/account" label="Your account"><UserIcon /></IconLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
