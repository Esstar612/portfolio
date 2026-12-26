'use client';

import { useState } from 'react';
import { Card, Segmented, type CardVariant } from '@/components/ui';
import type { Lens, WorkEntry } from './work-entries';

function variantAt(index: number): CardVariant {
  if (index === 0) return 'lead';
  return index < 5 ? 'default' : 'small';
}

const sizesFor: Record<CardVariant, string> = {
  lead: '(max-width: 980px) 100vw, 700px',
  default: '(max-width: 980px) 100vw, 600px',
  small: '(max-width: 980px) 100vw, 400px',
};

interface RankedWorkProps {
  lenses: readonly { value: Lens; label: string }[];
  order: Record<Lens, readonly string[]>;
  entries: Record<string, WorkEntry>;
}

export function RankedWork({ lenses, order, entries }: RankedWorkProps) {
  const [lens, setLens] = useState<Lens>('fs');

  return (
    <>
      <div className="row" style={{ gap: '14px 22px', margin: '32px 0 40px' }}>
        <p className="soft" id="rank-label">
          Show first
        </p>
        <Segmented options={lenses} value={lens} onChange={setLens} labelledBy="rank-label" />
      </div>
      <div className="cards rank">
        {order[lens].map((slug, index) => {
          const entry = entries[slug];
          const variant = variantAt(index);
          return (
            <Card
              key={slug}
              title={entry.title}
              href={entry.href}
              year={entry.year}
              description={entry.description}
              tags={variant === 'small' ? entry.tags.slice(0, 3) : entry.tags}
              image={entry.image}
              links={entry.links}
              headingAs="h2"
              variant={variant}
              imageSizes={sizesFor[variant]}
              priority={index === 0}
            />
          );
        })}
      </div>
    </>
  );
}
