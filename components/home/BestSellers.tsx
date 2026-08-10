import ProductCard from '@/components/ui/ProductCard';
import SectionBlock from '@/components/ui/SectionBlock';
import type { Product } from '@/lib/types';

interface BestSellersProps {
  products: Product[];
}

export default function BestSellers({ products }: BestSellersProps) {
  return (
    <SectionBlock
      title="The products everyone wants"
      description="Proven favorites with a reputation for standing out."
      actionLabel="View all"
      actionHref="/products"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </SectionBlock>
  );
}