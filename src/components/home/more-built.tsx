import Link from 'next/link';
import { Card } from '@/components/ui/project-card';
import { Icon } from '@/components/ui/icons';

export function MoreBuilt() {
  return (
    <section className="sec" aria-labelledby="more-title" style={{ paddingTop: 56 }}>
      <div className="row" style={{ justifyContent: 'space-between', gap: '12px 32px', marginBottom: 36 }}>
        <h2 id="more-title" className="d2">
          More things <em>I’ve built</em>
        </h2>
        <Link href="/projects" className="row" style={{ gap: 7, padding: '10px 0', textDecoration: 'none', fontWeight: 600 }}>
          All projects <Icon name="arrow" size={16} />
        </Link>
      </div>
      <div className="cards three">
        <Card
          title="Mommy’s Heart Inc."
          year="2026 to now"
          description="Building the case management system its staff use, from the design boards to the shipped screens."
          image={{
            src: '/images/design/mommys-heart-summary-review.webp',
            alt: 'Board: a case summary marked pending professional review, each point tagged with the staff note it came from',
            width: 800,
            height: 690,
          }}
          imageSizes="(max-width: 980px) 100vw, 400px"
          links={[{ label: 'See the boards', href: '/design#mommys-heart', icon: 'external' }]}
        />
        <Card
          title="Favorite Places"
          href="/projects/favorite-places"
          year="2026"
          description="Save the places you love, then ask a tool-calling agent to plan an outing from them."
          tags={['Flutter', 'LangGraph', 'FastAPI']}
          image={{ src: '/images/projects/favorite-places/v2-cover.jpg', alt: 'Favorite Places: a planned outing on three phones', width: 3200, height: 1800 }}
          imageSizes="(max-width: 980px) 100vw, 400px"
          links={[
            { label: 'Live app', href: 'https://favorite-places-app-94adb.web.app', icon: 'external' },
            { label: 'Case study', href: '/projects/favorite-places', icon: 'external' },
          ]}
        />
        <Card
          title="Magic Grid"
          href="/projects/magic-grid"
          year="2024"
          description="Open source layout library with 3.1K+ stars and 246K+ downloads. I help maintain it and led its React port."
          tags={['JavaScript', 'React', 'npm']}
          image={{ src: '/images/home/magic-grid.webp', alt: 'Blocks of different heights packed into a tidy grid', width: 1200, height: 675 }}
          imageSizes="(max-width: 980px) 100vw, 400px"
          links={[
            { label: 'Code', href: 'https://github.com/e-oj/Magic-Grid', icon: 'github', iconFirst: true },
            { label: 'Case study', href: '/projects/magic-grid', icon: 'external' },
          ]}
        />
      </div>
    </section>
  );
}
