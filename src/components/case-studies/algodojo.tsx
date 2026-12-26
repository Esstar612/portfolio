import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tag } from '@/components/ui/tag';
import { Section } from '@/components/ui/section';
import type { CustomProject } from '@/data/projects';

const IMG = '/images/projects/algodojo';

// Every figure on this page comes from the AlgoDojo repository: its decision record, test suites and git history.
const stats = [
  { value: '150', label: 'problems, fully built', note: 'The NeetCode 150 across 13 worlds, each with its own grader package, walkthroughs, hints, flashcards and games' },
  { value: '1,094', label: 'grader calibration checks', note: 'Every reference answer must grade optimal and every planted wrong answer must fail, on each grader version' },
  { value: '2,507', label: 'automated tests', note: '1,772 unit, 458 against a real Postgres test project, and 277 Playwright flows on desktop and phone' },
  { value: '3 days', label: 'spec to production', note: '353 commits from 30 November to 2 December 2026, with a written spec, plan and decision record up front' },
];

const facts = [
  { label: 'Role', value: 'Solo: product spec and design system, the grader, the data model, the content pipeline, tests and deployment' },
  { label: 'Users', value: 'Built for my own interview prep, now open to anyone through a guest mode with its own sample progress' },
  { label: 'Built with', value: 'Next.js 16, React 19, TypeScript, Supabase Postgres with row-level security, Vercel Sandbox, Python 3.14, Pyodide, Monaco, FSRS, Claude API, Playwright' },
  { label: 'Record', value: 'A 24-rule plan reviewed in rounds before code, four recorded code-review rounds, and every grader change versioned and recalibrated' },
];

const steps = [
  { step: 'Attempt', body: 'Fifteen minutes on the clock, no hints. Solve it optimally on the first try and the problem skips straight to spaced reviews.' },
  { step: 'Understand', body: 'The Solution Lab: approaches from brute force to optimal, animated walkthroughs, and a Battle Plan you write in your own words.' },
  { step: 'Rebuild', body: 'After a 30-minute rest, write it again with only your plan beside you. The solution stays locked.' },
  { step: 'Recall', body: 'After another rest, solve it cold. Pass and it is Mastered, and its first review is scheduled by FSRS.' },
];

const pages = [
  {
    title: 'Home',
    src: `${IMG}/home.jpg`,
    alt: 'AlgoDojo Home: a daily goal ring, a Start training button with the session plan, and cards for flashcards, quick games, coding battles and the learning path',
    summary: 'A training session built from what is due, ready and weak.',
    points: [
      'Pick 15, 25 or 45 minutes and the scheduler fills it: due reviews first, then ready Rebuilds and Recalls, then new problems, with warm-up cards and games around them.',
      'A training focus narrows everything to Blind 75, a core 70, or a pasted list matched by fuzzy name.',
      'Streak, XP and minutes come from idempotent events, so a retried request never double-counts.',
    ],
  },
  {
    title: 'Battle',
    src: `${IMG}/result-slow.jpg`,
    alt: 'A timed AlgoDojo battle on Top K Frequent Elements: an answer that calls nums.count inside a loop, graded "Correct, but slower than an accepted bound" with 14:51 left on the clock',
    summary: 'Monaco, a real clock, and two places Python runs.',
    points: [
      'Run executes the examples in the browser through Pyodide in a Web Worker, so it works offline and costs nothing.',
      'Submit is graded on the server in a Firecracker microVM with networking denied. Hidden tests never reach the browser. The answer shown counts with `nums.count` inside a loop: every test passes, and the grader still calls it slow.',
      'The clock is server time. Every submit before the deadline is queued and graded, and a second tab or device can take over the same attempt.',
    ],
  },
  {
    title: 'Solution Lab',
    src: `${IMG}/walkthrough.jpg`,
    alt: 'An AlgoDojo walkthrough of Min Stack at step 4 of 10: the running line highlighted in the code, the stack and the list of minimums drawn beside it, and a caption explaining the step',
    summary: 'Understand the answer, then write the plan you will rebuild from.',
    points: [
      'Every package has at least two qualifying approaches, each with an explanation written for a beginner, a step-by-step walkthrough, a hint ladder and flashcards.',
      'Opening the solution is recorded as exposure: an exposed problem can never earn first-try credit, and studying during a rest restarts it.',
      'Battle Plans keep revisions, merge offline edits section by section, and can be sketched with a pencil or dictated.',
    ],
  },
  {
    title: 'Learn',
    src: `${IMG}/path.jpg`,
    alt: 'The AlgoDojo Learn path: thirteen world cards across the top and the Arrays & Hashing path with finished lessons and a game node',
    summary: 'Thirteen worlds, twenty lessons, a boss in every world.',
    points: [
      'Lessons are short interactive cards that teach Big O by reading the loops, with a test-out for anything you already know.',
      'Games drill the same skills: pattern picks, bug hunts, code builders, pseudocode rebuilds and predict-the-next-line, with spaced flashcards beside them.',
      'Nothing is locked; the roadmap and a seal wall show where every one of the 150 stands.',
    ],
  },
];

