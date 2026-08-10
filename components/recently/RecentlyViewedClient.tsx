'use client';

import { useEffect, useState } from 'react';
import SectionCard from '@/components/ui/SectionCard';
import ProductCard from '@/components/ui/ProductCard';
import { getRecentlyViewed } from '@/lib/hooks/useRecentlyViewed';

export default function RecentlyViewedClient() {
  const [ids, setIds] = useState<string[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ids = getRecentlyViewed();
    setIds(ids);
  }, []);

  useEffect(() => {
    const load = async () => {
      if (!ids || ids.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch('/api/products/by-ids', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids }),
        });
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [ids]);

  if (loading) return <SectionCard title="Recently viewed"><p className="text-sm text-textMuted">Loading...</p></SectionCard>;
  if (products.length === 0) return <SectionCard title="Recently viewed"><p className="text-sm text-textMuted">No recently viewed items.</p></SectionCard>;

  return (
    <div className="space-y-6">
      <SectionCard title="Recently viewed">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
