import { Metadata } from 'next';
import { FileText } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { Icon } from '@/components/ui/icons';
import { boardsHref } from '@/data/design-boards';
import { StackLayers } from '@/components/about/stack-layers';
import { createMetadata } from '@/lib/metadata';
import { siteConfig } from '@/data/site-config';
import './about.css';

export const metadata: Metadata = createMetadata({
  title: 'About',
  description:
    'Full-stack software engineer and RPI graduate, now at Mommy’s Heart Inc., building production web and mobile applications.',
  path: '/about',
});

const timeline: { when: string; title: string; text: string; boards?: string; now?: boolean }[] = [
  {
    when: '2024 to now',
    title: 'Magic Grid',
    text: 'Open source contributor on a layout library with 3.1K+ stars and 246K+ downloads. I led its React port.',
  },
  {
    when: 'May 2026',
    title: 'Rensselaer Polytechnic Institute',
    text: 'B.S. in Computer Science and IT/Web Sciences, with a minor in Cognitive Science.',
  },
  {
    when: 'Summer 2026',
    title: 'Dandy',
    text: 'Software engineering intern on the Product Lines team. I redesigned the coupons admin, starting from my own mockups and a clickable prototype.',
  },
  {
    when: 'October 2026 to now',
    title: 'Mommy’s Heart Inc.',
    text: 'Software Engineer, AI Systems. I’m building the case management system its staff use, from the design boards to the shipped screens.',
    boards: boardsHref('mommys-heart'),
    now: true,
  },
];

export default function AboutPage() {
  return (
    <div className="pg-about wrap">
      <div className="rule" aria-hidden="true" />
      <div className="intro">
        <div className="stack" style={{ gap: 32 }}>
          <h1 className="d1">
            About <em>Me</em>
          </h1>
          <p className="say">
            Engineer first. <em>Product thinker</em> always.
          </p>
          <div className="row" style={{ gap: 14 }}>
            <a className="btn" href={siteConfig.links.resume}>
              <FileText size={17} aria-hidden="true" />
              Download Resume
            </a>
            <Button href="/contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>
        <div className="stack" style={{ gap: 22 }}>
          <p className="lead">
            I’m a full-stack software engineer who cares deeply about the intersection of engineering rigor and
            product impact. I graduated in May 2026 from Rensselaer Polytechnic Institute with a dual major in
            Computer Science and IT/Web Sciences, plus a minor in Cognitive Science.
          </p>
          <p className="lead">
            I now work at <strong>Mommy’s Heart Inc.</strong> as a Software Engineer, AI Systems, building the system its staff use to manage cases.
            Before that I spent the summer as a software engineering intern at <strong>Dandy</strong> on the Product
            Lines team, where I redesigned the coupons admin from my own mockups and a clickable prototype. I’m
            drawn to environments where engineers own the product surface they touch and shipping matters.
          </p>
          <p className="lead">
            I also help maintain <strong>Magic Grid</strong> and led development of its official React port. I
            believe the best way to grow as an engineer is to build in public and give back to the tools you rely
            on.
          </p>
        </div>
      </div>

      <section className="sec" aria-labelledby="stack-title">
        <h2 id="stack-title" className="d2" style={{ marginBottom: 32 }}>
          The whole <em>stack</em>
        </h2>
        <StackLayers />
      </section>

      <section className="sec" aria-labelledby="time-title">
        <h2 id="time-title" className="d2">
          <em>Timeline</em>
        </h2>
        <ol className="path">
          {timeline.map((stop) => (
            <li key={stop.title} className={stop.now ? 'stop now' : 'stop'}>
              <p className="yr">{stop.when}</p>
              <h3 className="d3">{stop.title}</h3>
              <p className="soft sm">{stop.text}</p>
              {stop.boards && (
                <p className="sm">
                  <Link href={stop.boards} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minHeight: 44, fontWeight: 600, textDecoration: 'none' }}>
                    <Icon name="boards" size={15} />
                    Design boards
                  </Link>
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
