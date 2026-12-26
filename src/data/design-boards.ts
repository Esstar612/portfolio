import { getProjectBySlug } from '@/data/projects';

export interface BoardPic {
  src: string;
  width: number;
  height: number;
  label: string;
  alt: string;
  phone: boolean;
}

export interface DesignBoard {
  id: string;
  name: string;
  project: string;
  slug: string;
  problem: string;
  change: string;
  pics: readonly BoardPic[];
  live: { href: string; label: string };
}

const at = (file: string) => (file.startsWith('/') ? file : `/images/design/${file}`);
const phone = (file: string, label: string, alt: string, width = 780, height = 1688): BoardPic => ({
  src: at(file),
  width,
  height,
  label,
  alt,
  phone: true,
});
const wide = (file: string, label: string, alt: string, width: number, height: number): BoardPic => ({
  src: at(file),
  width,
  height,
  label,
  alt,
  phone: false,
});

function liveUrl(slug: string): string {
  const live = getProjectBySlug(slug)?.links.live;
  if (!live) throw new Error(`No live link for ${slug}`);
  return live;
}

export const designBoards: readonly DesignBoard[] = [
  {
    id: 'tali-scan',
    name: 'The scan screen',
    project: 'Tali',
    slug: 'tali',
    problem: 'About 11 people left while a scan seemed stuck. The scan was working; the screen gave them no way to tell.',
    change:
      'Three fixed progress lines became a list that fills in with each item as it is read, and “a few seconds” became “about 10 seconds”, so a normal scan no longer looks frozen. A long one says plainly that nothing is stuck.',
    pics: [
      phone('tali-scan-before.webp', 'Board: before', 'Tali’s original scan screen with three fixed progress lines and “Usually takes a few seconds”'),
      phone('tali-scan-after.webp', 'Board: after', 'The new scan screen listing each item as it is found, with “Most receipts take about 10 seconds”'),
    ],
    live: { href: liveUrl('tali'), label: 'Open Tali' },
  },
  {
    id: 'tali-remind',
    name: 'Remind',
    project: 'Tali',
    slug: 'tali',
    problem: '“Reminder sent” has to mean a person got one.',
    change:
      'The old button said “Reminder sent” and reached no one: it was an in-app banner, and no phone had notifications on. Now Remind opens the exact message for that one person, and you send it from your own phone. Group messages leave amounts out by default, because people were deleting them by hand before pasting.',
    pics: [
      phone('tali-remind-board.webp', 'Board', 'Board for Coming to you: Arjun has not replied, with Remind and Confirm received buttons'),
      phone('tali-remind-shipped.webp', 'Shipped', 'Shipped checkout: $122.04 owed to Nabila, Arjun marked No reply yet, with Remind and I got it'),
    ],
    live: { href: liveUrl('tali'), label: 'Open Tali' },
  },
  {
    id: 'tali-claim',
    name: 'Claim',
    project: 'Tali',
    slug: 'tali',
    problem: 'Each friend answers one question: what did I have?',
    change:
      'The board’s structure held: a row per item, its price, and a total pinned at the bottom. In the shipped screen each friend taps what they had and sees their own total, with tax and tip worked out from what they ordered.',
    pics: [
      phone('tali-claim-board.webp', 'Board', 'Board for Split this bill: the organizer’s view with How Tali works and the first item to claim'),
      phone('/images/projects/tali/claim-mine.jpg', 'Shipped', 'Shipped claim screen: Priya has claimed Chicken Parmesan and owes Nabila $54.13, items plus tax plus tip'),
    ],
    live: { href: liveUrl('tali'), label: 'Open Tali' },
  },
  {
    id: 'algodojo-recall',
    name: 'Recall',
    project: 'AlgoDojo',
    slug: 'algodojo',
    problem: 'The last step should feel like the real interview: from memory, on a clock.',
    change:
      'Step 4 opens on a battle plan before the clock starts: 15 minutes, strict, no pausing, with your notes and the solution locked. The shipped battle keeps the board’s layout, a problem beside a dark editor.',
    pics: [
      wide('algodojo-recall-board.webp', 'Board', 'AlgoDojo Recall board: the battle plan for Rotting Oranges over a locked notes tab and a dark editor', 1920, 1200),
      wide('algodojo-battle-shipped.webp', 'Shipped', 'Shipped battle screen: Top K Frequent Elements beside the Python editor, Strict · no pausing', 1440, 900),
    ],
    live: { href: liveUrl('algodojo'), label: 'Open AlgoDojo' },
  },
  {
    id: 'algodojo-home',
    name: 'Dojo home',
    project: 'AlgoDojo',
    slug: 'algodojo',
    problem: 'One button to start. The app decides what is due.',
    change:
      'The layout held. What changed is underneath: the code editor stopped loading on Home, and in a local production build Home’s total blocking time fell from 390 ms to 37 ms and its largest contentful paint from 3.27 s to 0.47 s.',
    pics: [
      wide('algodojo-home-board.webp', 'Board', 'AlgoDojo Home board: today’s goal, one Start training button and four tiles', 1920, 1067),
      wide('algodojo-home-shipped.webp', 'Shipped', 'Shipped AlgoDojo Home with the same goal ring, Start training button and tiles', 1440, 900),
    ],
    live: { href: liveUrl('algodojo'), label: 'Open AlgoDojo' },
  },
  {
    id: 'algodojo-front',
    name: 'The GRE front page',
    project: 'AlgoDojo',
    slug: 'algodojo',
    problem: 'A visitor should try a real question before anyone asks them to sign up.',
    change:
      'The front page opens on a real question from the app, and a 6-question drill starts with no account. The drill is graded in the browser so the first question shows at once; the answers are sent only to the guest the click created.',
    pics: [
      wide('algodojo-gre-board.webp', 'Board', 'AlgoDojo GRE front page board: Practice GRE Quant until it sticks, beside a quantitative comparison question', 1920, 1200),
      wide('algodojo-gre-shipped.webp', 'Shipped', 'Shipped GRE front page with a real question and the Try a 6-question drill button', 1920, 1200),
    ],
    live: { href: liveUrl('algodojo'), label: 'Open AlgoDojo' },
  },
  {
    id: 'newspaper-ask',
    name: 'The Ask box',
    project: 'The Newspaper',
    slug: 'the-newspaper',
    problem: 'You shouldn’t have to choose between searching and asking.',
    change:
      'Search and Ask became one combobox. As you type, an Ask row sits above the matching headlines, and the arrow keys move through both. Answers cite their sources, and each citation is checked against the articles retrieved.',
    pics: [
      wide('newspaper-ask-board.webp', 'Board', 'Newspaper Ask box board: the open box with an Ask row above matching articles', 1920, 1350),
      wide('newspaper-ask-shipped.webp', 'Shipped', 'Shipped Ask box while typing, with headline matches under the Ask row', 1920, 1200),
    ],
    live: { href: liveUrl('the-newspaper'), label: 'Open The Newspaper' },
  },
  {
    id: 'clause-review',
    name: 'Reviewing a long contract',
    project: 'Clause Review',
    slug: 'clause-review',
    problem: 'A lawyer reading a long contract needs to get from one flag to the next fast, and not trust the flags too much.',
    change:
      'Flags are listed by clause type beside the contract, and J and K step between them. Every result says that a flag is a suggestion for a lawyer to check, and that unflagged text is not cleared.',
    pics: [
      wide('clause-review-board.webp', 'Board', 'Clause Review board: 3 flags in 43 segments, the first flag highlighted in the contract and its score beside it', 1920, 1200),
    ],
    live: { href: liveUrl('clause-review'), label: 'Open Clause Review' },
  },
  {
    id: 'favorite-places-trace',
    name: 'How I got this',
    project: 'Favorite Places',
    slug: 'favorite-places',
    problem: 'If an agent plans your outing, you should be able to see how it got there.',
    change:
      '“How I got this” lists every tool call the agent made, in order, with what each one found, so a plan can be checked against your own saved places.',
    pics: [
      phone('favorite-places-trace-board.webp', 'Board', 'Favorite Places board: How I got this, six tool calls in order with what each found', 824, 1784),
      phone('/images/projects/favorite-places/v2-plan-trace.jpg', 'Shipped', 'Shipped app: How I got this under a two-stop outing, listing six tool calls', 824, 1830),
    ],
    live: { href: liveUrl('favorite-places'), label: 'Open Favorite Places' },
  },
];

