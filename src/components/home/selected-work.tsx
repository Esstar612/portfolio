'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Chips } from '@/components/ui/tag';
import { Segmented } from '@/components/ui/segmented';
import { ShipBoard } from '@/components/ui/ship-board';
import { lenses, order, work, type Lens, type WorkItem } from '@/data/home-work';
import Link from 'next/link';
import styles from './home.module.css';

function WorkRow({ item }: { item: WorkItem }) {
  const caseStudy = `/projects/${item.slug}`;
  return (
    <article className={styles.proj}>
      <ShipBoard name={item.name} shipped={item.shipped} board={item.board} className={styles.media} />
      <div className="stack" style={{ gap: 18, alignItems: 'flex-start' }}>
        <span className="yr">2026</span>
        <h3 className="d2">
          <Link href={caseStudy} className={styles.name}>
            {item.name}
          </Link>
        </h3>
        <p className="lead">{item.text}</p>
        <Chips items={item.tags} label={`${item.name} built with`} />
        <div className="row" style={{ gap: 8, marginTop: 12 }}>
          <Button href={item.live} size="sm" icon="external">
            <span className="sr-only">{item.name}: </span>Live app
          </Button>
          <Button href={caseStudy} size="sm" variant="secondary" icon="external">
            <span className="sr-only">{item.name}: </span>Case study
          </Button>
          {item.code && (
            <Button href={item.code} size="sm" variant="secondary" icon="github" iconFirst>
              <span className="sr-only">{item.name}: </span>Code
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  const [lens, setLens] = useState<Lens>('fs');
  return (
    <section className="sec" aria-labelledby="work-title">
      <div className="stack" style={{ gap: 24, marginBottom: 56 }}>
        <h2 id="work-title" className="d2">
          Selected <em>Work</em>
        </h2>
        <div className="row" style={{ gap: '14px 20px' }}>
          <p id="lens-label" className="soft">
            Show first
          </p>
          <Segmented labelledBy="lens-label" value={lens} onChange={setLens} options={lenses} />
        </div>
      </div>
      {order[lens].map((key) => (
        <WorkRow key={key} item={work[key]} />
      ))}
    </section>
  );
}
