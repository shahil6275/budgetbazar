import Link from 'next/link';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Cart', href: '/cart' },
  { label: 'Account', href: '/account' },
  { label: 'Admin', href: '/admin' }
];

export default function MainNav() {
  return (
    <nav className="mb-8 flex flex-wrap gap-4 text-sm font-semibold uppercase tracking-wide text-textMuted">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-full border border-border px-4 py-2 transition hover:border-primary hover:text-primary"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
