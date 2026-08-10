import Link from 'next/link';

interface BreadcrumbsProps {
  category: string;
  categoryLink: string;
  productName: string;
}

export default function Breadcrumbs({ category, categoryLink, productName }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="overflow-x-auto text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-textMuted">
      <ol className="flex min-w-max items-center gap-2.5">
        <li><Link href="/" className="transition hover:text-primary">Home</Link></li>
        <li aria-hidden="true" className="text-textMuted/40">/</li>
        <li><Link href="/products" className="transition hover:text-primary">Shop</Link></li>
        <li aria-hidden="true" className="text-textMuted/40">/</li>
        <li><Link href={categoryLink} className="transition hover:text-primary">{category}</Link></li>
        <li aria-hidden="true" className="text-textMuted/40">/</li>
        <li aria-current="page" className="max-w-[10rem] truncate text-text sm:max-w-none">{productName}</li>
      </ol>
    </nav>
  );
}
