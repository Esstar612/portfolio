'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import styles from './home.module.css';

const verbs = ['craft', 'design'] as const;
const STEP_MS = 1600;
const LAST_STEP = 2;

export function RotatingVerb() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setStep((current) => {
        if (current + 1 >= LAST_STEP) window.clearInterval(timer);
        return Math.min(current + 1, LAST_STEP);
      });
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, []);

  const shown = verbs[step % verbs.length];
  return (
    <span key={step} className={cn(step > 0 && styles.enter)}>
      {shown}
    </span>
  );
}
