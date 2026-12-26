import type { Metadata } from 'next';
import Link from 'next/link';
import { ScanDemo } from '@/components/case-studies/scan-demo';
import { BoardPicker } from '@/components/design/board-picker';
import { BoardFigure } from '@/components/ui/shot';
import { designBoards, mommysHeartBoards } from '@/data/design-boards';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Design',
  description:
    'Design boards made in Claude Design under my direction, and the shipped screens they became, with the problem each one solved.',
  path: '/design',
});

const colourRules = [
  { name: 'Purple', swatch: '#6246C7', means: 'You can act: buttons, links, selected choices' },
  { name: 'Green', swatch: '#28764C', means: 'Done, received, or money in your favour' },
  { name: 'Coral', swatch: '#A12E48', means: 'Someone has to fix or decide something' },
  { name: 'Grey', swatch: '#615A75', means: 'Waiting on someone' },
];

export default function DesignPage() {
  return (
    <div className="wrap" style={{ paddingTop: 48 }}>
      <h1 className="d1" style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)' }}>
        Boards, and what they <em>turned into</em>
      </h1>
      <p className="lead" style={{ marginTop: 18, maxWidth: '92ch' }}>
        Tali has 216 boards and AlgoDojo has 142, many of them states people rarely see. Here are {designBoards.length}, each with
        the problem it solved, what changed on the way to a real person’s screen, and a link to the live app.
      </p>
      <p className="prose" style={{ marginTop: 14, maxWidth: '92ch' }}>
        <strong>How I work:</strong> the boards are made in Claude Design under my direction. I write the brief, judge
        every state and decide what changes. Then I build the screens, test them, and change them again when real use
        shows a problem.
      </p>

      <BoardPicker boards={designBoards} />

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

      <section id="mommys-heart" className="sec" aria-labelledby="mommys-heart-title">
        <div className="stack" style={{ gap: 16 }}>
          <p className="yr">2026 to now · work in progress</p>
          <h2 id="mommys-heart-title" className="d2">
            Mommy’s Heart <em>case pages</em>
          </h2>
          <p className="lead prose">
            At Mommy’s Heart Inc. I’m building the case management system its staff use. These are design boards for
            its case pages, made in Claude Design under my direction. They are designs, not shipped screens,
            and every name in them is fictional sample data.
          </p>
          <p>
            <Link href="/about" className="row" style={{ gap: 7, minHeight: 44, display: 'inline-flex' }}>
              More about my work at Mommy’s Heart
            </Link>
          </p>
        </div>
        <div
          className="board pics"
          style={{
            marginTop: 28,
            padding: 'clamp(16px, 3vw, 36px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))',
            gap: 28,
            alignItems: 'start',
          }}
        >
          {mommysHeartBoards.map((board) => (
            <BoardFigure
              key={board.src}
              label={board.label}
              caption={board.caption}
              src={board.src}
              alt={board.alt}
              width={board.width}
              height={board.height}
              figureWidth="100%"
              sizes="(max-width: 980px) 90vw, 560px"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
