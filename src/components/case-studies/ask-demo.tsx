'use client';

import { useEffect, useId, useRef, useState } from 'react';
import './ask-demo.css';

const HEADLINES = [
  { title: 'Bessent Settled Tax Issue That Had Put Him at Odds With I.R.S.', source: 'The New York Times' },
  { title: 'HMRC urged to scrutinise tax implications of Man City case', source: 'BBC News' },
  { title: 'Vape tax comes into effect - but prices won’t rise yet', source: 'BBC News' },
  { title: 'What is the Budget and what could be in it?', source: 'BBC News' },
] as const;

interface Row {
  title: string;
  sub: string;
  kind: 'ask' | 'story';
}

interface Result {
  title: string;
  body: string;
  note: string;
}

function rowsFor(query: string): Row[] {
  const q = query.trim();
  if (!q) return [];
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  const stories = HEADLINES.filter((h) => words.some((w) => h.title.toLowerCase().includes(w)));
  return [
    { title: `Ask: “${q}”`, sub: 'Get a summary answer, with the articles it came from', kind: 'ask' },
    ...stories.map((h) => ({ title: h.title, sub: h.source, kind: 'story' as const })),
  ];
}

function resultFor(row: Row, query: string): Result {
  const q = query.trim();
  if (row.kind === 'story') return { title: row.title, body: 'The live site opens this article at its publisher.', note: row.sub };
  if (/bessent|tax|irs|i\.r\.s/i.test(q)) {
    return {
      title: q,
      body: 'The coverage doesn’t say what the tax issue was. It reports that Bessent settled an issue that had put him at odds with the I.R.S., the agency he now oversees. [1]',
      note: 'Related stories: 1. Before the relevance cutoff, this answer listed seven more that had nothing to do with it.',
    };
  }
  return {
    title: q,
    body: 'This copy only knows one sample question. The live site answers from a year of coverage, or says plainly that it can’t.',
    note: 'Try “tax”.',
  };
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
}

export function AskDemo() {
  const uid = useId().replace(/:/g, '');
  const inputId = `ask-${uid}`;
  const listId = `ask-${uid}-list`;
  const optionId = (i: number) => `ask-${uid}-opt-${i}`;
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('tax');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
      event.preventDefault();
      input.current?.focus();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const rows = rowsFor(query);
  const expanded = open && rows.length > 0;
  const at = Math.min(active, rows.length - 1);

  function choose(i: number) {
    const row = rows[i];
    if (!row) return;
    setResult(resultFor(row, query));
    setOpen(false);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!rows.length) return;
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive(expanded ? (at + step + rows.length) % rows.length : step > 0 ? 0 : rows.length - 1);
      setOpen(true);
    } else if (event.key === 'Escape' && expanded) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      choose(expanded ? at : 0);
    }
  }

  const hears = expanded
    ? `${rows[at].title}, ${rows[at].sub}. ${at + 1} of ${rows.length}.`
    : result
      ? `${result.title}. ${result.body.replace('[1]', 'Source 1.')}`
      : 'Search headlines or ask a question, edit, has pop-up list.';

  return (
    <div className="ask">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          choose(expanded ? at : 0);
        }}
      >
        <label htmlFor={inputId} className="ask-label">
          Search headlines or ask a question
        </label>
        <div className="ask-in">
          <input
            ref={input}
            id={inputId}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={expanded}
            aria-controls={listId}
            aria-activedescendant={expanded ? optionId(at) : undefined}
            aria-keyshortcuts="/"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              setOpen(true);
              setResult(null);
            }}
            onFocus={() => {
              if (!result) setOpen(true);
            }}
            onKeyDown={onKeyDown}
          />
          <kbd className="ask-key" aria-hidden="true">
            /
          </kbd>
          <button type="submit">Ask</button>
        </div>
      </form>
      <ul id={listId} className="ask-list" role="listbox" aria-label="Ask, or jump to an article" hidden={!expanded}>
        {expanded &&
          rows.map((row, i) => (
            <li
              key={row.title}
              id={optionId(i)}
              role="option"
              aria-selected={i === at}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className={row.kind === 'story' ? 'ask-t serif' : 'ask-t'}>{row.title}</span>
              <span className="ask-s">{row.sub}</span>
            </li>
          ))}
      </ul>
      {result && (
        <div className="ask-res">
          <p className="ask-res-t">{result.title}</p>
          <p className="ask-res-b">{result.body}</p>
          <p className="ask-s" style={{ marginTop: 10 }}>
            {result.note}
          </p>
        </div>
      )}
      <p className="hear">
        <strong>A screen reader hears:</strong> <span>{hears}</span>
      </p>
      <p className="ask-s" style={{ marginTop: 10 }}>
        Sample data only. This copy never calls the live site.
      </p>
    </div>
  );
}
