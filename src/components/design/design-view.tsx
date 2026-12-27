import Link from 'next/link';
import { ScanDemo } from '@/components/case-studies/scan-demo';
import { BoardPicker } from '@/components/design/board-picker';
import { BoardFigure, Shot } from '@/components/ui/shot';
import { Icon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import { allIntro, boardProjects, boardsFor, boardsHref, galleries, galleryGroups, type BoardProject, type Gallery, type GalleryCell } from '@/data/design-boards';
import './design.css';

const colourRules = [
  { name: 'Purple', swatch: '#6246C7', means: 'You can act: buttons, links, selected choices' },
  { name: 'Green', swatch: '#28764C', means: 'Done, received, or money in your favour' },
  { name: 'Coral', swatch: '#A12E48', means: 'Someone has to fix or decide something' },
  { name: 'Grey', swatch: '#615A75', means: 'Waiting on someone' },
];

function ProjectTabs({ current }: { current?: BoardProject }) {
  const tabs = [{ slug: undefined, name: 'All' }, ...boardProjects];
  return (
    <nav aria-label="Show boards from" style={{ marginTop: 24 }}>
      <div className="seg">
        {tabs.map((tab) => (
          <Link key={tab.name} href={boardsHref(tab.slug)} replace scroll={false} aria-current={tab.slug === current ? 'page' : undefined}>
            {tab.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}

const CELL_SIZES = { 12: '(max-width: 1240px) 92vw, 1100px', 7: '(max-width: 820px) 92vw, 640px', 6: '(max-width: 820px) 92vw, 640px', 5: '(max-width: 820px) 92vw, 640px', 4: '(max-width: 820px) 92vw, (max-width: 980px) 460px, 380px' } as const;

function GalleryCells({ cells }: { cells: readonly GalleryCell[] }) {
  return (
    <>
      {cells.map((cell) => {
        const phones = cell.pics[0].phone;
        const scrolls = phones && cell.pics.length === 5;
        return (
          <figure key={cell.title} className={`g${cell.span}`}>
            <div
              className={cn('board gbox', phones && `ph n${cell.pics.length}`)}
              {...(scrolls ? { role: 'region', tabIndex: 0, 'aria-label': `${cell.title}, ${cell.pics.length} screens` } : {})}
            >
              {cell.pics.map((pic) => (
                <Shot
                  key={pic.src}
                  src={pic.src}
                  alt={`Design board: ${pic.alt}`}
                  width={pic.width}
                  height={pic.height}
                  phone={pic.phone}
                  sizes={pic.phone ? '(max-width: 820px) 210px, 250px' : CELL_SIZES[cell.span]}
                />
              ))}
            </div>
            <figcaption>
              <h3 className="d3">{cell.title}</h3>
              <p className="soft">{cell.text}</p>
            </figcaption>
          </figure>
        );
      })}
    </>
  );
}

function GallerySection({ gallery }: { gallery: Gallery }) {
  const groups = galleryGroups(gallery);
  const single = groups.length === 1;
  return (
    <section className="sec" {...(single ? { 'aria-labelledby': 'gal-title' } : { 'aria-label': 'Gallery' })}>
      {groups.map((group) => (
        <div key={group.title + group.em} className="chap">
          <h2 id={single ? 'gal-title' : undefined} className="d2" style={{ marginBottom: 36 }}>
            {group.title} <em>{group.em}</em>
          </h2>
          <div className={cn('gal', group.lights && 'lights')}>
            <GalleryCells cells={group.cells} />
          </div>
        </div>
      ))}
      <div className="row" style={{ gap: 10, marginTop: 48 }}>
        {gallery.links.map((link, index) =>
          link.external ? (
            <a key={link.href} href={link.href} className={index ? 'btn s line' : 'btn s'}>
              {link.label} <Icon name="external" size={15} />
            </a>
          ) : (
            <Link key={link.href} href={link.href} className={index ? 'btn s line' : 'btn s'}>
              {link.label} <Icon name="external" size={15} />
            </Link>
          ),
        )}
      </div>
    </section>
  );
}

function ScanSection() {
  return (
    <section className="sec" aria-labelledby="play-title">
      <div className="stack" style={{ gap: 16, marginBottom: 36 }}>
        <h2 id="play-title" className="d2">
          Watch one <em>fix happen</em>
        </h2>
        <p className="lead prose">
          About 11 people left while a Tali scan seemed stuck. Both screens below get the same scan at the same speed.
        </p>
      </div>
      <div className="board" style={{ padding: '40px clamp(16px, 4vw, 56px)' }}>
        <ScanDemo />
      </div>
    </section>
  );
}

function TaliRules() {
  return (
    <section className="sec" aria-labelledby="rules-title">
      <div className="stack" style={{ gap: 16, marginBottom: 32 }}>
        <h2 id="rules-title" className="d2">
          Rules that keep 216 boards <em>in agreement</em>
        </h2>
        <p className="lead prose">
          Tali’s colours each have one job. If a colour already means something, a new screen has to use it that way.
          Coral never marks a normal change, like a new expense, and waiting is never shown as an error.
        </p>
      </div>
      <div className="view">
        <div>
          <table className="t">
            <thead>
              <tr>
                <th scope="col" style={{ width: '32%' }}>
                  Colour
                </th>
                <th scope="col">Means</th>
              </tr>
            </thead>
            <tbody>
              {colourRules.map((rule) => (
                <tr key={rule.name}>
                  <th scope="row">
                    <span className="row" style={{ gap: 12, flexWrap: 'nowrap' }}>
                      <span aria-hidden="true" style={{ width: 28, height: 28, flex: 'none', borderRadius: 8, background: rule.swatch }} />
                      {rule.name}
                    </span>
                  </th>
                  <td>{rule.means}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="board pics">
          <BoardFigure
            label="Design system: status chips"
            src="/images/design/tali-status-chips.webp"
            alt="Tali status chips: Pending acknowledgment in grey, Acknowledged in purple, Nabila got it in green, Needs you in coral, Active in lime and Provisional in grey"
            width={780}
            height={200}
            big
            figureWidth="100%"
            sizes="(max-width: 980px) 90vw, 400px"
          />
        </div>
      </div>
    </section>
  );
}

export function DesignView({ project }: { project?: BoardProject }) {
  const gallery = project ? galleries[project] : undefined;
  const showTali = !project || project === 'tali';
  return (
    <div className="wrap" style={{ paddingTop: 48 }}>
      <h1 className="d1" style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)' }}>
        Boards, and what they <em>turned into</em>
      </h1>
      <p className="lead" style={{ marginTop: 18, maxWidth: '92ch' }}>
        {gallery ? gallery.intro : allIntro}
      </p>
      <p className="prose" style={{ marginTop: 14, maxWidth: '92ch' }}>
        <strong>How I work:</strong> the boards are made in Claude Design under my direction. I write the brief, judge
        every state and decide what changes. Then I build the screens, test them, and change them again when real use
        shows a problem.
      </p>

      <ProjectTabs current={project} />
      <BoardPicker key={project ?? 'all'} boards={boardsFor(project)} />

      {showTali && <ScanSection />}
      {gallery && <GallerySection gallery={gallery} />}
      {showTali && <TaliRules />}
    </div>
  );
}