export interface CaptionedBoard extends BoardPic {
  caption: string;
}

const mh = (file: string, label: string, alt: string, caption: string, width: number, height: number): CaptionedBoard => ({
  ...wide(`mommys-heart-${file}.webp`, label, alt, width, height),
  caption,
});

export const mommysHeartBoards: readonly CaptionedBoard[] = [
  mh(
    'summary-review',
    'Board: AI case summary',
    'Board: an AI Case Summary labelled pending professional review, each point tagged with the staff note it came from, and a Mark summary as reviewed button',
    'An AI-written summary says it is pending professional review, ties each point to the staff note it came from, and waits for a person to mark it reviewed.',
    800,
    690,
  ),
  mh(
    'summary-history',
    'Board: summary history',
    'Board: AI Case Summary history with a version list, the source records each version read, the reviewer’s edits and decision',
    'Each version shows which records it read, what the reviewer removed or added, and their decision, with a comparison against the current one.',
    1200,
    1100,
  ),
  mh(
    'triage',
    'Board: triage queue',
    'Board: a program director’s triage queue, with a routing decision blocked because supervised visitation can’t be combined with other services',
    'A program director routes intake summaries. When a rule blocks the choice, the screen says why and offers two ways forward.',
    1200,
    1208,
  ),
  mh(
    'draft-for-review',
    'Board: draft for attorney review',
    'Board: an AI-drafted petition outline marked for attorney review, not for filing, with bracketed facts and a facts-to-verify checklist',
    'An AI-drafted outline says it is for attorney review, not for filing, and brackets every fact still to be checked.',
    1200,
    1083,
  ),
  mh(
    'funder-report',
    'Board: funder report',
    'Board: a funder report filled from staff data, with a Fix before sending list above the headline counts',
    'A funder report fills itself from what staff already enter and lists the gaps to fix before it is sent.',
    1200,
    1042,
  ),
];
