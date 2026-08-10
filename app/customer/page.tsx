import PageShell from '@/components/layout/PageShell';
import SectionCard from '@/components/ui/SectionCard';

export default function CustomerPage() {
  return (
    <PageShell
      title="Customer Experience"
      description="Customer-facing pages and account experiences are ready to be built with reusable components and route structure."
    >
      <SectionCard title="Customer UI">
        <p>Placeholder for customer home, categories, search, filters, and account workflows.</p>
      </SectionCard>
    </PageShell>
  );
}
