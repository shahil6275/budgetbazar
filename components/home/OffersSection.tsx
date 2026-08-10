import SectionCard from '@/components/ui/SectionCard';
import ProductCard from '@/components/ui/ProductCard';
import { useEffect, useState } from 'react';

export default function OffersSection() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/products?featured=1');
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error('Failed to load offers', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <SectionCard title="Exclusive offers" description="Limited-time opportunities to upgrade your everyday essentials.">
      {loading ? (
        <p className="text-sm text-textMuted">Loading offers...</p>
      ) : products.length === 0 ? (
        <p className="text-sm text-textMuted">No offers right now.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </SectionCard>
  );
}
