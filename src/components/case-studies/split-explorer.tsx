'use client';

import { useId, useState } from 'react';

const scenarios = [
  {
    key: 'tax',
    label: 'Tax by what each person ordered',
    note: 'A $12.25 tax shared in proportion to what each person ordered.',
    total: 1225,
    people: [
      { name: 'Nabila', weight: 4200, basis: '$42.00 of food' },
      { name: 'Priya', weight: 5200, basis: '$52.00 of food' },
      { name: 'Jordan', weight: 2200, basis: '$22.00 of food' },
      { name: 'Sam', weight: 1540, basis: '$15.40 of food' },
    ],
  },
  {
    key: 'even',
    label: '$100 three ways',
    note: 'An even split that does not divide: 10,000 cents across three people.',
    total: 10000,
    people: [
      { name: 'Nabila', weight: 1, basis: 'one share' },
      { name: 'Priya', weight: 1, basis: 'one share' },
      { name: 'Jordan', weight: 1, basis: 'one share' },
    ],
  },
  {
    key: 'tip',
    label: 'A tip split by order size',
    note: 'A $17.12 tip shared across five orders of different sizes.',
    total: 1712,
    people: [
      { name: 'Nabila', weight: 3150, basis: '$31.50 of food' },
      { name: 'Priya', weight: 1875, basis: '$18.75 of food' },
      { name: 'Jordan', weight: 2425, basis: '$24.25 of food' },
      { name: 'Sam', weight: 1100, basis: '$11.00 of food' },
      { name: 'Ade', weight: 2690, basis: '$26.90 of food' },
    ],
  },
] as const;

const usd = (cents: number) => `$${(cents / 100).toFixed(2)}`;

const ZERO = BigInt(0);
const ONE = BigInt(1);

function largestRemainder(total: number, weights: readonly number[]): number[] {
  const sum = weights.reduce((a, b) => a + BigInt(b), ZERO);
  const t = BigInt(total);
  const shares = weights.map((w) => (t * BigInt(w)) / sum);
  let leftover = t - shares.reduce((a, b) => a + b, ZERO);
  const order = weights
    .map((w, index) => ({ index, remainder: (t * BigInt(w)) % sum }))
    .sort((a, b) => (a.remainder === b.remainder ? a.index - b.index : a.remainder > b.remainder ? -1 : 1));
  for (const { index } of order) {
    if (leftover === ZERO) break;
    shares[index] += ONE;
    leftover -= ONE;
  }
  return shares.map(Number);
}

export function SplitExplorer() {
  const [key, setKey] = useState<(typeof scenarios)[number]['key']>('tax');
  const [dollars, setDollars] = useState<string | null>(null);
  const id = useId();
  const scenario = scenarios.find((s) => s.key === key)!;
  const parsed = dollars === null ? scenario.total : Math.round(Number(dollars) * 100);
  const total = Number.isFinite(parsed) && parsed >= 0 && parsed <= 10_000_000 ? parsed : scenario.total;
  const weights = scenario.people.map((p) => p.weight);
  const weightSum = weights.reduce((a, b) => a + b, 0);
  const naive = weights.map((w) => Math.round((total * w) / weightSum));
  const exact = largestRemainder(total, weights);
  const naiveSum = naive.reduce((a, b) => a + b, 0);
  const drift = naiveSum - total;

  return (
    <figure className="rounded-2xl p-5 sm:p-6" style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg-card)' }}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Example">
        {scenarios.map((s) => (
          <button
            key={s.key}
            type="button"
            aria-pressed={s.key === key}
            onClick={() => {
              setKey(s.key);
              setDollars(null);
            }}
            className="rounded-full px-3 py-1.5 text-xs transition-colors"
            style={{
              border: `1px solid ${s.key === key ? 'var(--color-accent)' : 'var(--color-border)'}`,
              color: s.key === key ? 'var(--color-accent)' : 'var(--color-fg-muted)',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-end gap-4">
        <label htmlFor={id} className="text-sm font-semibold text-theme-fg">
          Amount to share
          <span className="mt-1.5 flex items-center gap-1 rounded-xl px-3 py-1.5 font-mono text-lg font-normal focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-theme-accent" style={{ border: '1px solid var(--color-border)' }}>
            $
            <input
              id={id}
              inputMode="decimal"
              value={dollars ?? (scenario.total / 100).toFixed(2)}
              onChange={(e) => setDollars(e.target.value.replace(/[^0-9.]/g, ''))}
              className="w-28 bg-transparent text-theme-fg outline-none"
            />
          </span>
        </label>
        <p className="max-w-sm text-xs leading-relaxed text-theme-fg-muted">{scenario.note}</p>
      </div>

      <div tabIndex={0} className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[440px] text-left text-sm">
          <caption className="sr-only">Each person&rsquo;s share, rounded each on its own versus allocated by Tali</caption>
          <thead>
            <tr className="text-xs uppercase tracking-[0.08em] text-theme-fg-dim">
              <th scope="col" className="pb-2 font-semibold">Person</th>
              <th scope="col" className="pb-2 font-semibold">Share of</th>
              <th scope="col" className="pb-2 text-right font-semibold">Round each</th>
              <th scope="col" className="pb-2 text-right font-semibold text-theme-accent">Tali</th>
            </tr>
          </thead>
          <tbody>
            {scenario.people.map((p, i) => (
              <tr key={p.name} style={{ borderTop: '1px solid var(--color-border)' }}>
                <td className="py-2 text-xs text-theme-fg">{p.name}</td>
                <td className="py-2 text-xs text-theme-fg-muted">{p.basis}</td>
                <td className="py-2 text-right font-mono text-xs text-theme-fg-muted">{usd(naive[i])}</td>
                <td className="py-2 text-right font-mono text-xs text-theme-fg">
                  {usd(exact[i])}
                  {exact[i] !== naive[i] && <span className="ml-1 text-theme-accent">*</span>}
                </td>
              </tr>
            ))}
            <tr style={{ borderTop: '1px solid var(--color-border)' }}>
              <td className="pt-3 text-xs font-semibold text-theme-fg" colSpan={2}>
                Adds up to
              </td>
              <td className="pt-3 text-right font-mono text-xs font-semibold" style={{ color: drift ? 'var(--color-warn)' : 'var(--color-fg)' }}>
                {usd(naiveSum)}
              </td>
              <td className="pt-3 text-right font-mono text-xs font-semibold text-theme-fg">{usd(exact.reduce((a, b) => a + b, 0))}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <figcaption className="mt-5 text-xs leading-relaxed text-theme-fg-muted" aria-live="polite">
        {drift === 0
          ? 'Rounding each share happens to add up here. Try another amount: it usually will not.'
          : `Rounding each share on its own ${drift > 0 ? 'invents' : 'loses'} ${Math.abs(drift)}¢ ${drift > 0 ? 'that nobody paid' : 'that somebody paid'}. `}
        Tali floors every share, then hands the leftover cents to the largest remainders, ties going to the earlier person, in BigInt so nothing is lost to floating point. A star marks a share that differs.
      </figcaption>
    </figure>
  );
}
