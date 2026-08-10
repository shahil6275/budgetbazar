'use client';

import { useEffect, useMemo, useState } from 'react';
import ProductCard from '@/components/ui/ProductCard';
import type { Product } from '@/lib/types';

const sortOptions = [
  { value: 'featured', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Highest rated' }
];

const collectionLabels: Record<string, string> = {
  all: 'All pieces',
  'new-arrivals': 'New arrivals',
  'best-sellers': 'Best sellers',
  trending: 'Trending',
  men: 'Men',
  women: 'Women',
  accessories: 'Accessories'
};

export default function ProductsPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortKey, setSortKey] = useState('featured');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [minRating, setMinRating] = useState<string>('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [brand, setBrand] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState<{ id: string; name: string; slug: string; images?: string[] }[]>([]);
  const [suggestLoading, setSuggestLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const category = new URLSearchParams(window.location.search).get('category');
    const validCategories = new Set(['all', 'new-arrivals', 'best-sellers', 'trending', 'men', 'women', 'accessories']);
    if (category && validCategories.has(category)) setActiveCategory(category);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (activeCategory !== 'all') params.set('category', activeCategory);
        if (query.trim()) params.set('q', query.trim());
        if (minPrice) params.set('minPrice', minPrice);
        if (maxPrice) params.set('maxPrice', maxPrice);
        if (minRating) params.set('minRating', minRating);
        if (onlyAvailable) params.set('available', '1');
        if (brand.trim()) params.set('brand', brand.trim());
        params.set('sort', sortKey);

        const res = await fetch(`/api/products?${params.toString()}`);
        const data = await res.json();
        if (data.products) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [activeCategory, query, sortKey]);

  // Persist search query in URL (debounced)
  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (query.trim()) params.set('q', query.trim()); else params.delete('q');
      const url = params.toString() ? `/products?${params.toString()}` : '/products';
      window.history.replaceState(null, '', url);
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  // Fetch suggestions for autocomplete (debounced)
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setSuggestLoading(false);
      return;
    }
    setSuggestLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products/suggestions?q=${encodeURIComponent(query.trim())}`);
        const data = await res.json();
        setSuggestions(data.suggestions || []);
      } catch (err) {
        console.error('suggestions fetch failed', err);
        setSuggestions([]);
      } finally {
        setSuggestLoading(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [query]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    let result = products;

    if (normalizedQuery) {
      result = result.filter((product) => {
        return [product.name, product.description, product.category].some((value) => value.toLowerCase().includes(normalizedQuery));
      });
    }

    return [...result].sort((a, b) => {
      if (sortKey === 'price-asc') return a.price - b.price;
      if (sortKey === 'price-desc') return b.price - a.price;
      if (sortKey === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, query, sortKey]);

  const selectCategory = (slug: string) => {
    setActiveCategory(slug);
    const nextUrl = slug === 'all' ? '/products' : `/products?category=${slug}`;
    window.history.replaceState(null, '', nextUrl);
  };

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-28 lg:pt-20">
      <header className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow">The collection</p>
          <h1 className="mt-5 font-display text-6xl leading-[0.84] tracking-[-0.06em] text-text sm:text-7xl">Find your<br /><span className="text-primary">next favourite.</span></h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-textMuted">A smaller assortment. A stronger point of view. Explore pieces designed to hold their own in your daily rotation.</p>
        </div>
        <label className="group flex w-full items-center gap-3 border-b border-border pb-3 text-textMuted transition focus-within:border-primary lg:w-[21rem]">
          <span className="text-xl" aria-hidden="true">⌕</span>
          <span className="sr-only">Search products</span>
          <div className="relative w-full">
            <input
              type="search"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setShowSuggestions(true); }}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              onFocus={() => { if (suggestions.length) setShowSuggestions(true); }}
              placeholder="Search the collection"
              className="w-full bg-transparent text-sm text-text outline-none placeholder:text-textMuted"
              aria-autocomplete="list"
              role="combobox"
              aria-expanded={showSuggestions}
            />
            {showSuggestions && (suggestions.length > 0 || suggestLoading) && (
              <ul className="absolute left-0 right-0 z-40 mt-2 max-h-60 overflow-auto rounded border border-border bg-background p-2 shadow-lg">
                {suggestLoading ? (
                  <li className="p-2 text-sm text-textMuted">Loading suggestions...</li>
                ) : suggestions.length === 0 ? (
                  <li className="p-2 text-sm text-textMuted">No suggestions</li>
                ) : (
                  suggestions.map((s) => (
                    <li key={s.id} className="cursor-pointer p-2 text-sm hover:bg-surface" onMouseDown={() => { setQuery(s.name); setShowSuggestions(false); window.location.href = `/product/${s.slug}`; }}>
                      {s.name}
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>
        </label>
      </header>

      <div className="sticky top-[4.75rem] z-30 -mx-5 border-b border-border bg-background/95 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button type="button" onClick={() => selectCategory('all')} className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${activeCategory === 'all' ? 'border-primary bg-primary text-background' : 'border-border bg-surface text-textMuted hover:border-textMuted hover:text-text'}`}>All pieces</button>
            {collectionLabels !== 'all' && Object.entries(collectionLabels).filter(([key]) => key !== 'all').map(([key, label]) => (
              <button key={key} type="button" onClick={() => selectCategory(key)} className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${activeCategory === key ? 'border-primary bg-primary text-background' : 'border-border bg-surface text-textMuted hover:border-textMuted hover:text-text'}`}>
                {label}
              </button>
            ))}
          </div>
          <label className="flex shrink-0 items-center gap-3 text-xs text-textMuted">
            <span className="uppercase tracking-[0.13em]">Sort</span>
            <select value={sortKey} onChange={(event) => setSortKey(event.target.value)} className="cursor-pointer bg-transparent py-1 text-sm text-text outline-none">
              {sortOptions.map((option) => <option key={option.value} value={option.value} className="bg-surface">{option.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      <section className="pt-8 sm:pt-10" aria-labelledby="collection-results">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 id="collection-results" className="font-display text-3xl tracking-[-0.04em] text-text sm:text-4xl">{collectionLabels[activeCategory] ?? 'The collection'}</h2>
          <p className="text-xs uppercase tracking-[0.13em] text-textMuted">{loading ? '...' : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'piece' : 'pieces'}`}</p>
        </div>

        {loading ? (
          <div className="grid min-h-[22rem] place-items-center border border-dashed border-border bg-surface px-6 text-center">
            <p className="text-sm text-textMuted">Loading the collection...</p>
          </div>
        ) : filteredProducts.length ? (
          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="grid min-h-[22rem] place-items-center border border-dashed border-border bg-surface px-6 text-center">
            <div>
            <div className="mt-2 flex gap-4 items-center">
              <div className="flex items-center gap-2">
                <label className="text-xs text-textMuted">Price</label>
                <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min" className="w-20 bg-transparent text-sm text-text outline-none" />
                <span className="text-textMuted">—</span>
                <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max" className="w-20 bg-transparent text-sm text-text outline-none" />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-textMuted">Rating</label>
                <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="bg-transparent text-sm text-text outline-none">
                  <option value="">Any</option>
                  <option value="4">4+</option>
                  <option value="3">3+</option>
                  <option value="2">2+</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-xs text-textMuted"><input type="checkbox" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} /> In stock</label>
              <div className="flex items-center gap-2">
                <label className="text-xs text-textMuted">Brand</label>
                <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Brand" className="w-32 bg-transparent text-sm text-text outline-none" />
              </div>
              <button type="button" onClick={() => { setMinPrice(''); setMaxPrice(''); setMinRating(''); setOnlyAvailable(false); setBrand(''); setQuery(''); selectCategory('all'); }} className="text-sm text-textMuted">Clear filters</button>
            </div>
              <p className="font-display text-4xl text-text">Nothing quite right yet.</p>
              <p className="mt-3 max-w-sm text-sm leading-6 text-textMuted">Try another search or return to the full collection to keep exploring.</p>
              <button type="button" onClick={() => { setQuery(''); selectCategory('all'); }} className="mt-6 border-b border-primary pb-2 text-sm font-semibold text-text transition hover:text-primary">Clear filters</button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}