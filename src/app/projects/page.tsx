import { Metadata } from 'next';
import { RankedWork } from '@/components/work/ranked-work';
import { entries, lenses, order } from '@/components/work/work-entries';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Projects',
  description:
    'Every project, ranked for full-stack, forward deployed, front-end, back-end and AI roles: live apps, case studies and code.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <div className="wrap">
      <div className="rule" aria-hidden="true" />
      <h1 className="d1" style={{ marginTop: 52 }}>
        All <em>Projects</em>
      </h1>
      <RankedWork lenses={lenses} order={order} entries={entries} />
    </div>
  );
}
