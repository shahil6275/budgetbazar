'use client';

interface VariantOption { value: string; available: boolean; }
interface VariantSelectorProps { label: string; options: VariantOption[]; selectedValue?: string; onSelect: (value: string) => void; }

export default function VariantSelector({ label, options, selectedValue, onSelect }: VariantSelectorProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="flex w-full items-center justify-between text-[0.68rem] font-bold uppercase tracking-[0.14em] text-textMuted"><span>{label}</span>{selectedValue ? <span className="normal-case tracking-normal text-text">{selectedValue}</span> : null}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button key={option.value} type="button" onClick={() => option.available && onSelect(option.value)} disabled={!option.available} aria-pressed={selectedValue === option.value} className={`min-w-12 border px-3 py-2.5 text-sm transition ${option.available ? selectedValue === option.value ? 'border-primary bg-primary text-background' : 'border-border bg-surfaceMuted text-text hover:border-textMuted' : 'cursor-not-allowed border-border text-textMuted line-through opacity-45'}`}>{option.value}</button>
        ))}
      </div>
    </fieldset>
  );
}
