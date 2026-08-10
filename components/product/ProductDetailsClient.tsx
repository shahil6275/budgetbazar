'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Product } from '@/lib/types';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ProductGallery from '@/components/ui/ProductGallery';
import VariantSelector from '@/components/ui/VariantSelector';
import QuantitySelector from '@/components/ui/QuantitySelector';
import SpecificationTable from '@/components/ui/SpecificationTable';
import RelatedProducts from '@/components/ui/RelatedProducts';
import { addRecentlyViewed } from '@/lib/hooks/useRecentlyViewed';

interface ProductDetailsClientProps { product: Product; relatedProducts: Product[]; }
type VariantGroup = { name: string; values: string[]; };

function getVariantGroups(product: Product): VariantGroup[] {
  const groups: Record<string, Set<string>> = {};
  product.variants?.forEach((variant) => Object.entries(variant.options).forEach(([key, value]) => {
    groups[key] = groups[key] || new Set<string>();
    groups[key].add(value);
  }));
  return Object.entries(groups).map(([name, values]) => ({ name, values: Array.from(values) }));
}

function findMatchingVariant(product: Product, selection: Record<string, string>) {
  return product.variants?.find((variant) => Object.entries(variant.options).every(([key, value]) => selection[key] === value));
}

function optionIsAvailable(product: Product, groupName: string, value: string, selection: Record<string, string>) {
  return product.variants?.some((variant) => variant.stock > 0 && Object.entries(variant.options).every(([key, optionValue]) => {
    if (key === groupName) return optionValue === value;
    return !selection[key] || selection[key] === optionValue;
  })) ?? false;
}