const grader = [
  { step: 'Read', body: 'A static AST pass flags work hidden inside built-ins, such as `x in list`, slices and sorts inside loops, and rules a problem bans outright.' },
  { step: 'Test', body: 'Hidden tests run in a fresh microVM with no network. A wrong answer, a timeout and a memory blow-up each get their own verdict.' },
  { step: 'Count', body: 'Traced line counts and counting wrappers at three input sizes the package declares, for example 1,000, 4,000 and 16,000 for Two Sum.' },
  { step: 'Measure', body: 'tracemalloc for memory, recursion depth as stack space, and CPU time on the thread clock, each banded within, between or exceeding a bound.' },
  { step: 'Decide', body: 'A decision table checks every accepted (time, space) pair. Optimal needs every signal within one pair; anything uncertain is unverified, never optimal.' },
  { step: 'Settle', body: 'An unverified result goes to a Claude check of the frozen code, then to the learner’s own explanation. Nobody has to repeat a valid solution.' },
];

const backends = [
  { measure: 'Python ready to run', a: 'about 770 ms', b: 'about 270 ms cold, 130 ms warm' },
  { measure: 'Memory bomb', a: 'killed by polling RSS; could take the function down', b: 'a clean MemoryError inside the VM' },
  { measure: 'Escape surface', a: '22 JavaScript objects reachable from Python', b: 'a separate VM with networking denied' },
  { measure: 'Run and Submit agree', a: 'needed a process.binding shim', b: 'the same CPython 3.14 the browser uses through Pyodide' },
];

const versions = [
  { v: '4', what: 'Timing moved from wall time to the thread’s CPU clock, after VM pauses made an O(n log n) answer read as superlinear in 3 runs of 3.' },
  { v: '5', what: 'Narrow exemptions for honest idioms, such as constant-width slices and `for x in reversed(nums)`, each tested on both sides.' },
  { v: '6', what: 'An n⁴ step on the growth ladder, and per-problem bans so `a + b` cannot solve Sum of Two Integers.' },
];

