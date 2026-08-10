'use client';

import { useEffect, useState } from 'react';
import SectionCard from '@/components/ui/SectionCard';
import PageShell from '@/components/layout/PageShell';
import ProductCard from '@/components/ui/ProductCard';
import Link from 'next/link';

interface WishlistProduct {
  id: string;
  product: any;
}

export default function WishlistClient() {
  const [items, setItems] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/wishlist');
      const data = await res.json();
      if (data.items) setItems(data.items);
    } catch (err) {
      console.error('Failed to fetch wishlist', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const remove = async (productId: string) => {
    try {
      await fetch(`/api/wishlist/${productId}`, { method: 'DELETE' });
      await fetchWishlist();
    } catch (err) {
      console.error('Failed to remove', err);
    }
  };

  const moveToCart = async (product: any) => {
    try {
      const variant = product.variants?.[0];
      if (!variant) return;
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId: variant.id, quantity: 1 }),
      });
      await remove(product.id);
      window.location.href = '/cart';
    } catch (err) {
      console.error('Failed to move to cart', err);
    }
  };

  if (loading) {
    return (
      <SectionCard title="Your wishlist">
        <p className="text-sm text-textMuted">Loading your wishlist...</p>
      </SectionCard>
    );
  }

  if (!items || items.length === 0) {
    return (
      <SectionCard title="Your wishlist">
        <div className="py-12 text-center">
          <p className="font-display text-3xl text-text">Your wishlist is empty.</p>
          <p className="mt-3 text-sm text-textMuted">Save items you like for later.</p>
          <Link href="/products" className="mt-6 inline-flex border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Browse products</Link>
        </div>
      </SectionCard>
    );
  }

  return (
    <div className="space-y-6">
      <SectionCard title="Your wishlist">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.id} className="relative">
              <ProductCard product={it.product} />
              <div className="mt-2 flex gap-2">
                <button onClick={() => moveToCart(it.product)} className="text-sm text-primary">Move to cart</button>
                <button onClick={() => remove(it.product.id)} className="text-sm text-textMuted">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
