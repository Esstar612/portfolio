import Link from 'next/link';
import { BoardFigure, BoardFrame, NoteTag, Shot, ShipBoard } from '@/components/ui';
import { BarPair, CaseHeader, CaseShell, Facts, Fold, Folds, Lines, MetricTable, Part, Piece, Prose, designBoardsAction } from '@/components/case-studies/case-layout';
import type { CustomProject } from '@/data/projects';
import { cn } from '@/lib/utils';
import '@/components/design/design.css';
import './cs.css';

const IMG = '/images/projects/algodojo';
const BOARDS = `${IMG}/boards`;
const WIDE = { width: 1600, height: 1000, phone: false } as const;
const PHONE = { width: 600, height: 1298, phone: true } as const;
const PHONE_SIZES = '(max-width: 820px) 230px, 170px';

type Span = 12 | 7 | 6 | 5;

interface Cell {
  span: Span;
  label: string;
  text: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  phone?: boolean;
}

const CELL_SIZES: Record<Span, string> = {
  12: '(max-width: 1040px) 92vw, 830px',
  7: '(max-width: 820px) 92vw, 460px',
  6: '(max-width: 820px) 92vw, 390px',
  5: '(max-width: 820px) 92vw, 320px',
};

function Gallery({ label, cells }: { label: string; cells: readonly Cell[] }) {
  return (
    <div className="gal case-gal" role="group" aria-label={label}>
      {cells.map((cell) => (
        <figure key={cell.src} className={`g${cell.span}`}>
          <NoteTag className="self-start">{cell.label}</NoteTag>
          <div className={cn('board gbox', cell.phone && 'ph n1')}>
            <Shot
              src={cell.src}
              alt={`${cell.label.startsWith('Shipped') ? 'Shipped screen' : 'Design board'}: ${cell.alt}`}
              width={cell.width}
              height={cell.height}
              phone={cell.phone}
              sizes={cell.phone ? '(max-width: 820px) 60vw, 250px' : CELL_SIZES[cell.span]}
            />
          </div>
          <figcaption>
            <p className="soft sm">{cell.text}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function PhoneRow({ label, phones }: { label: string; phones: readonly { label: string; src: string; alt: string }[] }) {
  return (
    <section className="board pics strip" tabIndex={0} aria-label={label}>
      {phones.map((item) => (
        <BoardFigure
          key={item.src}
          label={item.label}
          src={item.src}
          alt={`${item.label.startsWith('Shipped') ? 'Shipped screen' : 'Design board'}: ${item.alt}`}
          {...PHONE}
          figureWidth="min(170px, 100%)"
          sizes={PHONE_SIZES}
        />
      ))}
    </section>
  );
}

const toc = [
  { id: 'problem', label: 'The problem' },
  { id: 'look', label: 'The look' },
  { id: 'design', label: 'Design to shipped' },
  { id: 'works', label: 'How it works' },
  { id: 'wrong', label: 'What did not work' },
  { id: 'next', label: 'Next' },
];

const facts = [
  { label: 'Role', value: 'Solo: product spec and design system, the grader, the data model, the content pipeline, tests and deployment' },
  { label: 'Stack', value: 'Next.js, React, TypeScript, Supabase Postgres, Vercel Sandbox, Python, Pyodide, Monaco, Claude API, Playwright' },
  { label: 'Outcome', value: '150 problems built and graded. Blocking time on Home down from 390 ms to 37 ms. Open to guests in one click' },
  { label: 'Checked', value: '2,508 automated tests and 1,094 grader calibration checks. axe accessibility checks on 26 screens in CI' },
];

const ladder = [1, 2, 4, 7, 14, 30];

const heroPhones = [
  { src: `${BOARDS}/board-Phone-Welcome.webp`, alt: 'Hi, I’m Kata, the first screen on a phone' },
  { src: `${BOARDS}/board-Phone-Home.webp`, alt: 'Home on a phone, 20 of 60 minutes done and one Start training button' },
  { src: `${BOARDS}/board-Phone-Path.webp`, alt: 'Learn on a phone, the path through the Graphs world' },
  { src: `${BOARDS}/board-Phone-GreDrillDone.webp`, alt: 'a cleared topic on a phone, with Kata celebrating' },
];

const games = [
  { title: 'Predict the Move', text: 'Which pointer should move?', src: `${BOARDS}/board-PredictMove.webp`, alt: 'Predict the Move, a sorted array with the L and R pointers to step', height: 1000 },
  { title: 'Complexity Challenge', text: 'Sort each task by how it grows.', src: `${BOARDS}/board-BigO.webp`, alt: 'Complexity Challenge, a task card above five growth-rate bins', height: 1000 },
  { title: 'The Graph Labyrinth', text: 'A boss, with three phases and three lives.', src: `${BOARDS}/board-BossEncounter.webp`, alt: 'the Graph Labyrinth boss, with three phases and three lives', height: 1200 },
];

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
        <div className="board cs-phones">
          {heroPhones.map((item, index) => (
            <Shot key={item.src} src={item.src} alt={`Design board: ${item.alt}`} {...PHONE} priority={index === 0} sizes="(max-width: 820px) 44vw, 250px" />
          ))}
        </div>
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

      <Part id="look" title="Bright to learn, dark to battle" lead="Before any screen, one board set the identity the other boards build from.">
        <Prose>
          <p className="prose">
            The direction board names the idea, “Learn like a game. Battle like an interview.”, and draws everything that follows from it: Kata, a small sensei with eight moods; learning screens by day and by night; a dark, quiet room for coding battles; one palette; and the pieces every screen is made of. Kata’s eight moods and the day and night themes are in the shipped app.
          </p>
        </Prose>
        <BoardFrame layout="pics" style={{ marginTop: 28 }}>
          <BoardFigure
            big
            label="Board: the new direction"
            src={`${BOARDS}/board-Direction-top.webp`}
            alt="Design board: Learn like a game. Battle like an interview. Kata’s eight moods, then a learning question by day and by night beside a dark coding battle"
            width={1600}
            height={1444}
            sizes="(max-width: 1040px) 88vw, 820px"
            figureWidth="min(820px, 100%)"
          />
        </BoardFrame>
        <div style={{ marginTop: 28 }}>
          <Gallery
            label="The rest of the direction board"
            cells={[
              { span: 6, label: 'Board: colour and type', text: 'A violet for actions, colours that mean right and wrong, a night palette, and a separate type pairing for battles.', src: `${BOARDS}/board-Direction-color.webp`, alt: 'the day palette with a use for each colour, the night and battle palettes, and the learning and battle type styles', width: 1600, height: 889 },
              { span: 6, label: 'Board: shared pieces', text: 'Pressable buttons, answer choices and status chips, and a colour and emblem for each algorithm world.', src: `${BOARDS}/board-Direction-pieces.webp`, alt: 'buttons, answer choices, chips and a progress bar, twelve algorithm worlds with emblems, and four principles', width: 1600, height: 1396 },
            ]}
          />
        </div>
      </Part>

      <Part id="design" title="Design to shipped" lead="I direct the design on boards made in Claude Design, then build it. What the boards got right, and where the product leaves them on purpose.">
        <Piece title="Home matched the board, then got lighter">
          <ShipBoard
            name="Home"
            board={[{ src: `${BOARDS}/board-Home.webp`, alt: 'Home: Kata’s greeting, a daily goal ring, Start training, and tiles for flashcards, games, battles and the path', width: 1600, height: 1244, phone: false }]}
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

        <Piece title="Learning is a path of worlds">
          <p className="prose">
            The algorithms side is 13 worlds, each a winding path of lessons, games and problems with a boss to beat. Lessons teach, not only test: in the shipped Big O lesson you drag n and watch each growth rate’s step count change. Practice orders every game from easiest to hardest in five stages, and the Graph Labyrinth shipped as the first boss encounter, with 3 phases and 3 lives.
          </p>
          <Gallery
            label="Learning path and practice boards"
            cells={[
              { span: 5, label: 'Board: the learning path', text: 'The Graphs world: done, current and locked nodes, with boss crowns along the way.', src: `${BOARDS}/board-Path.webp`, alt: 'the Graphs world as a winding path of nodes, Kata on the current problem, and a mastery panel', width: 1600, height: 1897 },
              { span: 7, label: 'Board: a concept lesson', text: 'Big O as how the work grows, with a slider for n.', src: `${BOARDS}/board-Lesson.webp`, alt: 'Big O is how the work grows: a slider sets n to 100 and bars show the steps for each growth rate', width: 1600, height: 1111 },
            ]}
          />
        </Piece>

        <section className="cs-bright" aria-labelledby="bright-title">
          <div className="cs-two">
            <h3 id="bright-title" className="d2">
              Learning <em>is bright</em>
            </h3>
            <p className="lead">
              Learning screens are light, and Kata is there to help. Short games each train one skill, and every world ends in a boss. Kata’s mood tells you how a round went before you read a word.
            </p>
          </div>
          <div className="board cs-day" style={{ marginTop: 48 }}>
            <Shot src={`${BOARDS}/board-Practice.webp`} alt="Design board: Practice, with a game picked for you, flashcards, a daily mix and walkthroughs" width={1600} height={2187} sizes="(max-width: 1040px) 90vw, 900px" />
          </div>
          <div className="cs-three">
            {games.map((game) => (
              <figure key={game.title}>
                <div className="board cs-pad">
                  <Shot src={game.src} alt={`Design board: ${game.alt}`} width={1600} height={game.height} sizes="(max-width: 820px) 90vw, 300px" />
                </div>
                <figcaption>
                  <h4 className="d3">{game.title}</h4>
                  <p className="soft">{game.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="cs-dark" aria-labelledby="dark-title">
          <div className="cs-rail" aria-hidden="true">
            <div className="toc">
              {toc.map((item) => (
                <a key={item.id} tabIndex={-1} href={`#${item.id}`} className={item.id === 'design' ? 'now' : undefined}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className="cs-two">
            <h3 id="dark-title" className="d2">
              A battle <em>is dark</em>
            </h3>
            <div className="stack" style={{ gap: 16 }}>
              <p className="lead">
                A coding battle turns the lights down. Kata leaves, and nothing sits between you and the code. A brief says what the attempt allows before the clock starts, and the editor loads behind it.
              </p>
              <p>
                The Look it up tab shipped as drawn: it answers Python syntax only, never hints about the problem, lookups never affect mastery, and an answer can be saved as a flashcard.
              </p>
            </div>
          </div>
          <ShipBoard
            name="Coding battle"
            className="cs-sw"
            initial="board"
            board={[{ src: `${BOARDS}/board-BattleLookup.webp`, alt: 'a coding battle, Rotting Oranges with the Look it up tab open beside the dark editor at 15:00', ...WIDE }]}
            shipped={[{ src: `${BOARDS}/live-Battle.webp`, alt: 'a timed attempt on Top K Frequent Elements, the problem on the left and the dark editor on the right, 14:58 left', ...WIDE }]}
          />
          <div className="cs-row flip">
            <div className="cs-text">
              <h4 className="d2 cs-h">
                A grade that admits <em>when it isn’t sure</em>
              </h4>
              <p>Passing the tests and being fast enough are two separate results.</p>
              <p>When the automatic check can’t settle the complexity, the board says so and hands the frozen code to a Claude check. You can leave, and the result waits for you.</p>
            </div>
            <Shot src={`${BOARDS}/board-GradeResult.webp`} alt="Design board: tests passed, checking your complexity. An AI check is reading the frozen code" width={1600} height={1000} sizes="(max-width: 1180px) 90vw, 560px" />
          </div>
        </section>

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
          <p className="prose">
            The seal wall shipped as the Reviews page: a seal for each mastered problem, and how well it is holding up. The review brief kept one rule from the board: the problem’s title stays hidden, so the name cannot give the pattern away.
          </p>
          <Gallery
            label="Review boards"
            cells={[
              { span: 7, label: 'Board: the seal wall', text: 'One seal per problem, coloured by world, with its review state.', src: `${BOARDS}/board-Reviews.webp`, alt: 'Your seal wall: 24 problem seals with Mastered, Retained, Due today and Needs review chips, and a panel for 3Sum', width: 1600, height: 1892 },
              { span: 5, label: 'Board: a review brief', text: 'Fifteen minutes, and no title to give it away.', src: `${BOARDS}/board-ReviewBrief.webp`, alt: 'Problem review, 15 minutes: title hidden, Can you still solve it cold?', ...WIDE },
            ]}
          />
        </Piece>

        <Piece title="Progress, and every dead end">
          <p className="prose">
            Progress keeps effort and skill apart. XP and streaks count time put in. Road to 70 and the belts count problems solved correctly, with the best approach, on your own, inside 15 minutes. The states board gives every empty, waiting and error screen a Kata mood and a next step; some shipped in its words, like “All caught up” and “New streak, same you”.
          </p>
          <Gallery
            label="Progress and state boards"
            cells={[
              { span: 5, label: 'Board: progress', text: 'Road to 70, the belt, minutes trained, mastery by world and achievements.', src: `${BOARDS}/board-MyProgress.webp`, alt: 'Your progress: 27 of 70 on Road to 70, the Orange belt, minutes per day, mastery by world, reviews coming up and achievements', width: 1600, height: 2242 },
              { span: 7, label: 'Board: empty, waiting and error states', text: 'Thirteen states, each with a mood and one way forward.', src: `${BOARDS}/board-EdgeStates.webp`, alt: 'Empty, waiting and error states: all caught up, everything resting, offline, no results, couldn’t save, pencils down and a loading layout', width: 1600, height: 1759 },
            ]}
          />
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
          <p className="prose">Signed in, GRE reuses the same system: Kata, a focus picker, one Start training button, and tiles for the rest.</p>
          <Gallery
            label="GRE boards"
            cells={[{ span: 12, label: 'Board: GRE Home', text: 'The algorithms Home, rebuilt for a second subject.', src: `${BOARDS}/board-GreHome.webp`, alt: 'GRE Home: Kata asks Ready to practice, a Warm-up, Core or Full focus, Start training, a practice test banner, the session list and four tiles', width: 1600, height: 1433 }]}
          />
        </Piece>

        <Piece title="On a phone">
          <p className="prose">Most screens have a phone board, and the Playwright flows run on desktop and phone. The front page is the one shipped screen here; the rest are boards.</p>
          <PhoneRow
            label="Phone boards and the shipped front page"
            phones={[
              { label: 'Board: front page', src: `${BOARDS}/board-Phone-GreFront.webp`, alt: 'the GRE front page on a phone: Practice GRE Quant until it sticks, Try a 6-question drill' },
              { label: 'Shipped: front page', src: `${BOARDS}/live-Phone-GreFront.webp`, alt: 'the live GRE front page on a phone, with Try a 6-question drill and Create free account' },
              { label: 'Board: Predict the Move', src: `${BOARDS}/board-Phone-Predict.webp`, alt: 'Predict the Move on a phone: a sorted array with L and R step buttons' },
              { label: 'Board: GRE learn path', src: `${BOARDS}/board-Phone-GreLearn.webp`, alt: 'the GRE learn path on a phone: 7 of 28 topics cleared and the four areas' },
            ]}
          />
        </Piece>
      </Part>

      <div className="cs-under">
        <section id="works" aria-labelledby="works-title" className="case-part">
          <h2 id="works-title" className="d2">
            How it <em>works</em>
          </h2>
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
          <Fold title="26 screens checked for accessibility">
            <p>axe checks WCAG 2.1 A and AA in CI, day and night, on desktop and phone. The 141 violations it found are fixed.</p>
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
        </section>

        <div>
          <section id="wrong" aria-labelledby="wrong-title" className="case-part">
            <h2 id="wrong-title" className="d2">
              What did <em>not work</em>
            </h2>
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
          </section>

          <section id="next" aria-labelledby="next-title" className="case-part">
            <h2 id="next-title" className="d2">
              Next
            </h2>
            <Lines items={['A bot check on guest sign-in.', 'The two practice games still marked Soon.', 'A human pass over the content the agents wrote.']} />
          </section>
        </div>
      </div>
    </CaseShell>
  );
}
