'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { isOwner } from '@/components/analytics/owner';

export interface TrackedLink {
  prefix: string;
  project: string;
  kind: 'Live app opened' | 'Android app opened' | 'Code opened';
}

const CLICKABLE = 'a, button, summary, [role="button"], [data-track]';
const MAX_LABEL = 60;

function labelOf(el: HTMLElement): string {
  const text = el.dataset.track ?? el.getAttribute('aria-label') ?? el.textContent ?? '';
  return text.replace(/\s+/g, ' ').trim().slice(0, MAX_LABEL) || el.tagName.toLowerCase();
}

function matchLink(href: string, links: TrackedLink[]): TrackedLink | undefined {
  return links
    .filter((link) => href.startsWith(link.prefix))
    .sort((a, b) => b.prefix.length - a.prefix.length)[0];
}

export function ClickTracker({ links }: { links: TrackedLink[] }) {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const el = (event.target as Element | null)?.closest<HTMLElement>(CLICKABLE);
      if (!el || isOwner()) return;
      const from = window.location.pathname;
      const label = labelOf(el);

      if (el instanceof HTMLAnchorElement && el.href) {
        const url = new URL(el.href, window.location.href);
        const known = matchLink(url.href, links);
        if (known) {
          track(known.kind, { project: known.project, from });
        } else if (url.protocol === 'mailto:') {
          track('Email link clicked', { from });
        } else if (url.origin !== window.location.origin) {
          track('External link clicked', { to: `${url.host}${url.pathname}`.slice(0, MAX_LABEL), from });
        } else {
          track('Link clicked', { label: `${label} → ${url.pathname}`.slice(0, MAX_LABEL * 2), from });
        }
        return;
      }

      track('Button clicked', { label, from });
    }

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [links]);

  return null;
}
