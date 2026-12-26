import { BoardFigure, BoardFrame, NoteTag, ShipBoard } from '@/components/ui';
import { CaseHeader, CaseShell, Facts, Fold, Folds, MetricTable, Part, Piece, Prose, designBoardsAction } from '@/components/case-studies/case-layout';
import { AskDemo } from '@/components/case-studies/ask-demo';
import { CutoffExplorer } from '@/components/case-studies/cutoff-explorer';
import type { CustomProject } from '@/data/projects';

const IMG = '/images/projects/newspaper';
const BOARDS = `${IMG}/boards`;
const BOARD = { width: 1600, height: 1125, phone: false } as const;
const LIVE = { width: 1600, height: 1000, phone: false } as const;
const RETRIEVED = 8;

const toc = [
  { id: 'problem', label: 'The problem' },
  { id: 'design', label: 'Design to shipped' },
  { id: 'works', label: 'How it works' },
  { id: 'numbers', label: 'Measured' },
  { id: 'wrong', label: 'What did not work' },
];

const facts = [
  { label: 'Role', value: 'Solo: ingestion, search, the answer pipeline, evaluation, interface, tests, CI and monitoring' },
  { label: 'Stack', value: 'Next.js, TypeScript, MongoDB, Pinecone, Claude, Auth.js, Amazon S3, Vitest, Playwright, GitHub Actions' },
  { label: 'Outcome', value: '0.969 retrieval recall@5 and 0.943 citation precision on labelled questions, measured before it shipped' },
  { label: 'Checked', value: '480 unit tests and 47 Playwright tests in CI on Chromium, Firefox and an iPhone profile, including axe on 11 page states in both themes' },
];

const decisions = [
  { choice: 'Citations checked in code', why: 'Every citation must quote a retrieved result exactly, or it is dropped. A link can only point to an article that was actually searched.' },
  { choice: 'Dates in the interface, not the prompt', why: 'The prompt version measured worse. A reader choosing “past week” gets recent results without the model narrating dates it cannot cite.' },
  { choice: 'A year of news, with a ceiling', why: 'A year is about 91 MB at the busiest measured day, 18% of the free database tier, and a 100,000-article ceiling caps it near a quarter.' },
  { choice: 'RSS feeds and a nightly price job', why: 'The news APIs failed silently from production, and the market provider allows one IP. Feeds need no key, and charts read MongoDB.' },
];

function Slots({ hits, total, label }: { hits: number; total: number; label: string }) {
  return (
    <div className="slots" role="img" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < hits ? 'hit' : undefined} />
      ))}
    </div>
  );
}

