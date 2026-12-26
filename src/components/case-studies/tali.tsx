import Link from 'next/link';
import { BoardFigure, ShipBoard } from '@/components/ui';
import { CaseHeader, CaseShell, Facts, Fold, Folds, Lines, MetricTable, Part, Piece, Prose, designBoardsAction } from '@/components/case-studies/case-layout';
import { ScanDemo } from '@/components/case-studies/scan-demo';
import { SplitExplorer } from '@/components/case-studies/split-explorer';
import type { CustomProject } from '@/data/projects';

const IMG = '/images/projects/tali';
const BOARDS = `${IMG}/boards`;
const PHONE = { width: 600, height: 1299, phone: true } as const;

const toc = [
  { id: 'problem', label: 'The problem' },
  { id: 'design', label: 'Design to shipped' },
  { id: 'works', label: 'How it works' },
  { id: 'numbers', label: 'Measured' },
  { id: 'wrong', label: 'What did not work' },
  { id: 'next', label: 'Next' },
];

const facts = [
  { label: 'Role', value: 'Solo: product, design direction, engineering, launch and operations, built by directing AI coding agents' },
  { label: 'Stack', value: 'Next.js, React, TypeScript, PostgreSQL on Supabase, Drizzle, Claude, Vitest, Playwright, Vercel' },
  { label: 'Outcome', value: 'Prototype to production in 9 days. 99.0% item precision on 94 US receipts. Live in an invited beta' },
  { label: 'Checked', value: '1,595 Vitest and about 200 Playwright tests. axe accessibility checks on 25 screens in CI' },
];

const tour = [
  { tag: 'Start', src: `${IMG}/home.jpg`, alt: 'Tali home: scan a receipt, split an expense or plan a night out' },
  { tag: 'Check', src: `${IMG}/review-flagged.jpg`, alt: 'Review receipt: a blurry $1.40 is flagged with a button to use $14.00' },
  { tag: 'Claim', src: `${IMG}/claim-mine.jpg`, alt: 'Tap what you had: each person sees their own total with tax and tip worked out' },
  { tag: 'Settle', src: `${IMG}/checkout-why.jpg`, alt: 'Group checkout: who pays whom, with each amount explained' },
];

const decisions = [
  { choice: 'No accounts', why: 'Guests join with a name and a tap. Identity comes from capability links instead of sign-up.' },
  { choice: 'Integer cents in BigInt', why: 'The engine throws on any non-integer, and property tests prove every split sums exactly.' },
  { choice: 'Refuse to share a receipt that does not add up', why: 'An AI that admits a blurry price beats one that quietly invents a number to make the math work.' },
  { choice: 'Tali never moves money', why: 'People pay the way they already do and mark it sent or received. No bank credentials, nothing to hold.' },
  { choice: 'A web app wrapped for Android', why: 'One codebase serves every phone through a link. A Trusted Web Activity puts the same app on Google Play.' },
];

