'use client';

import { useEffect, useRef, useState } from 'react';
import './scan-demo.css';

const END = 13.5;
const STEP = 0.25;
const START_AT = 8;

const ITEMS = [
  { name: 'Burrata', price: '$18.00', at: 2.5 },
  { name: 'Spicy Rigatoni', price: '$34.00', at: 4 },
  { name: 'Caesar Salad', price: '$22.00', at: 5.5 },
  { name: 'Chicken Parmesan', price: '$42.00', at: 7 },
  { name: 'Sparkling Water', price: '$8.00', at: 8.5 },
  { name: 'Tiramisu', price: '$14.00', at: 10 },
] as const;

const OLD_STEPS = ['Found 6 items', 'Finding tax and tip', 'Checking it adds up'] as const;

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ScanDemo() {
  const [t, setT] = useState(START_AT);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => () => clearInterval(timer.current), []);

  function play() {
    clearInterval(timer.current);
    if (prefersReducedMotion()) {
      setRunning(false);
      setT(END);
      return;
    }
    setT(0);
    setRunning(true);
    timer.current = setInterval(() => {
      setT((prev) => {
        const next = prev + STEP;
        if (next >= END) {
          clearInterval(timer.current);
          setRunning(false);
          return END;
        }
        return next;
      });
    }, STEP * 1000);
  }

  const done = t >= END;
  const seen = ITEMS.filter((item) => done || t >= item.at);
  const at = done ? 3 : t < 1.4 ? 0 : 1;
  const title = done ? 'Got it!' : 'Tali is reading your receipt';
  const latest = seen[seen.length - 1];

  return (
    <div className="stack" style={{ gap: 28 }}>
      <div className="row" style={{ gap: '14px 20px' }}>
        <button className="btn" type="button" onClick={play}>
          {running ? 'Start again' : 'Play both screens'}
        </button>
        <p className="soft" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {done ? `Finished at ${END} seconds` : `${Math.floor(t)} seconds into the scan, sample data`}
        </p>
      </div>
      <div className="sd">
        <figure className="stack" style={{ gap: 16 }}>
          <div className="sd-p">
            <p className="sd-t">{title}</p>
            <p className="sd-c">Usually takes a few seconds.</p>
            <ul className="sd-l" style={{ marginTop: 12 }}>
              {OLD_STEPS.map((text, i) => (
                <li key={text}>
                  <span className={i < at ? 'sd-dot ok' : i === at ? 'sd-dot now' : 'sd-dot'} aria-hidden="true" />
                  <span className={i <= at ? undefined : 'sd-dim'}>{i === 0 && at === 0 ? 'Reading the items' : text}</span>
                </li>
              ))}
            </ul>
            <p className="sd-out">Taking too long? Type it in instead</p>
          </div>
          <figcaption>
            <strong>Before.</strong> <span className="soft">Three fixed lines. Once the second one starts, nothing moves until the scan ends.</span>
          </figcaption>
        </figure>
        <figure className="stack" style={{ gap: 16 }}>
          <div className="sd-p">
            <p className="sd-t">{title}</p>
            <p className="sd-w">{done ? 'Everything read' : latest ? `Found ${latest.name}` : 'Looking over your receipt'}</p>
            <p className="sd-c" style={{ marginTop: -10 }}>
              {done ? 'Found 6 items · $138.00 total' : 'Most receipts take about 10 seconds.'}
            </p>
            {seen.length > 0 && (
              <ul className="sd-l">
                {seen.slice(-5).map((item) => (
                  <li key={item.name}>
                    <span className="sd-dot ok" aria-hidden="true" />
                    <span style={{ flexGrow: 1 }}>{item.name}</span>
                    <span style={{ fontWeight: 600 }}>{item.price}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="sd-out">Taking too long? Type it in instead</p>
          </div>
          <figcaption>
            <strong>Shipped.</strong> <span className="soft">Each item appears as Tali reads it, so you can see the scan moving.</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