export function TheNewspaperCaseStudy({ project }: { project: CustomProject }) {
  const actions = [
    ...(project.links.live ? [{ label: 'Ask a question', href: `${project.links.live}/news` }] : []),
    ...(project.links.github ? [{ label: 'Code', href: project.links.github, secondary: true, icon: 'github' as const }] : []),
    designBoardsAction('the-newspaper'),
  ];
  return (
    <CaseShell
      toc={toc}
      header={
        <>
          <CaseHeader title={project.title} lead="A front page for the New York Times and the BBC that answers questions, and shows the articles every answer came from." actions={actions} />
          <Facts items={facts} />
        </>
      }
      hero={
        <BoardFrame layout="pics">
          <BoardFigure
            big
            label="Shipped: the front page"
            src={`${IMG}/home.webp`}
            alt="The Newspaper front page: the masthead and date, a markets ticker, a lead story and feature cards"
            width={2400}
            height={1500}
            priority
            sizes="(max-width: 1040px) 92vw, 960px"
            figureWidth="min(960px, 100%)"
          />
        </BoardFrame>
      }
    >
      <Part id="problem" title="A news site tells you what is new, not what happened" first>
        <Prose>
          <p className="prose">
            To find out what was settled, or why it matters, you have to find the right article and read it. A chatbot answers at once, and may invent the answer.
          </p>
          <p className="prose">So the question was whether every sentence could be traced to coverage the site holds, and whether the site would say so when it could not answer.</p>
        </Prose>
      </Part>

      <Part id="design" title="Design to shipped" lead="I direct the design on boards made in Claude Design, then build and test it. One box, an honest list under the answer, and a header that only states what it knows.">
        <Piece title="Search and Ask became one box">
          <div className="split">
            <div className="stack" style={{ gap: 16 }}>
              <p className="prose">
                Search and Ask used to be two toggles, so you had to decide first. Now one ARIA combobox searches headlines as you type and asks when you press Enter. Arrow keys move, Escape closes, / jumps to the box, and focus never leaves the field.
              </p>
              <p className="prose">This is a working copy. Put the mouse down and try it. The pink line shows what a screen reader announces at each step.</p>
            </div>
            <div className="board" style={{ padding: 28 }}>
              <AskDemo />
            </div>
          </div>
          <ShipBoard
            name="Search box"
            board={[{ src: `${BOARDS}/board-D2-HeaderTyping.webp`, alt: 'The open search box: an Ask row above one matching article', ...BOARD }]}
            shipped={[{ src: `${BOARDS}/live-D2-typing-headline-matches.webp`, alt: 'The shipped box typing Christmas: Ask first, then five articles, with keyboard hints underneath, in the light theme', ...LIVE }]}
          />
        </Piece>

        <Piece title="Fewer stories under the answer, and a truer label">
          <div className="split">
            <div className="stack" style={{ gap: 14 }}>
              <NoteTag className="self-start">First version: every search result</NoteTag>
              <Slots hits={1} total={RETRIEVED} label="Eight stories shown, one of them related" />
              <p className="soft">Search always returns eight. For a question about Scott Bessent’s tax settlement, seven of them had nothing to do with it.</p>
            </div>
            <div className="stack" style={{ gap: 14 }}>
              <NoteTag className="self-start">Shipped: related stories</NoteTag>
              <Slots hits={1} total={1} label="One story shown, the one the answer cites" />
              <p className="soft">A relevance cutoff measured on labelled questions keeps the one the answer cites.</p>
            </div>
          </div>
          <p className="prose">
            At a cutoff of 0.35, every one of 47 labelled answers stayed and 233 of 273 other results went. The board called the list “stories matching your question”; the shipped page says “related”, because search ranks by meaning, not by matching words. Drag the cutoff yourself:
          </p>
          <CutoffExplorer />
          <BoardFrame layout="pics">
            <BoardFigure big label="Board: an answer" src={`${BOARDS}/board-D3-HeaderAnswer.webp`} alt="An answer to What did Bessent settle with the IRS, with one cited article and Stories matching your question below" {...BOARD} sizes="(max-width: 980px) 88vw, 820px" figureWidth="min(820px, 100%)" />
          </BoardFrame>
        </Piece>

        <Piece title="A header that states only what it knows">
          <p className="prose">
            The board’s header said “Updated 4 min ago”, a time the page had no data for. The shipped header shows one the database does have: when the newest story was published.
          </p>
          <ShipBoard
            name="News header"
            board={[{ src: `${BOARDS}/board-D1-HeaderRest.webp`, alt: 'Latest News at rest: the search box, section tabs, and 20 articles, Updated 4 min ago', ...BOARD }]}
            shipped={[{ src: `${BOARDS}/live-D1-news-at-rest.webp`, alt: 'The shipped Latest News page: the same box and tabs, with 20 articles and Newest story 15 hours ago, in the light theme', ...LIVE }]}
          />
        </Piece>

        <Piece title="A follow-up stays inside the answer">
          <p className="prose">
            The first answer folds up, the next one opens under it, and sources keep their numbers. Behind it, search joins the new question to the one before, which took recall@5 on follow-ups from 0.417 to 0.917.
          </p>
          <ShipBoard
            name="Follow-up thread"
            board={[{ src: `${BOARDS}/board-D4-HeaderFollowUp.webp`, alt: 'A follow-up thread: the first question collapsed above the second answer', ...BOARD }]}
            shipped={[{ src: `${IMG}/ask-thread.jpg`, alt: 'The shipped thread: Why does it matter that he oversees the IRS, under the first question, with one article used in both answers', width: 2720, height: 1800, phone: false }]}
          />
        </Piece>
      </Part>

      <Part id="works" title="How it works" lead="Open the parts you care about.">
        <Folds>
          <Fold title="Six steps, and the model only writes one">
            <p>Ask, search, read, answer, check, show. Pinecone finds the 8 nearest articles, MongoDB supplies their headline and summary, and Claude answers only from those.</p>
          </Fold>
          <Fold title="A citation survives only if it quotes a result exactly">
            <p>Links come only from the retrieved articles, and the page renders text, never HTML.</p>
          </Fold>
          <Fold title="When something fails, the site says so">
            <p>Over its limit or offline, Ask falls back to keyword search in the same box. Markets shows the last known prices under a banner. A broken feed cannot empty the site.</p>
          </Fold>
          <Fold title="Tests that are proven to catch bugs">
            <p>
              480 unit tests and 47 Playwright tests on Chromium, Firefox and an iPhone profile. Before a change ships, its guards are removed on purpose to prove a test would fail.
            </p>
            <p>22 of the Playwright tests are axe checks of WCAG 2.1 A and AA on 11 page states, in light and dark, and they run in CI on all three browsers.</p>
          </Fold>
          <Fold title="What I chose, and what I turned down">
            <dl className="decisions">
              {decisions.map((d) => (
                <div key={d.choice}>
                  <dt>{d.choice}</dt>
                  <dd>{d.why}</dd>
                </div>
              ))}
            </dl>
          </Fold>
        </Folds>
      </Part>

      <Part id="numbers" title="An eval picked the model">
        <MetricTable
          caption="Sonnet 5 against Sonnet 5.5 on 40 labelled questions"
          columns={['40 questions', 'Sonnet 5', 'Sonnet 5.5, shipped']}
          rows={[
            { label: 'Citation precision', values: ['0.859', <strong key="p">0.943</strong>] },
            { label: 'Refuses when it should', values: ['0.75', <strong key="r">0.875</strong>] },
            { label: 'Blind rubric, out of 5', values: ['4.47', <strong key="b">4.69</strong>] },
            { label: 'Output tokens for 40 answers', values: ['5,366', <strong key="o">3,773</strong>] },
          ]}
          note="Retrieval recall@5 was 0.969 on the same questions, over a 1,027-article snapshot."
        />
      </Part>

      <Part id="wrong" title="What did not work">
        <Folds>
          <Fold title="Telling Claude the date made answers worse">
            <p>Citation precision fell from 0.943 to 0.885, because answers volunteered dates the text did not contain. Dates moved into the interface as a filter.</p>
          </Fold>
          <Fold title="A cleanup plan would have deleted every article">
            <p>MongoDB reads a limit of 0 as no limit. Plan review caught it before any code, and a test now fails without the guard.</p>
          </Fold>
          <Fold title="Questions matched no headlines">
            <p>The first design filtered by the question’s exact words, so a real question returned nothing. The grid now shows what search found by meaning.</p>
          </Fold>
          <Fold title="Development mode would have doubled paid calls">
            <p>React runs page-load effects twice in development, so the request starts from the submit handler, and a test proves one call per question.</p>
          </Fold>
        </Folds>
      </Part>
    </CaseShell>
  );
}
