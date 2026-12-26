import Link from 'next/link';
import { BoardFigure, BoardFrame, NoteTag, ShipBoard } from '@/components/ui';
import { BarPair, CaseHeader, CaseShell, Facts, Fold, Folds, Lines, MetricTable, Part, Piece, Prose, designBoardsAction } from '@/components/case-studies/case-layout';
import type { CustomProject } from '@/data/projects';

const IMG = '/images/projects/algodojo';
const BOARDS = `${IMG}/boards`;
const WIDE = { width: 1600, height: 1000, phone: false } as const;

const toc = [
  { id: 'problem', label: 'The problem' },
  { id: 'design', label: 'Design to shipped' },
  { id: 'works', label: 'How it works' },
  { id: 'wrong', label: 'What did not work' },
  { id: 'next', label: 'Next' },
];

const facts = [
  { label: 'Role', value: 'Solo: product spec and design system, the grader, the data model, the content pipeline, tests and deployment' },
  { label: 'Stack', value: 'Next.js, React, TypeScript, Supabase Postgres, Vercel Sandbox, Python, Pyodide, Monaco, Claude API, Playwright' },
  { label: 'Outcome', value: '150 problems built and graded. Blocking time on Home down from 390 ms to 37 ms. Open to guests in one click' },
  { label: 'Checked', value: '2,508 automated tests and 1,094 grader calibration checks' },
  { label: 'Accessibility', value: 'axe checks WCAG 2.1 A and AA on 26 screens, day and night, desktop and phone, in CI. The 141 failing elements it found (74 contrast, 67 accessible names) are fixed to 0' },
];

const ladder = [1, 2, 4, 7, 14, 30];

const backends = [
  { label: 'Python ready to run', values: ['about 770 ms', 'about 270 ms cold, 130 ms warm'] },
  { label: 'Memory bomb', values: ['killed by polling memory; could take the function down', 'a clean MemoryError inside the VM'] },
  { label: 'Escape surface', values: ['22 JavaScript objects reachable from Python', 'a separate VM with networking denied'] },
];

const decisions = [
  { choice: 'Vercel Sandbox microVMs over Pyodide in Node', why: 'Measured side by side before any grader code: faster to start, a clean failure for memory bombs, and no route from Python back into JavaScript.' },
  { choice: 'A grading queue in Postgres', why: 'Submissions are rows with a claim id and a 180-second lease. A checkpoint after correctness lets an interrupted grade resume without losing a try.' },
  { choice: 'A manual LeetCode adapter', why: 'LeetCode has no documented API and its terms forbid scraping. Results are self-reported, and imported code never earns credit.' },
  { choice: 'Guests created by the server', why: 'Each guest is a real isolated account seeded with five days of progress, capped at 10 graded submissions a day and deleted after seven days.' },
];