const failures = [
  {
    title: 'Calibration used a month of Sandbox CPU in a day',
    body: 'Bulk calibration created 2,949 microVMs and used 5.21 of the plan’s 5 CPU-hours, which stopped production grading. Grading now runs in a local process by default; live Sandbox runs need an opt-in and pass a shared daily budget, and the full suite was shown to make zero live calls before the plan was upgraded.',
  },
  {
    title: 'Wall time called a fast answer slow',
    body: 'The VM takes the vCPU away for part of any run longer than a few milliseconds, so the largest input read twice as slow as it ran. Merge K Sorted Lists graded unverified every time. Each repeat is now timed on the thread’s CPU clock.',
  },
  {
    title: 'A crashed request held a user’s lock for 13 minutes',
    body: 'A killed process left a transaction open behind the connection pooler, and every later request queued behind it. A per-transaction timeout was not enough: Postgres resets it when a statement fails. The fix is a database-wide 60-second idle-in-transaction limit.',
  },
  {
    title: 'Saving a list order took 140 round trips',
    body: 'Up next was rewritten one row at a time, which was fine at 3 problems and timed out at 140. It is now one insert, and a request-scoped read cache cut Home from 67 queries to 41 without serving stale data after a write.',
  },
  {
    title: 'The analyzer punished honest code',
    body: 'Building a table with `[[0] * n for _ in range(m)]` was flagged as hidden work, so correct answers came back unverified. The exemption that fixed it also turned one planted wrong answer from suboptimal into unverified; that result is recorded rather than hidden.',
  },
  {
    title: 'A test failed only after 7 p.m.',
    body: 'The flashcard test moved the clock forward an hour; after 7 p.m. Eastern that crossed midnight in UTC and correctly started a new day of cards. The test now pins its user to a time zone where it is midday.',
  },
];

const decisions = [
  {
    choice: 'Vercel Sandbox microVMs',
    over: 'Pyodide in a Node child process',
    why: 'Measured side by side before any grader code: faster to start, a clean failure for memory bombs, and no route from Python back into JavaScript.',
  },
  {
    choice: 'A grading queue in Postgres',
    over: 'A separate queue service',
    why: 'Submissions are rows with a claim id and a 180-second lease. A checkpoint after correctness lets an interrupted grade resume without losing a try.',
  },
  {
    choice: 'Row-level security on a pooled connection',
    over: 'Filtering by user id in application code',
    why: 'Every transaction sets the user’s JWT claims and switches to a restricted role, so the database itself refuses another user’s rows.',
  },
  {
    choice: 'FSRS dates',
    over: 'The fixed 1-2-4-7-14-30 day ladder in the design',
    why: 'Real intervals from each review’s result, and a reveal gate: seeing a due problem’s solution moves its rated review to the next day.',
  },
  {
    choice: 'A manual LeetCode adapter',
    over: 'Scraping or a judging extension',
    why: 'LeetCode has no documented API and its terms forbid scraping. Results are self-reported, and imported code never earns credit.',
  },
  {
    choice: 'Guests created by the server',
    over: 'Opening public sign-up',
    why: 'Each guest is a real isolated account seeded with five days of progress, capped at 10 graded submissions a day and deleted after seven days.',
  },
];

const practices = [
  'A product spec of 43 sections and a build plan of 24 numbered rules came first. The plan was reviewed by an independent agent in rounds, each finding checked against the sources, until the findings were narrow.',
  'Problems were built by parallel coding agents in separate worktrees. Nothing merged until its package calibrated: every approach optimal, every planted wrong answer caught, and no solution text leaking into the games.',
  'Four test layers: Vitest for the pure domain rules, Vitest against a real Postgres test project with a per-user test clock, a calibration run through the grader for every package, and Playwright on desktop and an iPhone profile.',
  'Every grader rule change bumps the grader version and reruns all 1,094 calibration checks locally, at no Sandbox cost.',
  'A decision record keeps every measured choice and every known gap, including the shortcuts the grader still cannot see.',
];

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-theme-accent">
      <span className="font-mono text-theme-fg-dim">{n}</span>
      {children}
    </p>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-2xl font-normal tracking-tight text-theme-fg md:text-3xl">{children}</h2>;
}

function Code({ children }: { children: string }) {
  const parts = children.split('`');
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <code key={i} className="rounded px-1 py-0.5 font-mono text-[0.85em]" style={{ background: 'var(--color-bg-elevated)' }}>
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

const card = 'rounded-2xl p-5';
const cardStyle = { border: '1px solid var(--color-border)', background: 'var(--color-bg-card)' };

function Shot({ src, alt, priority, sizes }: { src: string; alt: string; priority?: boolean; sizes: string }) {
  return (
    <div className="relative aspect-[1360/900] overflow-hidden rounded-2xl" style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg-elevated)' }}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={90} className="object-cover object-top" priority={priority} />
    </div>
  );
}

