import type { Metadata } from 'next';
import { DesignView } from '@/components/design/design-view';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Design boards',
  description:
    'Design boards made in Claude Design under my direction for Tali, AlgoDojo, Favorite Places, The Newspaper, Clause Review and Mommy’s Heart, and the shipped screens they became.',
  path: '/design',
});

export default function DesignPage() {
  return <DesignView />;
}