export function AlgoDojoCaseStudy({ project }: { project: CustomProject }) {
  return (
    <CaseShell
      toc={toc}
      header={
        <>
          <CaseHeader
            title={project.title}
            lead="Interview practice for the NeetCode 150, with GRE Quant practice beside it. It runs your Python, checks correctness and Big O, then brings each problem back until you can write it cold."
            actions={[...(project.links.live ? [{ label: 'Try it as a guest', href: project.links.live }] : []), designBoardsAction('algodojo')]}
            note={
              <>
                No sign-up needed. The code is private; <Link href="/contact">message me</Link> and I’ll walk you through it.
              </>
            }
          />
          <Facts items={facts} />
        </>
      }
      hero={
        <BoardFrame layout="pics">
          <BoardFigure
            big
            label="Shipped: a timed attempt"
            src={`${IMG}/result-slow.jpg`}
            alt="A timed attempt on Top K Frequent Elements: correct code graded slower than an accepted bound, with 14:51 left"
            width={2720}
            height={1800}
            priority
            sizes="(max-width: 1040px) 92vw, 960px"
            figureWidth="min(960px, 100%)"
          />
        </BoardFrame>
      }
    >
      <Part id="problem" title="Solving a problem once is not knowing it" first>
        <Prose>
          <p className="prose">
            Working through a list feels like progress until an interviewer asks for one you solved three weeks ago. Most practice sites only say the tests passed, not that your answer was O(n²) where O(n) was expected.
          </p>
          <p className="prose">AlgoDojo asks two things. Can you write the best solution on your own, under a clock? Can you still do it a week later?</p>
        </Prose>
      </Part>

      <Part id="design" title="Design to shipped" lead="I direct the design on boards made in Claude Design, then build it. What the boards got right, and where the product leaves them on purpose.">
        <Piece title="Home matched the board, then got lighter">
          <ShipBoard
            name="Home"
            board={[{ src: `${BOARDS}/board-Home.webp`, alt: 'Home: a daily goal ring, Start training, and cards for flashcards, games, battles and the path', width: 1600, height: 1245, phone: false }]}
            shipped={[{ src: `${BOARDS}/live-Home.webp`, alt: 'Home in the app: today’s goal, Start training, and the same four cards', ...WIDE }]}
          />
          <p className="prose">
            Home used to download the code editor in the background, about 1.2 MB that flashcard and GRE visitors never use. Now only the coding screen loads it, while you read the problem’s brief. A Playwright test fails if Home or Training ever request an editor file again.
          </p>
          <div className="stack" style={{ gap: 28 }}>
            <BarPair label="Total blocking time" before={390} after={37} beforeText="390 ms before" afterText="37 ms now" />
            <BarPair label="JavaScript sent" before={1318} after={228} beforeText="1,318 kB before" afterText="228 kB now" />
            <BarPair label="Largest contentful paint" before={3272} after={468} beforeText="3.27 s before" afterText="0.47 s now" />
          </div>
          <p className="soft sm">Local production build, desktop at 1440 by 1000 with 4x CPU slowdown, as a guest. Medians of 5 cold loads.</p>
        </Piece>

        <Piece title="Learning is bright, a battle is dark">
          <p className="prose">
            Learning screens are light and have the mascot. A coding battle turns the lights down: no mascot, nothing between you and the code. Before the clock starts, a brief says what the attempt allows, and the editor loads behind it.
          </p>
          <ShipBoard
            name="Coding battle"
            board={[{ src: `${BOARDS}/board-BattleRecall.webp`, alt: 'The Recall brief for Rotting Oranges: 15 minutes, no notes, Start the clock', ...WIDE }]}
            shipped={[{ src: `${BOARDS}/live-Battle.webp`, alt: 'A timed attempt on Top K Frequent Elements: the problem on the left, the dark editor on the right, 14:58 left', ...WIDE }]}
          />
        </Piece>

        <Piece title="Reviews deliberately differ from the board">
          <div className="split">
            <div className="stack" style={{ gap: 14 }}>
              <NoteTag className="self-start">Board: the same ladder for everyone, in days</NoteTag>
              <ul className="ladder" aria-label="Review after 1, 2, 4, 7, 14 and 30 days">
                {ladder.map((days) => (
                  <li key={days}>{days}</li>
                ))}
              </ul>
            </div>
            <div className="stack" style={{ gap: 14 }}>
              <NoteTag className="self-start">Shipped: dates from how each review went</NoteTag>
              <p className="prose">
                A fixed ladder treats a problem you flew through like one you barely passed. FSRS, a spaced repetition scheduler, sets the next date from each result and shows it. If you look at a due problem’s solution, its rated review moves to the next day.
              </p>
            </div>
          </div>
          <p className="prose">The review brief kept one rule from the board: the problem’s title stays hidden, so the name cannot give the pattern away.</p>
          <BoardFrame layout="pics">
            <BoardFigure big label="Board: a review brief" src={`${BOARDS}/board-ReviewBrief.webp`} alt="Problem review, 15 minutes: title hidden, Can you still solve it cold?" {...WIDE} sizes="(max-width: 980px) 88vw, 820px" figureWidth="min(820px, 100%)" />
          </BoardFrame>
        </Piece>

        <Piece title="GRE Quant at the front">
          <p className="prose">
            GRE Quant practice leads the public app: 28 topics in four areas that follow the ETS Math Review’s chapters, and a 6-question drill on the front page that needs no sign-up. The question on the shipped page is a real one from the app, with its worked solution.
          </p>
          <ShipBoard
            name="GRE front page"
            board={[{ src: `${BOARDS}/board-GreFront.webp`, alt: 'GRE front page: Practice GRE Quant until it sticks, with a quantitative comparison question beside it', ...WIDE }]}
            shipped={[{ src: `${BOARDS}/live-GreFront.webp`, alt: 'The shipped GRE front page: a percent increase against a percent decrease, with Try a 6-question drill', ...WIDE }]}
          />
        </Piece>
      </Part>

      <Part id="works" title="How it works" lead="Open the parts you care about.">
        <Folds>
          <Fold title="Four steps per problem, then spaced reviews">
            <p>
              Attempt with 15 minutes and no hints. Understand in the Solution Lab and write a Battle Plan. Rebuild after a 30-minute rest with only your plan. Recall it cold after another rest. Solve it optimally on the first try and it skips straight to reviews.
            </p>
          </Fold>
          <Fold title="Six kinds of evidence decide a complexity verdict">
            <p>
              A static pass over the code, hidden tests, line counts at three input sizes, memory, recursion depth and CPU time. Optimal needs every signal within one accepted bound. Anything uncertain is unverified, never optimal, and goes to a Claude check of the frozen code.
            </p>
          </Fold>
          <Fold title="Your code runs in its own small virtual machine">
            <p>
              Submit is graded in an isolated microVM with networking denied, and hidden tests never reach the browser. Run executes the examples in your browser through Pyodide in a Web Worker, so it works offline. The sandbox was chosen by benchmark:
            </p>
            <MetricTable caption="Grading backend comparison" columns={['Measure', 'Pyodide in Node', 'Vercel Sandbox, shipped']} rows={backends} />
          </Fold>
          <Fold title="A rule change has to pass 1,094 checks">
            <p>
              Each problem carries at least two correct approaches and a set of planted wrong ones. A grader change bumps the grader version and is accepted only when every check still comes out as expected.
            </p>
          </Fold>
          <Fold title="The database refuses other people’s rows">
            <p>Every transaction sets the user’s claims and switches to a restricted role, so row-level security does the refusing.</p>
          </Fold>
          <Fold title="2,508 automated tests">
            <p>1,772 unit tests, 458 against a real Postgres database, and 278 Playwright flows on desktop and phone.</p>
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

      <Part id="wrong" title="What did not work">
        <Folds>
          <Fold title="Calibration used a month of sandbox time in a day">
            <p>Bulk checks created 2,949 microVMs and stopped production grading. Grading in tests now runs locally by default, and live runs share a daily budget.</p>
          </Fold>
          <Fold title="Wall time called a fast answer slow">
            <p>The machine pauses the CPU during longer runs, so the largest input read twice as slow as it ran. Each repeat is now timed on the thread’s own CPU clock.</p>
          </Fold>
          <Fold title="A crashed request held a user’s lock for 13 minutes">
            <p>A killed process left a transaction open behind the connection pooler. The fix is a database-wide 60-second limit on idle transactions.</p>
          </Fold>
          <Fold title="Saving a list order took 140 round trips">
            <p>Fine at 3 problems, timed out at 140. It is now one insert, and Home went from 67 queries to 41.</p>
          </Fold>
        </Folds>
      </Part>

      <Part id="next" title="Next">
        <Lines items={['A bot check on guest sign-in.', 'The two practice games still marked Soon.', 'A human pass over the content the agents wrote.']} />
      </Part>
    </CaseShell>
  );
}
