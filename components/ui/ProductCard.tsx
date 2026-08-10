'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { HeartIcon } from '@/components/ui/icons';
import type { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export default function ProductCard({ product }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/session');
        const data = await res.json();
        setIsLoggedIn(!!data.user);
      } catch {
        setIsLoggedIn(false);
      }
    };
    checkAuth();
  }, []);

  const handleAddToCart = async () => {
    if (product.stock === 0) return;
    try {
      const variant = product.variants?.[0];
      if (!variant) return;
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId: variant.id, quantity: 1 }),
      });
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1100);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const handleWishlistToggle = async () => {
    if (!isLoggedIn) {
      window.location.href = '/account';
      return;
    }

    const next = !wishlisted;
    try {
      if (next) {
        await fetch('/api/wishlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId: product.id }),
        });
      } else {
        await fetch(`/api/wishlist/${product.id}`, { method: 'DELETE' });
      }
      setWishlisted(next);
    } catch (error) {
      console.error('Failed to update wishlist:', error);
    }
  };

  const badge = product.badges?.includes('new') ? 'New' : product.badges?.includes('sale') ? `${product.discount ?? 0}% off` : product.badges?.includes('exclusive') ? 'Limited' : null;

  return (
    <article className="group relative min-w-0">
      <div className="relative overflow-hidden bg-surface">
        <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`} className="block">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={800}
            height={1000}
            sizes="(max-width: 639px) 88vw, (max-width: 1023px) 45vw, 30vw"
            className="aspect-[4/5] w-full object-cover transition duration-700 ease-refined group-hover:scale-[1.035]"
          />
        </Link>
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          {badge ? <span className="bg-background/90 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-primary backdrop-blur-sm">{badge}</span> : <span />}
          <button
            type="button"
            onClick={handleWishlistToggle}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`grid h-9 w-9 place-items-center rounded-full backdrop-blur-sm transition ${wishlisted ? 'bg-primary text-background' : 'bg-background/85 text-text hover:bg-text hover:text-background'}`}
          >
            <HeartIcon filled={wishlisted} />
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-text px-4 py-3 text-xs font-bold uppercase tracking-[0.13em] text-background shadow-xl shadow-black/20 transition hover:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {product.stock === 0 ? 'Out of stock' : added ? 'Added to cart' : 'Quick add'}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-4 pt-4">
        <div>
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.15em] text-textMuted">{product.category}</p>
          <Link href={`/product/${product.slug}`} className="mt-1.5 block text-base font-medium text-text transition hover:text-primary">{product.name}</Link>
          <p className="mt-1 text-xs text-textMuted">★ {product.rating.toFixed(1)} <span className="text-textMuted/40">/</span> {product.reviewCount} reviews</p>
        </div>
        <div className="text-right">
          <p className="text-base font-semibold text-text">{formatPrice(product.price)}</p>
          {product.compareAtPrice ? <p className="mt-1 text-xs text-textMuted line-through">{formatPrice(product.compareAtPrice)}</p> : null}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">{added ? `${product.name} added to cart` : ''}</p>
    </article>
  );
}