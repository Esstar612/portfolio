import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tag } from '@/components/ui/tag';
import { Section } from '@/components/ui/section';
import { SplitExplorer } from '@/components/case-studies/split-explorer';
import type { CustomProject } from '@/data/projects';

const IMG = '/images/projects/tali';

const stats = [
  { value: '99.0%', label: 'receipt item precision', note: '98.5% recall and 99.7% of prices exact to the cent, on 94 US receipts' },
  { value: '$0.024', label: 'per receipt scan', note: 'median 5.7 s, with spend reserved before every model call' },
  { value: '9 days', label: 'prototype to production', note: 'a clickable design prototype on Nov 23, live at talisplit.com by Dec 1' },
  { value: '1,797', label: 'automated tests', note: '1,595 Vitest, including tests against a real Postgres, plus 202 Playwright tests on a phone-sized screen' },
];

const facts = [
  { label: 'Role', value: 'Solo: product, design direction, engineering, launch and operations, built by directing AI coding agents' },
  { label: 'Status', value: 'Live in an invited beta at talisplit.com; the Android app is in Google Play closed testing' },
  { label: 'Built with', value: 'Next.js 16, React 19, TypeScript, PostgreSQL on Supabase, Drizzle, Claude, Vercel, Sentry, Resend' },
  { label: 'Size', value: '49 pages, 69 API handlers, 25 tables, 26 migrations and 57,700 lines of TypeScript across 260+ commits' },
];

const tour = [
  { src: `${IMG}/home.jpg`, caption: 'Home. Scan a receipt, split one expense, plan a night out, or just describe what happened. No account, no download.' },
  { src: `${IMG}/review-flagged.jpg`, caption: 'Tali reads the receipt, then admits doubt: a blurry $1.40 is flagged with the one fix that makes the total match exactly.' },
  { src: `${IMG}/review-matched.jpg`, caption: 'Tip as a group percent, equally or by what each person ordered. Sharing stays locked until the receipt adds up.' },
  { src: `${IMG}/ready.jpg`, caption: 'One link for the table and a private organizer link to keep. Friends open it in any browser.' },
  { src: `${IMG}/claim-mine.jpg`, caption: 'Each person taps what they had and sees their total with tax and tip already worked out.' },
  { src: `${IMG}/claim-live.jpg`, caption: 'Claims appear on everyone’s phone as they happen, with a nudge for whoever has not finished.' },
  { src: `${IMG}/checkout-why.jpg`, caption: 'Checkout shows who pays whom, why each amount is what it is, and how many payments were saved.' },
  { src: `${IMG}/ask.jpg`, caption: 'Tell Tali: a sentence becomes a draft expense to check before it is added. The model drafts; the engine does the math.' },
  { src: `${IMG}/currency.jpg`, caption: 'US dollars or Nigerian naira, chosen from the visitor’s country, with tip presets to match each currency.' },
];

const pipeline = [
  { step: 'Snap', body: 'A photo in JPEG, PNG, WebP or HEIC. The server checks its type from the bytes, caps its size, rotates and resizes it with sharp.' },
  { step: 'Read', body: 'Claude reads items, tax, fees, gratuity and total into a Zod schema. It is told to copy amounts as printed and ignore any instructions on the paper.' },
  { step: 'Check', body: 'The engine reconciles the items against the printed total and suggests the fix. A receipt that does not add up cannot be shared.' },
  { step: 'Claim', body: 'Everyone opens one link and taps what they had. Items can be shared, and every phone updates live.' },
  { step: 'Divide', body: 'Tax and tip follow what each person ordered, in integer cents with largest-remainder rounding, so shares sum to the receipt exactly.' },
  { step: 'Settle', body: 'A planner turns balances into the fewest payments and keeps any payment someone has already acted on fixed. The whole group exports to Excel or Google Sheets.' },
];

