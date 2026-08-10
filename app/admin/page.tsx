import PageShell from '@/components/layout/PageShell';
import SectionCard from '@/components/ui/SectionCard';

export default function AdminPage() {
  return (
    <PageShell title="Admin" description="Admin dashboard routes are scaffolded for product, order, shipping, and analytics management.">
      <SectionCard title="Admin Dashboard">
        <p>Placeholder for product management, inventory, coupons, shipping rules, customer support, and analytics.</p>
      </SectionCard>
    </PageShell>
  );
}
