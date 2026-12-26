'use client';

import { useState } from 'react';
import { Chips } from '@/components/ui';
import { cn } from '@/lib/utils';

const layers = [
  {
    name: 'Screens',
    text: 'AlgoDojo’s home page used to block the browser for 390 ms. I got that down to 37.',
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Flutter'],
  },
  {
    name: 'Server',
    text: 'When two people claim the last item in Tali at the same moment, the bill still adds up to the cent.',
    tags: ['Node.js', 'Express', 'Python', 'FastAPI'],
  },
  {
    name: 'AI',
    text: 'I fine-tuned a legal-BERT for Clause Review, then compared it with five other classifiers.',
    tags: ['PyTorch', 'Hugging Face', 'Claude', 'LangGraph', 'RAG'],
  },
  {
    name: 'Data',
    text: 'The Newspaper takes in 120 to 210 articles a day, and archives each one before it is deleted.',
    tags: ['PostgreSQL', 'MongoDB', 'Elasticsearch', 'Pinecone'],
  },
] as const;

function slab(top: number) {
  const y = (n: number) => (top + n).toFixed(1);
  return {
    left: `56.8,${y(100)} 230.0,${y(200)} 230.0,${y(216)} 56.8,${y(116)}`,
    right: `230.0,${y(200)} 403.2,${y(100)} 403.2,${y(116)} 230.0,${y(216)}`,
    face: `230.0,${y(0)} 403.2,${y(100)} 230.0,${y(200)} 56.8,${y(100)}`,
    motif: `matrix(0.866,.5,-0.866,.5,230,${top})`,
  };
}

const gridRows = [24, 54, 84, 114, 144, 170];

const motifs = [
  <>
    <rect x="18" y="18" width="164" height="26" rx="7" />
    <rect x="18" y="56" width="50" height="126" rx="7" />
    <rect x="80" y="56" width="102" height="56" rx="7" />
    <rect x="80" y="124" width="102" height="58" rx="7" />
  </>,
  <>
    <path d="M36 164H100V100H164M100 164h64M36 100v64" fill="none" strokeWidth="7" />
    {[
      [20, 148],
      [84, 148],
      [148, 148],
      [148, 84],
      [20, 84],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="32" height="32" rx="6" />
    ))}
  </>,
  <>
    <path d="M30 170 90 110 170 170 90 170 170 90 30 170" fill="none" strokeWidth="5" />
    {[
      [30, 170],
      [90, 170],
      [170, 170],
      [90, 110],
      [170, 90],
      [30, 90],
    ].map(([cx, cy]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="13" />
    ))}
  </>,
  <>
    {gridRows.map((y) => (
      <g key={y}>
        <rect x="18" y={y} width="36" height="16" rx="4" />
        <rect x="64" y={y} width="70" height="16" rx="4" />
        <rect x="144" y={y} width="38" height="16" rx="4" />
      </g>
    ))}
  </>,
];

const tops = [26, 138, 250, 362];

export function StackLayers() {
  const [active, setActive] = useState(0);

  return (
    <div className="board layers">
      <svg viewBox="0 0 460 600" role="img" aria-label="Four stacked layers: screens on top, then server, AI and data">
        {[3, 2, 1, 0].map((i) => {
          const s = slab(tops[i]);
          return (
            <g key={i} className={cn('sl', active === i && 'up')} onMouseEnter={() => setActive(i)}>
              <polygon className="s1" points={s.left} />
              <polygon className="s2" points={s.right} />
              <polygon className="s0" points={s.face} />
              <g className="mo" transform={s.motif}>
                {motifs[i]}
              </g>
            </g>
          );
        })}
      </svg>
      <ul className="stack" style={{ gap: 6 }}>
        {layers.map((layer, i) => (
          <li key={layer.name} className={cn('lay', active === i && 'up')} onMouseEnter={() => setActive(i)}>
            <h3 className="d3">{layer.name}</h3>
            <p className="soft">{layer.text}</p>
            <Chips items={layer.tags} />
          </li>
        ))}
      </ul>
    </div>
  );
}
