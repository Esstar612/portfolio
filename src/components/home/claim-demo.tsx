'use client';

import { useId, useState } from 'react';
import { Bricolage_Grotesque, Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import styles from './claim-demo.module.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: '800', preload: false, variable: '--claim-display' });
const body = Inter({ subsets: ['latin'], preload: false, variable: '--claim-body' });

const menu = [
  ['Burrata', 1800],
  ['Spicy Rigatoni', 3400],
  ['Caesar Salad', 2200],
  ['Chicken Parmesan', 4200],
  ['Sparkling Water', 800],
  ['Tiramisu', 1400],
] as const;

const TAX = 1225;
const TIP = 2760;
const FOOD = menu.reduce((sum, [, cents]) => sum + cents, 0);
const BILL = FOOD + TAX + TIP;

const rowNotes: Record<number, string> = {
  0: 'Whole row is the target, 58 px',
  3: 'Tick, colour and word, never colour alone',
};

function usd(cents: number) {
  return `$${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, '0')}`;
}

function shareOf(pot: number, mine: number) {
  const others = FOOD - mine;
  const a = Math.floor((pot * mine) / FOOD);
  const b = Math.floor((pot * others) / FOOD);
  const leftover = pot - a - b;
  return a + (leftover > 0 && (pot * mine) % FOOD >= (pot * others) % FOOD ? 1 : 0);
}

export function ClaimDemo({ notes = false }: { notes?: boolean }) {
  const titleId = useId();
  const [claimed, setClaimed] = useState<readonly boolean[]>(() => menu.map((_, i) => i === 3));

  const food = menu.reduce((sum, [, cents], i) => sum + (claimed[i] ? cents : 0), 0);
  const tax = shareOf(TAX, food);
  const tip = shareOf(TIP, food);
  const mine = food + tax + tip;

  const toggle = (index: number) => setClaimed((prev) => prev.map((on, i) => (i === index ? !on : on)));

  return (
    <div role="group" aria-labelledby={titleId} className={cn(styles.screen, notes && styles.notes, display.variable, body.variable)}>
      <p className={styles.sub}>Dinner at Trattoria Lucia, Nabila paid</p>
      <div className={styles.head}>
        <p id={titleId} className={styles.title}>Tap what you had</p>
        {notes && <span className={styles.tag}>Bricolage 800, 28 px</span>}
      </div>
      <ul className={styles.list} aria-label="Items on the bill">
        {menu.map(([name, cents], i) => (
          <li key={name}>
            <label className={styles.row}>
              <input type="checkbox" checked={claimed[i]} onChange={() => toggle(i)} />
              <span className={styles.item}>
                <span className={styles.name}>{name}</span>
                <span className={styles.note}>{claimed[i] ? 'Yours' : 'Tap to claim'}</span>
              </span>
              <span className={styles.price}>{usd(cents)}</span>
              {notes && rowNotes[i] && <span className={styles.tag}>{rowNotes[i]}</span>}
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.total}>
        <div className={styles.owe} aria-live="polite">
          <span>
            <span className={styles.oweLabel}>You owe Nabila</span>
            <span className={styles.parts}>
              {food ? `Food ${usd(food)}, tax ${usd(tax)}, tip ${usd(tip)}` : 'Nothing claimed yet'}
            </span>
          </span>
          <span className={styles.amount}>{usd(mine)}</span>
        </div>
        <p className={styles.rest}>
          Everyone else {usd(BILL - mine)}. Together: {usd(BILL)}, the exact bill.
        </p>
        {notes && <span className={styles.tag}>Total is announced, not just shown</span>}
      </div>
    </div>
  );
}
