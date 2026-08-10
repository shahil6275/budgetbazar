'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ProductGalleryProps {
  images: string[];
  altText: string;
}

export default function ProductGallery({ images, altText }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = images.length > 1;
  const previous = () => setActiveIndex((current) => (current - 1 + images.length) % images.length);
  const next = () => setActiveIndex((current) => (current + 1) % images.length);

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden bg-surface">
        <Image src={images[activeIndex]} alt={`${altText}${hasMultipleImages ? `, image ${activeIndex + 1}` : ''}`} width={1200} height={1500} priority className="aspect-[4/5] w-full object-cover" />
        {hasMultipleImages ? (
          <>
            <button type="button" onClick={previous} aria-label="Previous image" className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/85 text-xl text-text backdrop-blur transition hover:bg-primary hover:text-background">‹</button>
            <button type="button" onClick={next} aria-label="Next image" className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/85 text-xl text-text backdrop-blur transition hover:bg-primary hover:text-background">›</button>
          </>
        ) : null}
      </div>
      {hasMultipleImages ? (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button key={image} type="button" aria-label={`Select image ${index + 1}`} onClick={() => setActiveIndex(index)} className={`relative aspect-square w-16 shrink-0 overflow-hidden border ${activeIndex === index ? 'border-primary' : 'border-border hover:border-textMuted'}`}>
              <Image src={image} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
