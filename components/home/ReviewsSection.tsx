import SectionPlaceholder from '@/components/ui/SectionPlaceholder';

export default function ReviewsSection() {
  return (
    <SectionPlaceholder
      title="Trusted by people who know good design"
      description="Real experiences from our growing community."
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="rounded-[1.5rem] border border-border bg-surface p-6 text-text shadow-lg shadow-black/10">
          <p className="text-lg font-semibold">Customer story {index + 1}</p>
          <p className="mt-2 text-sm text-textMuted">A concise highlight of product quality, service, and premium value.</p>
        </div>
      ))}
    </SectionPlaceholder>
  );
}