export function AlgoDojoCaseStudy({ project }: { project: CustomProject }) {
  return (
    <div className="page-enter">
      <section className="mx-auto max-w-[1100px] px-6 pb-12 pt-28 md:pt-32 lg:px-8">
        <Link href="/projects" className="mb-8 inline-flex items-center gap-1.5 text-sm text-theme-fg-muted transition-colors hover:text-theme-accent">
          <ArrowLeft className="h-3.5 w-3.5" /> All Projects
        </Link>

        <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.1em] text-theme-accent">{project.year}</p>
        <h1 className="font-display text-3xl font-normal tracking-tight text-theme-fg md:text-4xl lg:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-theme-fg-muted">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.live && (
            <Button href={project.links.live} external>
              Try it as a guest <ArrowUpRight className="h-4 w-4" />
            </Button>
          )}
        </div>
        <p className="mt-4 max-w-2xl text-sm text-theme-fg-muted">
          One click, no sign-up. A guest starts with five days of sample progress so every step can be tried at once, gets 10 graded submissions a day, and is deleted after seven days.
        </p>
        {project.sourceNote && (
          <p className="mt-3 flex max-w-2xl items-start gap-2 text-sm text-theme-fg-muted">
            <Lock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-theme-fg-dim" aria-hidden />
            {project.sourceNote}
          </p>
        )}
      </section>

      <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
        <Shot
          src={`${IMG}/result-fast.jpg`}
          alt="An AlgoDojo result for Top K Frequent Elements: Optimal on your first try, 51 of 51 tests passed, complexity confirmed at O(n) time and O(n) space, and the next review scheduled"
          sizes="(max-width: 1100px) 100vw, 1100px"
          priority
        />

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className={card} style={cardStyle}>
              <p className="font-display text-2xl text-theme-fg md:text-3xl">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-theme-fg">{s.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-theme-fg-muted">{s.note}</p>
            </div>
          ))}
        </div>
      </div>

      <Section divider className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-20">
          <div className="space-y-4 text-lg leading-relaxed text-theme-fg">
            <p>AlgoDojo is how I prepare for coding interviews. It takes each of the NeetCode 150 problems through four steps, grades my Python for correctness and for time and space complexity, and brings every solved problem back on a spaced schedule until I can write it cold.</p>
            <p className="text-base text-theme-fg-muted">
              The hard part is the grader. Telling an O(n) answer from an O(n log n) one by running it, without ever calling an honest answer slow, took a decision table over six kinds of evidence, three versions of rules, and a calibration suite that every one of the 150 problems has to pass.
            </p>
          </div>

          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-theme-fg-dim">{f.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-theme-fg-muted">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <section className="mx-auto max-w-[1100px] px-6 pb-16 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Eyebrow n="01">The app</Eyebrow>
          <Heading>Train, battle, study and learn</Heading>
          <p className="mt-5 text-base leading-relaxed text-theme-fg-muted">
            Four places, one set of rules. The server owns every clock, rest and credit, so the app behaves the same on a laptop, a tablet and a phone, and offline practice syncs back without counting twice.
          </p>
        </div>
        <div className="mt-12 space-y-16">
          {pages.map((p, i) => (
            <div key={p.title} className={`grid items-center gap-8 md:gap-10 ${i % 2 ? 'md:grid-cols-[1fr_1.7fr]' : 'md:grid-cols-[1.7fr_1fr]'}`}>
              <div className={i % 2 ? 'md:order-2' : undefined}>
                <Shot src={p.src} alt={p.alt} sizes="(max-width: 768px) 100vw, 680px" />
              </div>
              <div>
                <p className="font-mono text-[0.7rem] text-theme-fg-dim">{String(i + 1).padStart(2, '0')} / 04</p>
                <h3 className="mt-1 font-display text-2xl text-theme-fg">{p.title}</h3>
                <p className="mt-2 text-base text-theme-fg">{p.summary}</p>
                <ul className="mt-4 space-y-2.5">
                  {p.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-theme-fg-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-theme-accent" aria-hidden />
                      <span>
                        <Code>{point}</Code>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Section divider className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-20">
          <div>
            <Eyebrow n="02">The problem</Eyebrow>
            <Heading>Solving a problem once is not knowing it</Heading>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-theme-fg-muted">
              <p>
                Grinding a problem list feels like progress until an interviewer asks for one you solved three weeks ago. Reading the answer, nodding, and moving on teaches recognition, not recall. And most practice sites only tell you the tests passed, not that your solution was O(n²) where O(n) was expected.
              </p>
              <p>
                So AlgoDojo is built around two questions: can you produce the optimal solution on your own, under a clock, and can you still do it a week later?
              </p>
            </div>
          </div>

          <div>
            <Eyebrow n="03">The method</Eyebrow>
            <Heading>Four steps per problem, then spaced reviews</Heading>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.step} className={card} style={cardStyle}>
                  <p className="font-mono text-[0.7rem] text-theme-fg-dim">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-sm font-semibold text-theme-fg">{s.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-theme-fg-muted">
              Reviews are a 15-minute recode with the title, hints and old code hidden; design problems get a renamed starter so the class name gives nothing away. A failed review sends the problem back through Rebuild and a fresh Recall. Rests adapt to how a pattern has gone, but never drop below 30 and 60 minutes. All of it is pure domain code, unit tested against a clock passed in as an argument.
            </p>
          </div>

          <div>
            <Eyebrow n="04">The grader</Eyebrow>
            <Heading>Six steps to a complexity verdict</Heading>
            <p className="mt-5 text-base leading-relaxed text-theme-fg-muted">
              Line counts cannot see work done inside a built-in, timing alone is noisy, and memory alone says nothing about time. So no single signal decides. Each one is banded against the problem&rsquo;s accepted bounds, and a decision table combines them.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {grader.map((g, i) => (
                <li key={g.step} className={card} style={i === 4 ? { ...cardStyle, borderColor: 'var(--color-accent)' } : cardStyle}>
                  <p className="font-mono text-[0.7rem] text-theme-fg-dim">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-sm font-semibold text-theme-fg">{g.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">
                    <Code>{g.body}</Code>
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-theme-fg-muted">
              Grading runs after the response from a queue in Postgres: each submission is claimed with a lease, every write is conditioned on that claim, and a checkpoint after the correctness tests lets an interrupted grade pick up where it stopped.
            </p>
          </div>

          <div>
            <Eyebrow n="05">Measured, not guessed</Eyebrow>
            <Heading>The sandbox was chosen by benchmark, and the rules by calibration</Heading>
            <p className="mt-5 text-base leading-relaxed text-theme-fg-muted">
              Before any grading code, both ways of running untrusted Python were tried on the same fixtures, including an infinite loop, a memory bomb and attempts to reach the environment.
            </p>
            <div className="mt-8 overflow-x-auto rounded-2xl" style={{ border: '1px solid var(--color-border)' }}>
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">Grading backend comparison</caption>
                <thead>
                  <tr className="text-[0.7rem] uppercase tracking-[0.08em] text-theme-fg-dim" style={{ background: 'var(--color-bg-elevated)' }}>
                    <th scope="col" className="px-4 py-3 font-semibold">Measure</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Pyodide in Node</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-theme-accent">Vercel Sandbox, shipped</th>
                  </tr>
                </thead>
                <tbody>
                  {backends.map((m) => (
                    <tr key={m.measure} style={{ borderTop: '1px solid var(--color-border)' }}>
                      <td className="px-4 py-2.5 text-xs text-theme-fg">{m.measure}</td>
                      <td className="px-4 py-2.5 text-xs text-theme-fg-muted">{m.a}</td>
                      <td className="px-4 py-2.5 text-xs text-theme-fg">{m.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-12 text-sm font-semibold text-theme-fg">Every rule change is versioned and recalibrated</h3>
            <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">
              Each package carries at least two correct approaches and a set of planted wrong ones: a brute force that must come out suboptimal, an off-by-one that must come out incorrect. A grader change is accepted only when all 1,094 checks across the 150 packages still come out as expected.
            </p>
            <div className="mt-5 space-y-3">
              {versions.map((v) => (
                <div key={v.v} className={`${card} flex gap-4`} style={cardStyle}>
                  <p className="font-mono text-sm text-theme-accent">v{v.v}</p>
                  <p className="text-sm leading-relaxed text-theme-fg-muted">
                    <Code>{v.what}</Code>
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-12 text-sm font-semibold text-theme-fg">The code editor loads only where you code</h3>
            <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">
              Home and Training used to warm the Monaco editor in the background, so every visit downloaded about 1.2 MB of editor files that flashcard and GRE visitors never use. Now only the Battle warms it, during the problem brief, so it is usually ready by the time the clock starts. Measured on a local production build with 4x CPU slowdown, medians of 5 cold loads: Home went from 1,318 kB of JavaScript transferred to 228 kB, total blocking time from 390 ms to 37 ms, and largest contentful paint from 3.3 s to 0.5 s. A Playwright test fails if Home or Training fetches an editor file.
            </p>
          </div>

          <div>
            <Eyebrow n="06">What did not work</Eyebrow>
            <Heading>Six things that broke, kept on the record</Heading>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {failures.map((f) => (
                <div key={f.title} className={card} style={cardStyle}>
                  <h3 className="text-sm font-semibold text-theme-fg">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">
                    <Code>{f.body}</Code>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow n="07">How it was built</Eyebrow>
            <Heading>A spec first, then parallel work that had to pass the grader</Heading>
            <ul className="mt-8 space-y-4">
              {practices.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-theme-fg-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-theme-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Eyebrow n="08">Decisions and tradeoffs</Eyebrow>
            <Heading>What I chose, and what I turned down</Heading>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {decisions.map((d) => (
                <div key={d.choice} className={card} style={cardStyle}>
                  <h3 className="text-sm font-semibold text-theme-fg">{d.choice}</h3>
                  <p className="mt-1 text-xs text-theme-fg-muted">Instead of: {d.over}</p>
                  <p className="mt-3 text-sm leading-relaxed text-theme-fg-muted">{d.why}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow n="09">Next</Eyebrow>
            <Heading>A faster, steadier test pipeline</Heading>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-theme-fg-muted">
              <p>
                A CI workflow now runs the type check, the unit tests, the build, the database tests on their own test project and the Playwright flows in 4 shards on every push to main and every pull request. Next is getting its slowest database tests under their 30 second limit, so every run comes back green.
              </p>
              <p>
                After that: a bot check on guest sign-in, the two practice games still marked Soon, and a human pass over the content the agents wrote.
              </p>
            </div>
          </div>

          <div className={card} style={cardStyle}>
            <p className="text-sm font-semibold text-theme-fg">Try it yourself</p>
            <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">
              Guest mode opens with a Recall and a Rebuild ready, so you can feel the method in five minutes. Submit something slow and see what the grader says.
            </p>
            {project.links.live && (
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={project.links.live} external>
                  Try it as a guest <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section className="pb-20 pt-0">
        <div className="text-center">
          <Button href="/projects" variant="secondary">
            <ArrowLeft className="h-4 w-4" /> Back to All Projects
          </Button>
        </div>
      </Section>
    </div>
  );
}
