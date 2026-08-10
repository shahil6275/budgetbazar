'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import SectionCard from '@/components/ui/SectionCard';

interface CartItem {
  id: string;
  quantity: number;
  variant: {
    id: string;
    name: string;
    options: Record<string, string>;
    stock: number;
    price: number;
    image: string;
    product: {
      id: string;
      name: string;
      slug: string;
      images: string[];
      category: string;
      categoryId: string;
    };
  };
}

const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      if (data.items) {
        setItems(data.items);
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (variantId: string, quantity: number) => {
    setUpdating(variantId);
    try {
      await fetch(`/api/cart/${variantId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });
      await fetchCart();
    } catch (error) {
      console.error('Failed to update cart:', error);
    } finally {
      setUpdating(null);
    }
  };

  const removeItem = async (variantId: string) => {
    setUpdating(variantId);
    try {
      await fetch(`/api/cart/${variantId}`, { method: 'DELETE' });
      await fetchCart();
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    } finally {
      setUpdating(null);
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);

  return (
    <PageShell title="Cart" description="Your selected pieces, ready for checkout.">
      {loading ? (
        <SectionCard title="Your cart">
          <p className="text-sm text-textMuted">Loading your cart...</p>
        </SectionCard>
      ) : items.length === 0 ? (
        <SectionCard title="Your cart">
          <div className="py-12 text-center">
            <p className="font-display text-3xl text-text">Your cart is empty.</p>
            <p className="mt-3 text-sm text-textMuted">Looks like you haven't added anything yet.</p>
            <Link href="/products" className="mt-6 inline-flex border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Continue shopping</Link>
          </div>
        </SectionCard>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_0.5fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <SectionCard key={item.id} title="">
                <div className="flex gap-4 sm:gap-6">
                  <div className="h-24 w-20 shrink-0 overflow-hidden bg-surface sm:h-32 sm:w-28">
                    <img src={item.variant.image} alt={item.variant.product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-[0.64rem] font-bold uppercase tracking-[0.15em] text-textMuted">{item.variant.product.category}</p>
                      <Link href={`/product/${item.variant.product.slug}`} className="mt-1 block text-base font-medium text-text transition hover:text-primary">{item.variant.product.name}</Link>
                      <p className="mt-1 text-xs text-textMuted">{Object.values(item.variant.options).join(', ')}</p>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))} disabled={updating === item.variant.id || item.quantity <= 1} className="h-8 w-8 rounded-full border border-border text-textMuted transition hover:border-primary hover:text-primary disabled:opacity-50">−</button>
                        <span className="text-sm font-medium text-text">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.variant.id, item.quantity + 1)} disabled={updating === item.variant.id || item.quantity >= item.variant.stock} className="h-8 w-8 rounded-full border border-border text-textMuted transition hover:border-primary hover:text-primary disabled:opacity-50">+</button>
                      </div>
                      <p className="text-sm font-semibold text-text">{formatPrice(item.variant.price * item.quantity)}</p>
                      <button type="button" onClick={() => removeItem(item.variant.id)} disabled={updating === item.variant.id} className="text-xs text-textMuted transition hover:text-primary">Remove</button>
                    </div>
                  </div>
                </div>
              </SectionCard>
            ))}
          </div>
          <div>
            <SectionCard title="Order summary">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-textMuted">Subtotal</span>
                  <span className="text-text">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-textMuted">Shipping</span>
                  <span className="text-text">Calculated at checkout</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between">
                    <span className="text-sm font-semibold text-text">Total</span>
                    <span className="text-sm font-semibold text-primary">{formatPrice(subtotal)}</span>
                  </div>
                </div>
                <Link href="/checkout" className="mt-4 flex w-full items-center justify-center border border-primary bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent">
                  Proceed to checkout
                </Link>
              </div>
            </SectionCard>
          </div>
        </div>
      )}
    </PageShell>
  );
}