export function TaliCaseStudy({ project }: { project: CustomProject }) {
  return (
    <CaseShell
      toc={toc}
      header={
        <>
          <CaseHeader
            title={project.title}
            lead="Split a bill from one link. Scan the receipt, everyone taps what they had, and tax, tip and payments come out exact to the cent. No accounts, no app."
            actions={[...(project.links.live ? [{ label: 'Split a bill', href: project.links.live }] : []), designBoardsAction('tali')]}
            note={
              <>
                The code is private while Tali is in beta. <Link href="/contact">Message me</Link> and I’ll walk you through it.
              </>
            }
          />
          <Facts items={facts} />
        </>
      }
      hero={
        <section className="board pics strip" tabIndex={0} aria-label="Four screens, from start to settled">
          {tour.map((shot, i) => (
            <BoardFigure
              key={shot.src}
              label={shot.tag}
              src={shot.src}
              alt={shot.alt}
              width={780}
              height={1688}
              phone
              priority={i < 2}
              sizes="250px"
              figureWidth="min(250px, 100%)"
            />
          ))}
        </section>
      }
    >
      <Part id="problem" title="One person pays, then spends a week chasing people" first>
        <Prose>
          <p className="prose">
            Splitting evenly is unfair when one person had a salad and another had the steak. Splitting by item means doing arithmetic from a receipt by hand. Most apps for this ask everyone at the table to install something first, and most people won’t.
          </p>
          <p className="prose">So the bar was this: a guest with only a link and their name can claim their items and see an exact total in under a minute.</p>
        </Prose>
      </Part>

      <Part id="design" title="Design to shipped" lead="I direct the design on boards made in Claude Design, then build it and change it when real use says the board was wrong. Three of those changes.">
        <Piece title="A scan that looked stuck">
          <p className="prose">
            From December 16 to 22, 77 scans were opened and 35 became a split. About 11 people left while a scan was still running. The scan was working, but the screen showed three fixed lines and then nothing moved, so there was no way to tell.
          </p>
          <p className="prose">
            The new screen shipped on December 23. Items stream in as Tali reads them, the status line names each one, and it says up front that most receipts take about 10 seconds. Play both and watch the middle.
          </p>
          <div className="board" style={{ padding: 32 }}>
            <ScanDemo />
          </div>
          <div className="board ship-grid" style={{ padding: 32 }}>
            <BoardFigure label="Board: the old screen" src={`${BOARDS}/board-ScanningBefore.webp`} alt="The old scan screen: three fixed steps under Tali is reading your receipt" {...PHONE} sizes="(max-width: 820px) 80vw, 240px" />
            <BoardFigure label="Board: the redesign" src={`${BOARDS}/board-Scanning.webp`} alt="The redesigned scan screen: Found Caesar Salad, with each item and price listed as it is read" {...PHONE} sizes="(max-width: 820px) 80vw, 240px" />
            <BoardFigure label="Live, Dec 21, before the redesign" src={`${BOARDS}/live-Scanning-reading.webp`} alt="The live scan screen on December 21: Reading the items, Finding tax and tip, Checking it adds up" {...PHONE} sizes="(max-width: 820px) 80vw, 240px" />
          </div>
          <p className="prose">
            Speed was a separate change. Scans moved to a lower reasoning effort on the model: the median live scan took 8.8 s before December 23 and 5.9 s from then to December 26, over 19 scans. Whether fewer people now leave while waiting is not measured yet.
          </p>
        </Piece>

        <Piece title="A reminder that reached no one">
          <p className="prose">
            Remind used to say “Reminder sent” while sending nothing to anybody: it showed a banner inside Tali, and no phone had push notifications turned on. Since December 21 it opens a one-to-one message in your own messaging app, and Tali no longer reports a send it cannot see.
          </p>
          <p className="prose">
            Group messages leave amounts out unless you turn them on. Amounts were being deleted by hand before pasting into a group chat, so nobody is embarrassed in front of friends.
          </p>
          <div className="board ship-grid" style={{ padding: 32 }}>
            <BoardFigure label="Board" src={`${BOARDS}/board-Remind.webp`} alt="Coming to you: Arjun owes $76.92 with Remind and Confirm received, Tolu has marked $45.12 sent" {...PHONE} sizes="(max-width: 820px) 80vw, 240px" />
            <BoardFigure label="Live, Dec 21" src={`${BOARDS}/live-Remind-reminder-sent.webp`} alt="Group checkout on December 21: after a tap, Arjun’s button reads Reminder sent" {...PHONE} sizes="(max-width: 820px) 80vw, 240px" />
          </div>
        </Piece>

        <Piece title="Share first, details later">
          <p className="prose">
            A split is only useful once someone else opens it. Since December 13 a new group puts “Send the link” in reach before a single expense exists, and friends add their own names when they arrive, so the organizer no longer types everyone in first.
          </p>
          <p className="prose">
            The measure is whether a second person opens the split. From December 19 to 21, splits where someone tapped share were opened by a friend 6 of 15 times, against 1 of 38 without a share tap. From December 15 to 26, 34 of 188 splits from ads reached a friend.
          </p>
          <ShipBoard
            name="New group"
            board={[
              { src: `${BOARDS}/board-CreateSession.webp`, alt: 'New group: name it, and who’s in is optional', ...PHONE },
              { src: `${BOARDS}/board-GroupJustMade.webp`, alt: 'Nabila’s Birthday just made, with Send the link pinned at the bottom', ...PHONE },
            ]}
            shipped={[
              { src: `${BOARDS}/live-CreateSession-new-group.webp`, alt: 'New group on December 21, with names optional', ...PHONE },
              { src: `${BOARDS}/live-GroupJustMade-empty-group.webp`, alt: 'Lisbon trip just made on December 21, with Scan a receipt first and Send the link below', ...PHONE },
            ]}
            shippedLabel="Live, Dec 21"
          />
          <ShipBoard
            name="Split this bill"
            board={[{ src: `${BOARDS}/board-Claim.webp`, alt: 'Split this bill: your name, how Tali works, and Send the link to the table before anyone claims', ...PHONE }]}
            shipped={[{ src: `${BOARDS}/live-Claim-split-this-bill.webp`, alt: 'Split this bill on December 21: your name, how Tali works, and Send the link to the table', ...PHONE }]}
            shippedLabel="Live, Dec 21"
          />
        </Piece>
      </Part>

      <Part id="works" title="How it works" lead="Open the parts you care about.">
        <Folds>
          <Fold title="A receipt becomes payments in six steps, and the model does one">
            <p>
              Snap, read, check, claim, divide, settle. Claude reads the paper into a Zod schema and is told to copy amounts as printed and ignore any instructions on the receipt. The engine reconciles items against the printed total and suggests the fix. A receipt that does not add up cannot be shared.
            </p>
          </Fold>
          <Fold title="Every share adds back to the receipt">
            <p>
              Integer cents in BigInt with largest-remainder rounding. 18 fast-check properties generate random bills by the hundred and check that every split sums exactly. Postgres check constraints repeat the rules. Try it:
            </p>
            <SplitExplorer />
          </Fold>
          <Fold title="The payment plan holds still">
            <p>
              A fresh “fewest payments” plan can change who pays whom after someone has already sent money. The planner freezes any payment that was sent or received and keeps the previous plan whenever it still balances, iterating to a fixpoint in at most 50 steps.
            </p>
          </Fold>
          <Fold title="Two people can claim the last item at once">
            <p>
              Every write runs in one transaction that locks the session row, checks the version the client expected, re-plans settlement and writes an audit event. Payments move through a five-state machine, and race tests pin specific interleavings.
            </p>
          </Fold>
          <Fold title="No accounts, still safe">
            <p>
              Links carry 32 random bytes and only their SHA-256 hashes are stored. Private tokens travel in the URL fragment, so they never reach logs. A phone let in by approval is limited for 24 hours unless the original phone confirms.
            </p>
          </Fold>
          <Fold title="AI spend has a ceiling">
            <p>
              The worst-case cost of the model and every fallback is reserved before each call, then settled to the real token count, under a $25 daily cap with per-group and per-device limits. At a limit, people see why and can type the items in.
            </p>
          </Fold>
          <Fold title="Live updates leak nothing">
            <p>The realtime channel carries a version number and nothing else. Phones that hear it refetch their own authorized snapshot over HTTPS, and a 30-second poll covers missed messages.</p>
          </Fold>
          <Fold title="Checked on every change">
            <p>
              1,595 Vitest tests, including tests against a real Postgres, and about 200 Playwright tests on a phone-sized screen. CI runs typecheck, lint, the tests, a production build and a smoke test on every push.
            </p>
            <p>
              axe checks WCAG 2.1 A and AA on 25 screens. Its first run flagged 34 elements on 9 screens, 28 for colour contrast and 6 for buttons whose accessible name did not match their label; all are fixed. It runs on every push to main and pull request that changes UI files.
            </p>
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

      <Part id="numbers" title="Measured on 94 US receipts">
        <MetricTable
          caption="Receipt reading on 94 US receipts"
          columns={['Receipt reading', 'Result']}
          rows={[
            { label: 'Item precision', values: ['99.0%'] },
            { label: 'Item recall', values: ['98.5%'] },
            { label: 'Prices exact to the cent', values: ['99.7%'] },
            { label: 'Median time', values: ['5.7 s'] },
            { label: 'Cost per receipt', values: ['$0.024'] },
          ]}
          note="From the December 1 offline evaluation, before scans moved to a lower reasoning effort. In tests the model is replaced by fixtures, and the server refuses to start in fixture mode in production."
        />
      </Part>

      <Part id="wrong" title="What did not work">
        <Folds>
          <Fold title="The first savings figure flattered the app">
            <p>“3 payments instead of 12” compared against one payment per expense. Measured against debts that were already netted between pairs, it is 3 instead of 6, and that is the number Tali shows.</p>
          </Fold>
          <Fold title="International receipts still miss">
            <p>Receipts with tax already in the prices added up only 70.4% of the time. They stay out of accuracy claims until the holdout set is run.</p>
          </Fold>
          <Fold title="Budget reservations used an estimated price">
            <p>Reserving spend at an estimate could undercount a fallback to a pricier model. Reservations now use each model’s real price across the whole fallback chain.</p>
          </Fold>
          <Fold title="Refund chains can still wobble the plan">
            <p>With chained refunds the planner can reorder open payments between runs. Sent and received payments never move, so it is listed as a known issue.</p>
          </Fold>
        </Folds>
      </Part>

      <Part id="next" title="What is not done yet">
        <Lines
          items={[
            'Run the 59-receipt holdout set, including 13 international receipts.',
            'Measure whether fewer people leave while a scan runs.',
            'Finish Google Play closed testing for the Android app.',
            'Add a staging environment and field performance data.',
          ]}
        />
      </Part>
    </CaseShell>
  );
}