const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export default function ProductDetailsClient({ product, relatedProducts }: ProductDetailsClientProps) {
  const variantGroups = useMemo(() => getVariantGroups(product), [product]);
  const [selection, setSelection] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [addedToCart, setAddedToCart] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState('');

  useEffect(() => { addRecentlyViewed(product.id); }, [product.id]);
  useEffect(() => {
    setSelection(Object.fromEntries(variantGroups.map((group) => [group.name, ''])));
    setQuantity(1);
  }, [variantGroups]);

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

  useEffect(() => {
    const loadReviews = async () => {
      setReviewsLoading(true);
      try {
        const res = await fetch(`/api/reviews?productId=${encodeURIComponent(product.id)}`);
        const data = await res.json();
        setReviews(data.reviews || []);
      } catch (err) {
        console.error('Failed to load reviews', err);
      } finally {
        setReviewsLoading(false);
      }
    };
    loadReviews();
  }, [product.id]);

  const selectedVariant = useMemo(() => findMatchingVariant(product, selection), [product, selection]);
  const effectiveStock = selectedVariant?.stock ?? product.stock;
  const price = selectedVariant?.price ?? product.price;
  const selectionComplete = variantGroups.every((group) => Boolean(selection[group.name]));
  const canAddToCart = effectiveStock > 0 && selectionComplete;

  useEffect(() => { setQuantity((current) => Math.max(1, Math.min(current, Math.max(1, effectiveStock)))); }, [effectiveStock]);

  const showFeedback = (message: string) => {
    setFeedback(message);
    window.setTimeout(() => setFeedback(''), 2200);
  };

  const handleAddToCart = async () => {
    if (!selectionComplete) return showFeedback('Choose an option before adding this piece.');
    if (effectiveStock <= 0) return showFeedback('This selection is currently out of stock.');
    try {
      const variant = selectedVariant || product.variants?.[0];
      if (!variant) return;
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId: variant.id, quantity }),
      });
      setAddedToCart(true);
      showFeedback('Added to cart.');
      window.setTimeout(() => setAddedToCart(false), 1200);
    } catch (error) {
      showFeedback('Failed to add to cart. Please try again.');
    }
  };

  const handleBuyNow = async () => {
    if (!selectionComplete) return showFeedback('Choose an option before buying.');
    if (effectiveStock <= 0) return showFeedback('This selection is currently out of stock.');
    try {
      const variant = selectedVariant || product.variants?.[0];
      if (!variant) return;
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId: variant.id, quantity }),
      });
      const data = await res.json();
      if (!res.ok) {
        showFeedback(data.error || 'Failed to start checkout');
        return;
      }
      // Go to checkout with this cart item
      window.location.href = '/checkout';
    } catch (error) {
      showFeedback('Failed to start checkout. Please try again.');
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
      showFeedback(next ? 'Saved for later.' : 'Removed from saved pieces.');
    } catch (error) {
      showFeedback('Failed to update wishlist. Please try again.');
    }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      window.location.href = '/account';
      return;
    }
    try {
      const res = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId: product.id, rating: newRating, comment: newComment }) });
      const data = await res.json();
      if (!res.ok) {
        showFeedback(data.error || 'Failed to post review');
        return;
      }
      setNewComment('');
      setNewRating(5);
      // reload reviews
      const r = await fetch(`/api/reviews?productId=${encodeURIComponent(product.id)}`);
      const rd = await r.json();
      setReviews(rd.reviews || []);
      showFeedback('Thanks for your review');
    } catch (err) {
      showFeedback('Failed to post review');
    }
  };

  const stockLabel = effectiveStock === 0 ? 'Out of stock' : effectiveStock < 5 ? `Only ${effectiveStock} left` : 'Available now';

  return (
    <div className="space-y-8 sm:space-y-10">
      <Breadcrumbs category={product.category} categoryLink={`/products?category=${product.categoryId}`} productName={product.name} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:gap-14">
        <div className="space-y-9">
          <ProductGallery images={product.images} altText={product.name} />
          <section className="max-w-2xl border-t border-border pt-7">
            <p className="eyebrow">The story</p>
            <p className="mt-5 font-display text-3xl leading-[1.02] tracking-[-0.035em] text-text sm:text-4xl">{product.description}</p>
          </section>
          <SpecificationTable specifications={product.specifications} />

          <section className="max-w-2xl border-t border-border pt-7">
            <p className="eyebrow">Reviews</p>
            {reviewsLoading ? (
              <p className="mt-3 text-sm text-textMuted">Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <p className="mt-3 text-sm text-textMuted">No reviews yet. Be the first to review this product.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {reviews.map((r) => (
                  <div key={r.id} className="border-b border-border pb-3">
                    <p className="text-sm font-semibold text-text">{r.user?.name || 'Customer'}</p>
                    <p className="text-xs text-textMuted">★ {r.rating} — {new Date(r.createdAt).toLocaleDateString()}</p>
                    {r.comment && <p className="mt-1 text-sm text-text">{r.comment}</p>}
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={submitReview} className="mt-4 space-y-2">
              <label className="text-xs text-textMuted">Your rating</label>
              <select value={newRating} onChange={(e) => setNewRating(Number(e.target.value))} className="w-24 bg-surface border border-border px-2 py-1">
                <option value={5}>5</option>
                <option value={4}>4</option>
                <option value={3}>3</option>
                <option value={2}>2</option>
                <option value={1}>1</option>
              </select>
              <textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Write your review (optional)" className="w-full min-h-[80px] border border-border bg-surface px-3 py-2 text-sm text-text"></textarea>
              <div className="flex gap-3">
                <button type="submit" className="text-xs font-semibold text-primary">Submit review</button>
                <button type="button" onClick={() => { setNewComment(''); setNewRating(5); }} className="text-xs text-textMuted">Reset</button>
              </div>
            </form>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-border bg-surface p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-primary">{product.category}</p>
              {product.badges?.includes('exclusive') ? <span className="border border-primary/35 px-2 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-primary">Limited</span> : null}
            </div>
            <h1 className="mt-4 font-display text-5xl leading-[0.88] tracking-[-0.055em] text-text sm:text-6xl">{product.name}</h1>
            <div className="mt-6 flex items-end justify-between gap-4 border-b border-border pb-6">
              <div>
                <p className="text-3xl font-medium tracking-[-0.03em] text-primary">{formatPrice(price)}</p>
                {product.compareAtPrice ? <p className="mt-1 text-sm text-textMuted line-through">{formatPrice(product.compareAtPrice)}</p> : null}
              </div>
              <p className="text-right text-sm text-textMuted"><span className="text-primary">★</span> {product.rating.toFixed(1)}<br /><span className="text-xs">{product.reviewCount} reviews</span></p>
            </div>

            <div className="space-y-6 py-6">
              {variantGroups.map((group) => (
                <VariantSelector key={group.name} label={group.name} selectedValue={selection[group.name]} onSelect={(value) => { setSelection((current) => ({ ...current, [group.name]: value })); setFeedback(''); }} options={group.values.map((value) => ({ value, available: optionIsAvailable(product, group.name, value, selection) }))} />
              ))}
              <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
                <span className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-textMuted">Quantity</span>
                <QuantitySelector quantity={quantity} max={Math.max(1, effectiveStock)} onChange={setQuantity} />
              </div>
              <p className={`text-xs font-semibold ${effectiveStock === 0 ? 'text-primary' : effectiveStock < 5 ? 'text-primary' : 'text-success'}`}>{stockLabel}</p>
            </div>

            <div className="border-t border-border pt-6">
              <div className="space-y-2">
                <button type="button" onClick={handleAddToCart} disabled={!canAddToCart} className="w-full bg-primary px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45">{addedToCart ? 'Added to cart' : 'Add to cart'}</button>
                <button type="button" onClick={handleBuyNow} disabled={!canAddToCart} className="w-full border border-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-primary transition hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-50">Buy now</button>
              </div>
              <button type="button" onClick={handleWishlistToggle} aria-pressed={wishlisted} className="mt-3 w-full border border-border px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-text transition hover:border-primary hover:text-primary">{wishlisted ? 'Saved ✓' : 'Save for later'}</button>
              <p aria-live="polite" className="mt-4 min-h-5 text-center text-xs text-textMuted">{feedback}</p>
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-5 text-textMuted">Prices and availability shown from the current database.</p>
        </aside>
      </div>
      {relatedProducts.length ? <RelatedProducts products={relatedProducts} /> : null}
    </div>
  );
}