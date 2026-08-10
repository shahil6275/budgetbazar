"use client";

import PageShell from '@/components/layout/PageShell';
import WishlistClient from '@/components/wishlist/WishlistClient';

export default function WishlistPage() {
  return (
    <PageShell title="Wishlist" description="Saved items you liked.">
      <WishlistClient />
    </PageShell>
  );
}
