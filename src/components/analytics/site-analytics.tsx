'use client';

import { Analytics } from '@vercel/analytics/next';
import { isOwner } from '@/components/analytics/owner';

export function SiteAnalytics() {
  return <Analytics beforeSend={(event) => (isOwner() ? null : event)} />;
}
