'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Chips } from '@/components/ui/tag';
import { Segmented } from '@/components/ui/segmented';
import { BoardFrame, Shot } from '@/components/ui/shot';
import { AskDemo } from '@/components/case-studies/ask-demo';
import { boardsHref } from '@/data/design-boards';
import { lenses, order, work, type Lens, type WorkItem } from '@/data/home-work';
import Link from 'next/link';
import styles from './home.module.css';

function Shots({ item }: { item: WorkItem }) {
  const duo = item.shipped.length > 1;
  return (
    <>
      {item.shipped.map((shot) => (
        <Shot
          key={typeof shot.src === 'string' ? shot.src : shot.src.src}
          {...shot}
          alt={`${item.name}: ${shot.alt}`}
          phone={shot.phone ?? duo}
          sizes={duo ? '(max-width: 980px) 42vw, 270px' : shot.phone ? '(max-width: 980px) 80vw, 300px' : '(max-width: 980px) 100vw, 700px'}
          style={duo ? { width: '46%', maxWidth: 270 } : shot.phone ? { width: '100%', maxWidth: 300 } : { width: '100%' }}
        />
      ))}
    </>
  );
}

function WorkRow({ item }: { item: WorkItem }) {
  const caseStudy = `/projects/${item.slug}`;
  return (
    <article className={styles.proj}>
      <div className={`stack ${styles.media}`} style={{ gap: 20, alignItems: 'center' }}>
        <BoardFrame layout="stage" style={{ width: '100%' }}>
          {item.demo ? <AskDemo /> : <Shots item={item} />}
        </BoardFrame>
        <div className="row" style={{ gap: '10px 18px', justifyContent: 'center' }}>
          {item.boards && (
            <Button href={boardsHref(item.boards)} size="sm" variant="secondary" icon="boards" iconFirst>
              <span className="sr-only">{item.name}: </span>Design boards
            </Button>
          )}
          {item.demo && <p className="soft sm">This one works. Type, then use the arrow keys.</p>}
        </div>
      </div>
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