const hard = [
  {
    n: '05',
    eyebrow: 'A plan that holds still',
    title: 'Fewest payments, without reshuffling the ones people already sent',
    body: [
      'A fresh “fewest payments” plan can change who pays whom every time someone adds an expense, even after a payment was sent. That breaks trust fast.',
      'The planner runs in six passes: refunds first, then reusing the previous legs, then greedy matching from the largest debtor to the largest creditor, each run first for people whose totals are final. Legs that were sent or received are frozen. A stability step keeps the previous plan whenever it still balances and otherwise iterates to a fixpoint, at most 50 steps. The greedy pass adds at most n−1 payments for n people.',
      'One correction worth keeping: the “3 payments instead of N” figure was first measured against one payment per expense, which overstated the saving. It now compares against pairwise-netted debts, so the sample group reads “3 instead of 6”, not “3 instead of 12”.',
    ],
  },
  {
    n: '06',
    eyebrow: 'Many phones, one bill',
    title: 'Concurrency on shared money, with an audit trail per version',
    body: [
      'Two people claim the last item at once; one marks a payment sent while another adds an expense. Every write runs in one transaction that locks the session row, checks the client’s expected version, uses one database clock, re-plans settlement, writes audit events and bumps the version.',
      'Payments move through an explicit five-state machine with rules for who may act, and every action is idempotent. Race tests pin specific interleavings, such as an expense landing just before someone confirms the old amount.',
    ],
  },
  {
    n: '07',
    eyebrow: 'No accounts, still safe',
    title: 'Capability links that resist takeover',
    body: [
      'Anyone with the link can join with only a name. That is the product’s edge, and the risk: a person’s spot must not be taken, and they must get back in on a new phone.',
      'Slugs are 22 random characters and tokens 32 random bytes. Only SHA-256 hashes are stored; links that must be shown again are sealed with AES-256-GCM. Private tokens travel in the URL fragment, so they never reach logs or referrers. A phone let in by approval is limited for 24 hours unless the original phone confirms, and cannot sign other phones out or approve anyone meanwhile.',
    ],
  },
  {
    n: '08',
    eyebrow: 'AI spend with a ceiling',
    title: 'A free public app that calls a paid model, and cannot run away',
    body: [
      'Before each call, the worst-case cost of the primary model and every fallback is reserved under a Postgres advisory lock, then settled to the real token count. On top: a $25 global daily cap, 20 scans per group per day, and hourly limits per device and per network, keyed on a hashed IP.',
      'When a limit is hit, people see why and when scanning returns, and can type the items in instead. Production AI spend to date is $0.16.',
    ],
  },
  {
    n: '09',
    eyebrow: 'Live updates that leak nothing',
    title: 'The realtime channel carries a version number and nothing else',
    body: [
      'After a write, the server broadcasts only { version } on a channel named by an HMAC of the slug. Phones that hear it refetch their own authorized snapshot over HTTPS, so authorization lives in one place. Signing out a phone or replacing a link rotates the channel.',
      'Every table has row-level security with Supabase’s client roles revoked, so the realtime provider cannot read data even if asked. A 30-second poll covers missed messages.',
    ],
  },
];

const failures = [
  {
    title: 'The first savings figure flattered the app',
    body: '“3 payments instead of 12” compared against one payment per expense. Measured against pairwise-netted debts it is 3 instead of 6, and that is the number it shows now.',
  },
  {
    title: 'Budget reservations used an estimated price',
    body: 'Reserving spend at an estimate could undercount a fallback to a pricier model. Reservations now use each model’s real price across the whole fallback chain.',
  },
  {
    title: 'Refund chains can still wobble the plan',
    body: 'In a rare case with chained refunds, the planner can reorder open payments between runs. Sent and received payments never move, so it is listed as a known issue rather than hidden.',
  },
  {
    title: 'International receipts still miss',
    body: 'Receipts with tax already included in prices added up only 70.4% of the time in evaluation. They are kept out of launch claims until the holdout set is run.',
  },
];

const decisions = [
  { choice: 'No accounts', over: 'Sign-up for everyone, or optional accounts', why: 'Guests join with a name and a tap, which apps that need an install and a login cannot match. Identity is solved with capability links instead.' },
  { choice: 'Integer cents in BigInt', over: 'Floating-point money', why: 'The engine throws on any non-integer. Postgres check constraints repeat the rules, and property tests prove every split sums exactly.' },
  { choice: 'Refuse to share a receipt that does not add up', over: 'Letting the model “fix” totals', why: 'An AI that admits a blurry price beats one that quietly invents a number to make the math work.' },
  { choice: 'Tali never moves money', over: 'Built-in payments', why: 'People pay the way they already do and mark it sent or received. No money transmission, no bank credentials, nothing to hold.' },
  { choice: 'Opus for receipts, for now', over: 'A cheaper model from day one', why: 'At beta volume the cost is cents. The strategy review chose to fix budget accounting first and revisit the model at about ten times the scans.' },
  { choice: 'A web app wrapped for Android', over: 'A native app', why: 'One codebase serves every phone through a link. A Trusted Web Activity with Digital Asset Links puts the same app on Google Play.' },
];

