import type { ProductSpecifications } from '@/lib/types';

interface SpecificationTableProps { specifications?: ProductSpecifications; }

export default function SpecificationTable({ specifications }: SpecificationTableProps) {
  if (!specifications || Object.keys(specifications).length === 0) return null;
  return (
    <section className="border-t border-border pt-7">
      <p className="eyebrow">The details</p>
      <dl className="mt-6 divide-y divide-border border-y border-border">
        {Object.entries(specifications).map(([key, value]) => (
          <div key={key} className="grid grid-cols-[0.7fr_1.3fr] gap-4 py-4 text-sm sm:grid-cols-2"><dt className="text-textMuted">{key}</dt><dd className="text-text">{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}
