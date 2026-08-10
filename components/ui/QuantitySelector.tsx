'use client';

interface QuantitySelectorProps {
  quantity: number;
  max: number;
  onChange: (quantity: number) => void;
}

export default function QuantitySelector({ quantity, max, onChange }: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center border border-border bg-surfaceMuted">
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(Math.max(1, quantity - 1))} disabled={quantity <= 1} className="grid h-11 w-11 place-items-center text-lg text-text transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35">−</button>
      <span className="grid h-11 min-w-11 place-items-center border-x border-border text-sm font-semibold text-text">{quantity}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(Math.min(max, quantity + 1))} disabled={quantity >= max} className="grid h-11 w-11 place-items-center text-lg text-text transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35">+</button>
    </div>
  );
}
