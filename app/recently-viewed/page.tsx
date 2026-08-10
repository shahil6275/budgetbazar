'use client';

import PageShell from '@/components/layout/PageShell';
import RecentlyViewedClient from '@/components/recently/RecentlyViewedClient';

export default function RecentlyViewedPage() {
  return (
    <PageShell title="Recently viewed" description="Items you've viewed recently.">
      <RecentlyViewedClient />
    </PageShell>
  );
}
