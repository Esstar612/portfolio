import { getProjectBySlug } from '@/data/projects';

export const boardProjects = [
  { slug: 'tali', name: 'Tali' },
  { slug: 'algodojo', name: 'AlgoDojo' },
  { slug: 'the-newspaper', name: 'The Newspaper' },
  { slug: 'clause-review', name: 'Clause Review' },
  { slug: 'mommys-heart', name: 'Mommy’s Heart' },
] as const;

export type BoardProject = (typeof boardProjects)[number]['slug'];

export function isBoardProject(slug: string): slug is BoardProject {
  return boardProjects.some((project) => project.slug === slug);
}

export function boardsHref(project?: BoardProject) {
  return project ? `/design/${project}` : '/design';
}

export interface BoardPic {
  src: string;
  width: number;
  height: number;
  label: string;
  alt: string;
  phone: boolean;
}

export interface BoardLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface DesignBoard {
  id: string;
  name: string;
  project: BoardProject;
  problem: string;
  change: string;
  head: 'What changed' | 'The idea';
  pics: readonly BoardPic[];
  links: readonly BoardLink[];
  extra?: boolean;
}

const at = (file: string) => (file.startsWith('/') ? file : `/images/design/${file}`);
const phone = (file: string, label: string, alt: string, width = 600, height = 1298): BoardPic => ({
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

function live(slug: string, label: string): BoardLink {
  const href = getProjectBySlug(slug)?.links.live;
  if (!href) throw new Error(`No live link for ${slug}`);
  return { href, label, external: true };
}

const caseStudy = (slug: string, name: string): BoardLink => ({ href: `/projects/${slug}`, label: `Read the ${name} case study` });
const mhAbout: BoardLink = { href: '/about', label: 'More about my work at Mommy’s Heart' };
const tali = [live('tali', 'Open Tali'), caseStudy('tali', 'Tali')];
const dojo = [live('algodojo', 'Open AlgoDojo'), caseStudy('algodojo', 'AlgoDojo')];
const news = [live('the-newspaper', 'Open The Newspaper'), caseStudy('the-newspaper', 'Newspaper')];
const clause = [live('clause-review', 'Open Clause Review'), caseStudy('clause-review', 'Clause Review')];

export const designBoards: readonly DesignBoard[] = [
  {
    id: 'tali-scan',
    name: 'The scan screen',
    project: 'tali',
    head: 'What changed',
    problem: 'About 11 people left while a scan seemed stuck. The scan was working; the screen gave them no way to tell.',
    change:
      'Three fixed progress lines became a list that fills in with each item as it is read, and “a few seconds” became “about 10 seconds”, so a normal scan no longer looks frozen. A long one says plainly that nothing is stuck.',
    pics: [
      phone('tali-scan-before.webp', 'Board: before', 'Tali’s original scan screen with three fixed progress lines and “Usually takes a few seconds”', 780, 1688),
      phone('tali-scan-after.webp', 'Board: after', 'The new scan screen listing each item as it is found, with “Most receipts take about 10 seconds”', 780, 1688),
    ],
    links: tali,
  },
  {
    id: 'tali-remind',
    name: 'Remind',
    project: 'tali',
    head: 'What changed',
    problem: '“Reminder sent” has to mean a person got one.',
    change:
      'The old button said “Reminder sent” and reached no one: it was an in-app banner, and no phone had notifications on. Now Remind opens the exact message for that one person, and you send it from your own phone. Group messages leave amounts out by default, because people were deleting them by hand before pasting.',
    pics: [
      phone('tali-remind-board.webp', 'Board', 'Board for Coming to you: Arjun has not replied, with Remind and Confirm received buttons', 780, 1688),
      phone('tali-remind-shipped.webp', 'Shipped', 'Shipped checkout: $122.04 owed to Nabila, Arjun marked No reply yet, with Remind and I got it', 780, 1688),
    ],
    links: tali,
  },
  {
    id: 'tali-share',
    name: 'Share first',
    project: 'tali',
    head: 'What changed',
    problem: 'A split does nothing until other people open it.',
    change:
      '“Send the link” sits at the bottom of a new group before anything is added, and friends add their own names when they open it. The organizer also gets a private link of their own to save.',
    pics: [
      phone('tali-share-board.webp', 'Board: just made', 'A new group with nothing added yet and Send the link pinned at the bottom'),
      phone('tali-ready-board.webp', 'Board: ready', 'Ready to share: one link for everyone, and a private organizer link to save'),
    ],
    links: tali,
  },
  {
    id: 'tali-claim',
    name: 'Claim',
    project: 'tali',
    head: 'What changed',
    problem: 'Each friend answers one question: what did I have?',
    change:
      'The structure held: a row per item, its price, and a running total pinned at the bottom. Shared items say who is splitting them and by how much, and each friend sees tax and tip worked out from what they ordered.',
    pics: [
      phone('tali-claim-priya-board.webp', 'Board', 'Board: Priya’s items, with Burrata shared with Jordan at half each and her total pinned at the bottom'),
      phone('/images/projects/tali/claim-mine.jpg', 'Shipped', 'Shipped claim screen: Priya has claimed Chicken Parmesan and owes Nabila $54.13, items plus tax plus tip', 780, 1688),
    ],
    links: tali,
  },
  {
    id: 'algodojo-look',
    name: 'Look and feel',
    project: 'algodojo',
    head: 'What changed',
    problem: 'Learn like a game, battle like an interview.',
    change:
      'This board set the rules for both looks: a dark night theme and a bright day theme, with every colour keeping the same job in each and its contrast checked on the board.',
    pics: [wide('algodojo-identity-board.webp', 'Board', 'AlgoDojo look and feel: the logo, three principles, the night colours with contrast ratios and the day theme', 1600, 1244)],
    links: dojo,
  },
  {
    id: 'algodojo-home',
    name: 'Dojo home',
    project: 'algodojo',
    head: 'What changed',
    problem: 'One button to start. The app decides what is due.',
    change:
      'The layout held. What changed is underneath: the code editor stopped loading on Home, and in a local production build Home’s total blocking time fell from 390 ms to 37 ms and its largest contentful paint from 3.27 s to 0.47 s.',
    pics: [
      wide('algodojo-home-board.webp', 'Board', 'AlgoDojo Home board: today’s goal, one Start training button and four tiles', 1920, 1067),
      wide('algodojo-home-shipped.webp', 'Shipped', 'Shipped AlgoDojo Home with the same goal ring, Start training button and tiles', 1440, 900),
    ],
    links: dojo,
  },
  {
    id: 'algodojo-battle',
    name: 'Battle',
    project: 'algodojo',
    head: 'What changed',
    problem: 'It should feel like the real interview screen.',
    change:
      'The layout held: the problem beside a dark editor. The shipped result says plainly when code passes every test but is slower than an accepted bound, which is the reason the app exists.',
    pics: [
      wide('algodojo-battle-board.webp', 'Board', 'Battle board: the battle plan for rebuilding Rotting Oranges, over the problem and a dark code editor', 1600, 1000),
      wide('algodojo-battle-shipped.webp', 'Shipped', 'Shipped battle screen: Top K Frequent Elements beside the Python editor, Strict · no pausing', 1440, 900),
    ],
    links: dojo,
  },
  {
    id: 'newspaper-ask',
    name: 'The Ask box',
    project: 'the-newspaper',
    head: 'What changed',
    problem: 'You shouldn’t have to choose between searching and asking.',
    change:
      'Search and Ask became one combobox. As you type, an Ask row sits above the matching headlines, and the arrow keys move through both. Answers cite their sources, and each citation is checked against the articles retrieved.',
    pics: [
      wide('newspaper-ask-board.webp', 'Board', 'Newspaper Ask box board: the open box with an Ask row above matching articles', 1920, 1350),
      wide('newspaper-ask-shipped.webp', 'Shipped', 'Shipped Ask box while typing, with headline matches under the Ask row', 1920, 1200),
    ],
    links: news,
  },
  {
    id: 'clause-compare',
    name: 'Two models',
    project: 'clause-review',
    head: 'The idea',
    problem: 'A lawyer should see when the models disagree.',
    change:
      'Both models read the same contract, side by side. The clause where they disagree is marked and listed first, because agreement doesn’t prove either one right.',
    pics: [wide('clause-compare-board.webp', 'Board', 'Two models compared on one contract: three clauses they agree on, and one disagreement marked', 1600, 719)],
    links: clause,
  },
  {
    id: 'mh-case-page',
    name: 'Case page',
    project: 'mommys-heart',
    head: 'The idea',
    problem: 'Open a case and see what it needs from you today.',
    change:
      'Three things that need you sit above everything else. To-dos suggested by AI wait in their own box, and join the list only after someone approves them.',
    pics: [
      wide('mommys-heart-case-page.webp', 'Board: desktop', 'Case overview: what needs you today, the to-do list, and the contacts for the case', 1440, 1250),
      phone('mommys-heart-case-phone.webp', 'Board: phone', 'The same case page on a phone'),
    ],
    links: [mhAbout],
  },
  {
    id: 'mh-triage',
    name: 'Triage',
    project: 'mommys-heart',
    head: 'The idea',
    problem: 'Catch a rule at the moment someone is about to break it.',
    change:
      'Supervised visitation can’t be combined with other services. The page says so at the decision, names both ways out, and keeps Route case off until one is chosen.',
    pics: [wide('mommys-heart-triage.webp', 'Board', 'Triage queue with a service conflict explained and two choices to fix it', 1200, 1208)],
    links: [mhAbout],
  },
  {
    id: 'mh-pipeline',
    name: 'Pipeline',
    project: 'mommys-heart',
    head: 'The idea',
    problem: 'Show supervisors where people get stuck, and be fair about it.',
    change:
      'Every stage shows who moved on, who didn’t and how long it took. Referrals are counted apart, so sending someone to the right place never looks like losing them.',
    pics: [wide('mommys-heart-pipeline.webp', 'Board', 'Referral pipeline report with nine stages, from inquiry to closed', 1440, 1200)],
    links: [mhAbout],
  },
  {
    id: 'mh-restricted',
    name: 'Restricted cases',
    project: 'mommys-heart',
    head: 'The idea',
    problem: 'Some cases are so private that even their existence is sensitive.',
    change:
      'I drew both answers side by side, hiding the case or showing a locked record, with what each is good for and what to watch for, so the team could choose.',
    pics: [wide('mommys-heart-restricted.webp', 'Board: two options', 'Two options for restricted cases, compared across search, lists, reports and links', 1440, 1450)],
    links: [mhAbout],
  },
  {
    id: 'mh-asking',
    name: 'Asking for help',
    project: 'mommys-heart',
    head: 'The idea',
    problem: 'Someone asking for support shouldn’t need to know the right words for it.',
    change: 'Each service says in plain words what it covers, answers save as you go, and “I’m not sure yet” is one of the choices.',
    pics: [phone('mommys-heart-intake-phone.webp', 'Board', 'Intake step: What support do you need, with a plain description under each service')],
    links: [mhAbout],
  },
  {
    id: 'mh-ai',
    name: 'AI summaries',
    project: 'mommys-heart',
    head: 'The idea',
    problem: 'AI can write the draft. A person decides what happens.',
    change: 'Every state is named in words, not only colour, and a proposed action never becomes a task until a reviewer approves it.',
    pics: [wide('mommys-heart-ai-states.webp', 'Board', 'AI case summary and action plan: never generated, generating and pending review', 1440, 1250)],
    links: [mhAbout],
  },
  {
    id: 'algodojo-path',
    name: 'Learning path',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'Show the way through, without locking the doors.',
    change: 'Each topic is a world with a path and a boss at the end. You can start in any world, and search jumps straight to any of the 150 problems.',
    pics: [wide('algodojo-path-board.webp', 'Board', 'AlgoDojo learning path through the Graphs world, with a search box for any problem', 1600, 1333)],
    links: dojo,
  },
  {
    id: 'newspaper-answer',
    name: 'An answer',
    project: 'the-newspaper',
    head: 'The idea',
    extra: true,
    problem: 'An answer is only as good as the article behind it.',
    change: 'The answer and its source sit side by side. The label says it was made from article summaries, and points you to the full story.',
    pics: [wide('newspaper-answer-board.webp', 'Board', 'A cited answer beside the article it came from', 1600, 1125)],
    links: news,
  },
  {
    id: 'newspaper-followup',
    name: 'Follow-ups',
    project: 'the-newspaper',
    head: 'The idea',
    extra: true,
    problem: 'The next question should remember the last one.',
    change: 'The first answer folds up, the next one opens under it, and sources keep their numbers.',
    pics: [wide('newspaper-followup-board.webp', 'Board', 'A follow-up question with the first answer folded above it', 1600, 1125)],
    links: news,
  },
  {
    id: 'clause-flag',
    name: 'A flagged clause',
    project: 'clause-review',
    head: 'The idea',
    extra: true,
    problem: 'A flag is a suggestion. The lawyer decides.',
    change: 'Every flag sits in place in the contract. Three notices stay on every screen, so a flag is never mistaken for a decision.',
    pics: [wide('clause-review-board.webp', 'Board', 'A contract with an expiration date clause flagged in place, its score and excerpt beside it', 1920, 1200)],
    links: clause,
  },
];

export function boardsFor(project?: BoardProject): readonly DesignBoard[] {
  return project ? designBoards.filter((board) => board.project === project) : designBoards.filter((board) => !board.extra);
}

export interface GalleryPic {
  src: string;
  width: number;
  height: number;
  alt: string;
  phone?: boolean;
}

export interface GalleryCell {
  span: 12 | 7 | 6 | 5;
  title: string;
  text: string;
  pics: readonly GalleryPic[];
}

export interface Gallery {
  title: string;
  em: string;
  intro: string;
  links: readonly BoardLink[];
  cells: readonly GalleryCell[];
}

const gp = (file: string, alt: string, width: number, height: number): GalleryPic => ({ src: at(file), alt, width, height });
const gph = (file: string, alt: string, width = 600, height = 1298): GalleryPic => ({ src: at(file), alt, width, height, phone: true });

export const galleries: Record<BoardProject, Gallery> = {
  tali: {
    title: 'One bill,',
    em: 'start to settled',
    intro: 'Tali has 216 boards. These are the ones I’d talk through first, with what changed on the way to a real person’s screen, and why.',
    links: [{ href: '/projects/tali', label: 'Case study' }, live('tali', 'Live app')],
    cells: [
      {
        span: 12,
        title: 'Start, scan, gather, claim, pay',
        text: 'Five screens, in the order a group meets them.',
        pics: [
          gph('tali-home-board.webp', 'Tali home'),
          gph('tali-scan-after.webp', 'Reading the receipt', 780, 1688),
          gph('tali-session-board.webp', 'The group’s expenses so far'),
          gph('tali-claim-priya-board.webp', 'Claiming items'),
          gph('tali-checkout-board.webp', 'Group checkout'),
        ],
      },
      {
        span: 7,
        title: 'Share before anything else',
        text: 'One link for everyone, and a private one for the organizer.',
        pics: [gph('tali-share-board.webp', 'A new group with Send the link at the bottom'), gph('tali-ready-board.webp', 'Ready to share')],
      },
      {
        span: 5,
        title: 'A reminder you send yourself',
        text: 'You see the exact message, and who gets it.',
        pics: [gph('tali-remind-board.webp', 'A reminder addressed to one person', 780, 1688)],
      },
    ],
  },
  algodojo: {
    title: 'Bright to learn,',
    em: 'dark to battle',
    intro: 'AlgoDojo has 142 boards. These are the ones I’d talk through first, with what changed on the way to a real person’s screen, and why.',
    links: [{ href: '/projects/algodojo', label: 'Case study' }, live('algodojo', 'Live app')],
    cells: [
      { span: 6, title: 'Home', text: 'One button starts the day. The app picks what is due.', pics: [gp('algodojo-home-board.webp', 'AlgoDojo Home', 1920, 1067)] },
      { span: 6, title: 'Home at night', text: 'The same layout and mascot, recoloured for late practice.', pics: [gp('algodojo-night-board.webp', 'AlgoDojo Home in the night theme', 1600, 1111)] },
      { span: 12, title: 'A battle', text: 'The problem beside a dark editor, and no mascot in the way.', pics: [gp('algodojo-battle-board.webp', 'A coding battle', 1600, 1000)] },
      { span: 7, title: 'The path', text: 'Every topic is a world you can walk into, in any order.', pics: [gp('algodojo-path-board.webp', 'The learning path', 1600, 1333)] },
      { span: 5, title: 'Flashcards', text: 'Say the answer out loud, then flip.', pics: [gp('algodojo-flashcard-board.webp', 'A flashcard about breadth-first search', 1600, 1000)] },
    ],
  },
  'the-newspaper': {
    title: 'One question,',
    em: 'four screens',
    intro: 'Search and Ask used to be two controls. These boards turn them into one box, and follow a single question through it.',
    links: [{ href: '/projects/the-newspaper', label: 'Case study' }, live('the-newspaper', 'Live app')],
    cells: [
      { span: 6, title: 'At rest', text: 'One box for searching headlines and asking questions.', pics: [gp('newspaper-rest-board.webp', 'The front page with an empty search box', 1600, 1125)] },
      { span: 6, title: 'Typing', text: 'Ask comes first, with matching articles under it.', pics: [gp('newspaper-ask-board.webp', 'Typing a question', 1920, 1350)] },
      { span: 6, title: 'Answered', text: 'The answer and the article it came from, side by side.', pics: [gp('newspaper-answer-board.webp', 'An answer with its source', 1600, 1125)] },
      { span: 6, title: 'Asked again', text: 'The first answer folds up to make room for the next.', pics: [gp('newspaper-followup-board.webp', 'A follow-up question', 1600, 1125)] },
    ],
  },
  'clause-review': {
    title: 'Flag it,',
    em: 'then check it',
    intro: 'Clause Review points a lawyer to the clauses worth checking. These boards are about trust: what the model found, how sure it is, and what it could have missed.',
    links: [{ href: '/projects/clause-review', label: 'Case study' }, live('clause-review', 'Live app')],
    cells: [
      { span: 12, title: 'Reading a contract', text: 'The flag is on the page, and its score and excerpt are beside it.', pics: [gp('clause-review-board.webp', 'A contract with a flagged clause', 1920, 1200)] },
      { span: 12, title: 'Comparing two models', text: 'Where they agree, and the one clause where they don’t.', pics: [gp('clause-compare-board.webp', 'Two models compared', 1600, 719)] },
    ],
  },
  'mommys-heart': {
    title: 'From asking for help',
    em: 'to getting it',
    intro: 'I’ve drawn 66 boards for the case management system I’m building at Mommy’s Heart. These are the ones I’d talk through first. The people and numbers in them are made up.',
    links: [
      { href: '/about', label: 'About my work' },
      { href: '/contact', label: 'Contact me' },
    ],
    cells: [
      {
        span: 5,
        title: 'Applying',
        text: 'Built for a phone, in plain words, with a number to call instead.',
        pics: [gph('mommys-heart-apply-phone.webp', 'Applying for services on a phone'), gph('mommys-heart-intake-phone.webp', 'Choosing what support you need')],
      },
      { span: 7, title: 'Intake', text: 'By phone with staff or online alone. Both make the same record.', pics: [gp('mommys-heart-intake-start.webp', 'Starting an intake by phone or online', 1440, 1043)] },
      { span: 12, title: 'The case page', text: 'What needs you today comes first, and everything else stays one tab away.', pics: [gp('mommys-heart-case-page.webp', 'A case page', 1440, 1250)] },
      { span: 6, title: 'Triage', text: 'A rule is explained at the moment it matters.', pics: [gp('mommys-heart-triage.webp', 'The triage queue', 1200, 1208)] },
      { span: 6, title: 'Pipeline', text: 'Where people wait, and how long.', pics: [gp('mommys-heart-pipeline.webp', 'The referral pipeline', 1440, 1200)] },
      { span: 6, title: 'AI drafts', text: 'Nothing counts until a person has reviewed it.', pics: [gp('mommys-heart-ai-states.webp', 'AI summary states', 1440, 1250)] },
      { span: 6, title: 'Restricted cases', text: 'Two answers to a hard question, compared.', pics: [gp('mommys-heart-restricted.webp', 'Two options for restricted cases', 1440, 1450)] },
    ],
  },
};

export const allIntro =
  'Tali has 216 boards, AlgoDojo has 142 and Mommy’s Heart has 66, many of them states people rarely see. These are the ones I’d talk through first. People and numbers in the Mommy’s Heart boards are made up.';