const buildSteps = [
  'Built by directing AI coding agents, Claude Code and Cursor: the MVP from a clickable design prototype in four days, then repeated whole-codebase review passes and a multi-agent strategy review.',
  'Engineering then ran as parallel workstreams, one agent per git worktree and branch (payments, authorization, AI, identity, observability, QA), coordinated by a shared rulebook and a tracker, merged and checked by an independent QA pass.',
  'QA merges added “expected-fail” tests that pinned open defects until they were fixed. 18 fast-check properties check the money engine; race tests pin concurrency bugs.',
  'CI on every push runs typecheck, lint, the Vitest suite against Postgres 18, a production build and a production-server smoke test. The build fails if a migration is missing or a production setting is malformed.',
  'Growth is measured, not guessed: search landing pages for splitting the bill, split expenses, roommates and trips each lead with the action that search implies, and every start is credited to the first page the browser landed on that day, so the stats page shows each landing page’s start rate.',
  'Operations are written down: eight runbooks for AI spend, backups, deletion, rollback, environment isolation, incidents, key separation and migration safety. 100% uptime over the last 30 days, checked every 5 minutes.',
];

const next = [
  'Run the 59-receipt holdout set, including 13 international receipts, before any accuracy claim beyond US receipts.',
  'Finish Google Play closed testing and send the Android app for production review.',
  'Split the one token key into separate keys for tokens, channel names and photo URLs, as the key-separation runbook describes.',
  'Add a staging environment and field performance data; neither exists yet.',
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

const card = 'rounded-2xl p-5';
const cardStyle = { border: '1px solid var(--color-border)', background: 'var(--color-bg-card)' };

function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div
      className="relative aspect-[390/844] w-full overflow-hidden rounded-[1.6rem]"
      style={{ border: '5px solid var(--color-bg-elevated)', boxShadow: '0 20px 50px rgba(0,0,0,0.25)' }}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 640px) 80vw, 260px" quality={90} className="object-cover object-top" priority={priority} />
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-theme-fg-muted">
          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-theme-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function TaliCaseStudy({ project }: { project: CustomProject }) {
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
              Split something <ArrowUpRight className="h-4 w-4" />
            </Button>
          )}
        </div>
        {project.sourceNote && (
          <p className="mt-5 flex max-w-2xl items-start gap-2 text-sm text-theme-fg-muted">
            <Lock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-theme-fg-dim" aria-hidden />
            {project.sourceNote}
          </p>
        )}
      </section>

      <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl" style={{ border: '1px solid var(--color-border)' }}>
          <Image
            src={project.thumbnail}
            alt="Tali on three phones: the home screen, claiming items from a receipt, and the group checkout"
            fill
            sizes="(max-width: 1100px) 100vw, 1100px"
            quality={90}
            className="object-cover"
            priority
          />
        </div>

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
            <p>
              Tali splits a shared bill from one link. Photograph the receipt, send the link to the table, and everyone taps what they had. Tax and tip are worked out for them, and the group gets the fewest payments that settle it.
            </p>
            <p className="text-base text-theme-fg-muted">
              Nobody installs anything or makes an account. Tali keeps the tally and never touches the money: people pay each other the way they already do, then mark it sent or received.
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
          <Heading>One dinner, from the photo to who pays whom</Heading>
          <p className="mt-5 text-base leading-relaxed text-theme-fg-muted">
            Captured from the app with its test data, on a 390-pixel phone. Groups, one-time splits and two-person tabs all share the same engine.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {tour.map((t, i) => (
            <figure key={t.src} className="mx-auto w-full max-w-[280px]">
              <Phone src={t.src} alt={t.caption} priority={i < 3} />
              <figcaption className="mt-4 text-sm leading-relaxed text-theme-fg-muted">{t.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Section divider className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-20">
          <div>
            <Eyebrow n="02">The problem</Eyebrow>
            <Heading>One person pays, then spends a week doing arithmetic and chasing people</Heading>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-theme-fg-muted">
              <p>
                Splitting evenly is unfair when one person had a salad and another had the steak. Splitting by item means someone reads the receipt line by line, shares out tax and tip by hand, and rounds in a way that never quite adds up. Then they chase everyone.
              </p>
              <p>
                The apps that solve this ask every friend at the table to install something and sign up first, and most of them will not. So the bar was: a guest with nothing but a link and their name has to be able to claim their items and see an exact total in under a minute, and the organizer has to be able to trust the number.
              </p>
            </div>
          </div>

          <div>
            <Eyebrow n="03">How a receipt becomes payments</Eyebrow>
            <Heading>Six steps, and the model only does one of them</Heading>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pipeline.map((p, i) => (
                <li key={p.step} className={card} style={i === 2 ? { ...cardStyle, borderColor: 'var(--color-accent)' } : cardStyle}>
                  <p className="font-mono text-[0.7rem] text-theme-fg-dim">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-sm font-semibold text-theme-fg">{p.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">{p.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 overflow-x-auto rounded-2xl" style={{ border: '1px solid var(--color-border)' }}>
              <table className="w-full min-w-[420px] text-left text-sm">
                <caption className="sr-only">Receipt reading evaluation on 94 US receipts</caption>
                <thead>
                  <tr className="text-[0.7rem] uppercase tracking-[0.08em] text-theme-fg-dim" style={{ background: 'var(--color-bg-elevated)' }}>
                    <th scope="col" className="px-4 py-3 font-semibold">Receipt reading, 94 US receipts</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Item precision', '99.0%'],
                    ['Item recall', '98.5%'],
                    ['Prices exact to the cent', '99.7%'],
                    ['Printed totals read exactly', '100%'],
                    ['Median latency', '5.7 s'],
                    ['Cost per receipt', '$0.024'],
                  ].map(([m, v]) => (
                    <tr key={m} style={{ borderTop: '1px solid var(--color-border)' }}>
                      <td className="px-4 py-2.5 text-xs text-theme-fg">{m}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-theme-fg">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-theme-fg-muted">
              From the repository&rsquo;s evaluation record, run with an offline harness. In tests the model is replaced by fixtures, and the server refuses to start in fixture mode in production.
            </p>
          </div>

          <div>
            <Eyebrow n="04">Exact to the cent</Eyebrow>
            <Heading>Every share adds back to the receipt, every time</Heading>
            <p className="mt-5 text-base leading-relaxed text-theme-fg-muted">
              Splitting $100 three ways, or 8.875% tax across shared plates, cannot lose or invent a cent. Rounding each person&rsquo;s share on its own usually does one or the other. Try it.
            </p>
            <div className="mt-8">
              <SplitExplorer />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-theme-fg-muted">
              Percentages use basis points with half-up rounding, also in BigInt. 18 fast-check properties generate random bills by the hundred and check that every split sums exactly, and Postgres check constraints refuse negative amounts or a discount larger than its line.
            </p>
          </div>

          {hard.map((h) => (
            <div key={h.n}>
              <Eyebrow n={h.n}>{h.eyebrow}</Eyebrow>
              <Heading>{h.title}</Heading>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-theme-fg-muted">
                {h.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}

          <div>
            <Eyebrow n="10">What did not work</Eyebrow>
            <Heading>Four results kept on the record</Heading>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {failures.map((f) => (
                <div key={f.title} className={card} style={cardStyle}>
                  <h3 className="text-sm font-semibold text-theme-fg">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow n="11">How it was built</Eyebrow>
            <Heading>Nine days, 336 prompts, and a QA pass that did not trust the agents</Heading>
            <Bullets items={buildSteps} />
          </div>

          <div>
            <Eyebrow n="12">Decisions and tradeoffs</Eyebrow>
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
            <Eyebrow n="13">Next</Eyebrow>
            <Heading>What is not done yet</Heading>
            <Bullets items={next} />
          </div>

          <div className={card} style={cardStyle}>
            <p className="text-sm font-semibold text-theme-fg">Try it with your own receipt</p>
            <p className="mt-2 text-sm leading-relaxed text-theme-fg-muted">
              Open Tali on your phone, scan any receipt, and send the link to a second phone to watch claims arrive live. The source is private; I am happy to walk through it.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.links.live && (
                <Button href={project.links.live} external>
                  Open talisplit.com <ArrowUpRight className="h-4 w-4" />
                </Button>
              )}
              <Button href="/contact" variant="secondary">
                Ask for a walkthrough
              </Button>
            </div>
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
