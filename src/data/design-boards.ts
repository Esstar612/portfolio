import { getProjectBySlug } from '@/data/projects';

export const boardProjects = [
  { slug: 'tali', name: 'Tali' },
  { slug: 'algodojo', name: 'AlgoDojo' },
  { slug: 'favorite-places', name: 'Favorite Places' },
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
const places = [live('favorite-places', 'Open Favorite Places'), caseStudy('favorite-places', 'Favorite Places')];
const CR = '/images/projects/clause-review';
const DB = '/images/projects/algodojo/boards';
const FP = '/images/projects/favorite-places';
const fpShot = (file: string, alt: string) => phone(`${FP}/${file}`, 'Shipped', alt, 824, 1830);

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
      'The new direction set one identity for the whole app: Kata, a small sensei who reacts to what you do, a day and a night theme for learning, a dark editor for battles, and one palette and type pairing. Every screen then built from the same shared pieces: pressable buttons, answer choices, status chips and a colour and emblem for each algorithm world.',
    pics: [
      wide(`${DB}/board-Direction-identity.webp`, 'Board: identity', 'AlgoDojo’s new direction: Kata’s reactions, learning by day and by night beside a dark coding battle, the colour palette and the two type styles', 1600, 2333),
      wide(`${DB}/board-Direction-pieces.webp`, 'Board: shared components', 'Shared pieces: pressable buttons, answer choices, status chips and a progress bar, the twelve algorithm worlds with their emblems, and four principles', 1600, 1396),
    ],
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
      wide(`${DB}/board-Home.webp`, 'Board', 'AlgoDojo Home board: Kata’s greeting, today’s goal ring, one Start training button and four tiles', 1600, 1244),
      wide(`${DB}/live-Home.webp`, 'Shipped', 'Shipped AlgoDojo Home with the same goal ring, Start training button and tiles', 1600, 1000),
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
      'The layout held: the problem and its tabs on the left, a dark editor on the right, and a clock that does not pause. The shipped result says plainly when code is correct but slow, which is the reason the app exists.',
    pics: [
      wide(`${DB}/board-BattleLookup.webp`, 'Board', 'Battle board: Rotting Oranges with the Look it up tab open, three syntax answers with Save as card, beside the dark editor', 1600, 1000),
      wide('/images/projects/algodojo/result-slow.jpg', 'Shipped', 'Shipped battle: Top K Frequent Elements graded correct, but slower than an accepted bound, with 14:51 left', 2720, 1800),
    ],
    links: dojo,
  },
  {
    id: 'algodojo-path',
    name: 'Learning path',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'Every topic is a world you can walk into.',
    change: 'The algorithms side is 13 worlds, each a winding path of lessons, games and problems, and every world ends in a boss.',
    pics: [wide(`${DB}/board-Path.webp`, 'Board', 'The Graphs world as a winding path of nodes with boss crowns, Kata on the current problem, and a mastery panel', 1600, 1897)],
    links: dojo,
  },
  {
    id: 'algodojo-games',
    name: 'Practice games',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'Reading a solution feels like learning. Using it is.',
    change: 'Eight games and a boss for every world, ordered from easiest to hardest in five stages, from spotting the pattern to beating the boss. Two more games are marked Soon.',
    pics: [wide(`${DB}/board-Practice.webp`, 'Board', 'Practice: a game picked for you, Flashcard Dojo, Daily mix and Walkthroughs, and all games easiest to hardest in five stages', 1600, 2187)],
    links: dojo,
  },
  {
    id: 'algodojo-boss',
    name: 'Boss fight',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'A topic should end with something to beat.',
    change: 'Three phases and three lives. A rematch brings new examples, so remembering the answers won’t help. The Graph Labyrinth is the first full encounter; the other 12 worlds end in simpler boss rounds.',
    pics: [wide(`${DB}/board-BossEncounter.webp`, 'Board', 'The Graph Labyrinth boss: Kata versus the boss, 3 phases, 3 lives, Enter the Labyrinth', 1600, 1200)],
    links: dojo,
  },
  {
    id: 'algodojo-lab',
    name: 'Solution Lab',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'After a miss, the next step should be obvious.',
    change: 'It explains the idea beside the code, flags the usual mistakes, and asks you to write your own Battle Plan. That plan is the only help you get when you rebuild it.',
    pics: [wide(`${DB}/board-SolutionLab.webp`, 'Board', 'Solution Lab for Longest Substring: the sliding window idea in four steps beside the best Python solution', 1600, 1111)],
    links: dojo,
  },
  {
    id: 'algodojo-grading',
    name: 'Grading',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'When the check isn’t sure, it should say so.',
    change: 'Passing the tests and being fast enough are separate results. If the automatic check can’t decide, an AI check reads the exact code you submitted, and you can leave while it works.',
    pics: [wide(`${DB}/board-GradeResult.webp`, 'Board', 'Tests passed, checking your complexity: an AI check is reading the frozen code beside it', 1600, 1000)],
    links: dojo,
  },
  {
    id: 'algodojo-reviews',
    name: 'Seal wall',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'What you earned should stay earned.',
    change: 'Every mastered problem becomes a seal you keep. The chip under it shows how well it’s holding up, and a failed review offers two ways back.',
    pics: [wide(`${DB}/board-Reviews.webp`, 'Board', 'Your seal wall: 24 problem seals with Mastered, Retained, Due today and Needs review chips, and a panel for 3Sum', 1600, 1892)],
    links: dojo,
  },
  {
    id: 'algodojo-gre',
    name: 'GRE Quant',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'Let people try it before asking for anything.',
    change: 'A question sits beside the headline, and the first drill needs no account.',
    pics: [wide(`${DB}/board-GreFront.webp`, 'Board', 'GRE front page board: Practice GRE Quant until it sticks, with a quantitative comparison question beside it', 1600, 1000)],
    links: dojo,
  },
  {
    id: 'algodojo-states',
    name: 'No dead ends',
    project: 'algodojo',
    head: 'The idea',
    extra: true,
    problem: 'An empty screen still owes you a next step.',
    change: 'Every empty, waiting and error state says what happened and offers a way on. Kata’s mood sets the tone before you read a word.',
    pics: [wide(`${DB}/board-EdgeStates.webp`, 'Board', 'Thirteen empty, waiting and error states: all caught up, everything resting, offline, no results, couldn’t save, pencils down and a loading layout', 1600, 1759)],
    links: dojo,
  },
  {
    id: 'fp-plan',
    name: 'A plan from your places',
    project: 'favorite-places',
    head: 'What changed',
    problem: 'Plan an outing using only the places you’ve saved.',
    change:
      'The plan kept the board’s shape: stops in order with times, a route map, and the travel between them. Each stop says why it was picked, in words from your own notes and tags, and every agent deploy is gated on 192 scored eval runs.',
    pics: [
      phone('fp-plan-results-board.webp', 'Board', 'Board: Your outing, three stops from your saved places with times, a route map and a reason for each stop'),
      fpShot('v2-plan-result.jpg', 'Shipped plan: coffee by the water, then art, with a route map, walking time and a reason for each stop from your notes'),
    ],
    links: places,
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
      wide('newspaper-ask-shipped.webp', 'Shipped', 'Shipped Ask box in the light theme while typing Christmas, with five headline matches under the Ask row', 1920, 1200),
    ],
    links: news,
  },
  {
    id: 'clause-flag',
    name: 'A flagged clause',
    project: 'clause-review',
    head: 'What changed',
    extra: true,
    problem: 'A flag is a suggestion. The lawyer decides.',
    change:
      'The results screen shipped as drawn: each flag sits in place in the contract, with its clause type and score, and the side panel gives the clause type’s definition. Three notices stay on every screen, so a flag is never mistaken for a decision.',
    pics: [
      wide('cr-results-board.webp', 'Board', 'Clause Review results board: an Expiration Date flag at 0.98 in a marketing agreement, with the flag list on the left and the excerpt on the right', 1600, 1438),
      wide(`${CR}/results.jpg`, 'Shipped', 'Shipped results for a 7-page marketing agreement, with each flag, its score and the clause definition', 2200, 1375),
    ],
    links: clause,
  },
  {
    id: 'clause-compare',
    name: 'Two models',
    project: 'clause-review',
    head: 'What changed',
    problem: 'A lawyer should see when the models disagree.',
    change:
      'Both models read the same contract, side by side. The clause where they disagree is marked and listed first, because agreement doesn’t prove either one right.',
    pics: [
      wide('cr-compare-board.webp', 'Board', 'Two models compared on one contract: three clauses they agree on, and one disagreement marked', 1600, 975),
      wide(`${CR}/compare.jpg`, 'Shipped', 'Shipped comparison of both models on one contract, with the disagreements first', 2200, 1375),
    ],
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
    extra: true,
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
    id: 'clause-recall',
    name: 'High recall',
    project: 'clause-review',
    head: 'What changed',
    extra: true,
    problem: 'A wider net has a price, and the page should say it.',
    change:
      'High recall shows many more flags, and the page says what that costs: on validation, about 1 correct flag in 22 for the tuned legal-BERT, against about 1 in 1.5 at Balanced. It also names the clause types that still miss the 90% recall target.',
    pics: [
      wide('cr-high-recall-board.webp', 'Board', 'High recall board: 10 flags in 43 segments, a warning that each flag is less likely to be right, and the clause types still below target', 1600, 1375),
      wide(`${CR}/high-recall.jpg`, 'Shipped', 'Shipped High recall view with the same warning and many more flags', 2200, 1375),
    ],
    links: clause,
  },
  {
    id: 'clause-unscored',
    name: 'Not classified',
    project: 'clause-review',
    head: 'The idea',
    extra: true,
    problem: 'Text the model never scored must not look cleared.',
    change:
      'A segment the model could not score is marked Not classified, listed first under Must read, and shown in red in the contract. Pages read with OCR are labelled where they start.',
    pics: [wide('cr-scanned-board.webp', 'Board', 'A scanned contract with one segment marked Not classified: read this, and page labels for the pages read with OCR', 1600, 1375)],
    links: clause,
  },
  {
    id: 'clause-phone',
    name: 'On a phone',
    project: 'clause-review',
    head: 'What changed',
    extra: true,
    problem: 'The same review has to work on a small screen.',
    change: 'The flag list becomes a row of chips, and the selected flag sits in a sheet at the bottom with Previous and Next.',
    pics: [
      phone('cr-phone-board.webp', 'Board', 'Clause Review on a phone: the three notices, 3 flags in 43 segments, and the first flag in the contract'),
      phone(`${CR}/mobile.jpg`, 'Shipped', 'Shipped phone layout of the results screen', 900, 1947),
    ],
    links: clause,
  },
  {
    id: 'clause-errors',
    name: 'When something goes wrong',
    project: 'clause-review',
    head: 'The idea',
    extra: true,
    problem: 'An error should say what to do next.',
    change: 'Each message sits next to what caused it and names a way forward, and the contract you added is kept.',
    pics: [wide('cr-errors-board.webp', 'Board', 'Error messages for text that is too long, a file that is too large, a PDF that will not open, no text found and an unreachable server', 1600, 1368)],
    links: clause,
  },
  {
    id: 'fp-trace',
    name: 'How I got this',
    project: 'favorite-places',
    head: 'What changed',
    extra: true,
    problem: 'You should be able to check how a plan was made.',
    change: 'One tap opens every tool call the agent made, in order, and what each one found, so a plan can be checked instead of taken on trust.',
    pics: [
      phone('fp-plan-reasoning-board.webp', 'Board', 'Board: How I got this, six tool calls in order with what each one found'),
      fpShot('v2-plan-trace.jpg', 'Shipped How I got this, listing every tool call and its result'),
    ],
    links: places,
  },
  {
    id: 'fp-clarify',
    name: 'One quick question',
    project: 'favorite-places',
    head: 'What changed',
    extra: true,
    problem: 'A vague request deserves a question, not a guess.',
    change:
      'Below a confidence threshold the agent asks one question, with quick answers drawn from your own places, then goes straight to the plan. On held-out cases it asked when it should 5 times in 6 on Claude and 6 in 6 on GPT, and never asked when it didn’t need to.',
    pics: [
      phone('fp-plan-clarify-board.webp', 'Board', 'Board: Somewhere nice gets one quick question, with answers like Great coffee and A view'),
      fpShot('v2-plan-question.jpg', 'Shipped clarifying question with quick answers from your tags and categories'),
    ],
    links: places,
  },
  {
    id: 'fp-nomatch',
    name: 'Nothing fits',
    project: 'favorite-places',
    head: 'The idea',
    extra: true,
    problem: 'It should say no instead of inventing a place.',
    change: 'When none of your saved places fit, the app says so, suggests what your places are better for, and offers to change the request or save a new place.',
    pics: [phone('fp-plan-no-match-board.webp', 'Board', 'Board: None of your places fit late-night karaoke, with what your places are better for')],
    links: places,
  },
  {
    id: 'fp-ask',
    name: 'Search or ask',
    project: 'favorite-places',
    head: 'What changed',
    extra: true,
    problem: 'Finding a place shouldn’t need the right keyword.',
    change:
      'The search box also takes a question. Gemini answers from your places, each match shows its evidence, a quote from your note or the tag that matched, and Plan with these turns the matches into an outing.',
    pics: [
      phone('fp-places-aisearch-board.webp', 'Board', 'Board: somewhere quiet to work, 2 of your 5 places fit, each with the note or tag that matched'),
      fpShot('v2-ask.jpg', 'Shipped answer to somewhere quiet to work, with the evidence under each place'),
    ],
    links: places,
  },
  {
    id: 'fp-summary',
    name: 'Notes summary',
    project: 'favorite-places',
    head: 'What changed',
    extra: true,
    problem: 'Long notes are hard to use when you’re about to go.',
    change: 'Gemini turns freeform notes into three short answers: why you liked it, tips, and the best time to go.',
    pics: [
      phone('fp-detail-summary-board.webp', 'Board', 'Board: Blue Bottle Coffee notes with an AI summary of why you liked it, tips and the best time to go'),
      fpShot('v2-summary.jpg', 'Shipped place detail with the same three-part summary'),
    ],
    links: places,
  },
  {
    id: 'fp-add',
    name: 'Add a place',
    project: 'favorite-places',
    head: 'The idea',
    extra: true,
    problem: 'Saving a place starts with finding it.',
    change: 'Search Google Places or drop a pin on the map. If you’ve already saved somewhere within 60 metres, the sheet says so before you save it twice.',
    pics: [
      phone('fp-add-search-board.webp', 'Board: search', 'Board: autocomplete for Ferry, noting that Blue Bottle Coffee is saved there'),
      phone('fp-add-picked-board.webp', 'Board: picked', 'Board: Ferry Building picked on the map, with You’ve already saved Blue Bottle Coffee inside'),
    ],
    links: places,
  },
  {
    id: 'fp-guest',
    name: 'Guest first',
    project: 'favorite-places',
    head: 'What changed',
    extra: true,
    problem: 'Anyone should be able to try it in one tap.',
    change: 'Continue as guest opens five sample places in San Francisco with no account, and creating an account later keeps them.',
    pics: [
      phone('fp-sign-in-board.webp', 'Board', 'Board: Save the places you love. Let AI plan the outing, with Continue as guest first'),
      fpShot('v2-sign-in.jpg', 'Shipped sign-in screen with Continue as guest and 5 sample places in San Francisco'),
    ],
    links: places,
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
  span: 12 | 7 | 6 | 5 | 4;
  title: string;
  text: string;
  pics: readonly GalleryPic[];
}

export interface GalleryGroup {
  title: string;
  em: string;
  lights?: boolean;
  cells: readonly GalleryCell[];
}

export type Gallery = { intro: string; links: readonly BoardLink[] } & ({ title: string; em: string; cells: readonly GalleryCell[] } | { groups: readonly GalleryGroup[] });

export function galleryGroups(gallery: Gallery): readonly GalleryGroup[] {
  return 'groups' in gallery ? gallery.groups : [{ title: gallery.title, em: gallery.em, cells: gallery.cells }];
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
    intro: 'AlgoDojo has 142 boards. These are the ones I’d talk through first, with what changed on the way to a real person’s screen, and why.',
    links: [{ href: '/projects/algodojo', label: 'Case study' }, live('algodojo', 'Live app')],
    groups: [
      {
        title: 'Meet',
        em: 'Kata',
        cells: [
          { span: 7, title: 'The logo is the mascot', text: 'One face for the app icon, the menu and every screen in between.', pics: [gp(`${DB}/board-Logo.webp`, 'The AlgoDojo logo by day, by night, stacked, in one colour and knocked out', 1600, 1144)] },
          {
            span: 5,
            title: 'Kata reacts to you',
            text: 'A hello on day one, and a cheer when you finish a lesson or beat a boss.',
            pics: [gph(`${DB}/board-Phone-Welcome.webp`, 'Hi, I’m Kata, the first screen'), gph(`${DB}/board-Phone-GreDrillDone.webp`, 'A cleared topic, with Kata celebrating')],
          },
        ],
      },
      {
        title: 'One day',
        em: 'in the dojo',
        cells: [
          { span: 6, title: 'Home', text: 'One button starts the day. The app picks what is due.', pics: [gp(`${DB}/board-Home.webp`, 'AlgoDojo Home', 1600, 1244)] },
          { span: 6, title: 'Home at night', text: 'The same layout and mascot, recoloured for late practice.', pics: [gp(`${DB}/board-HomeNight.webp`, 'AlgoDojo Home in the night theme', 1600, 1111)] },
          { span: 6, title: 'The session', text: 'Warm up, one battle, then cool down. The app picks it, so there is nothing to plan.', pics: [gp(`${DB}/board-Session.webp`, 'Today’s training: flashcards, Predict the Move, a Rotting Oranges battle, a Stack Simulator cool-down and a wrap-up', 1600, 1000)] },
          { span: 6, title: 'The finish', text: 'What you trained, and what comes back next.', pics: [gp(`${DB}/board-Finish.webp`, 'Session complete: a strong 25 minutes', 1600, 1111)] },
        ],
      },
      {
        title: 'Learn it',
        em: 'by playing',
        cells: [
          { span: 4, title: 'Predict the Move', text: 'Which pointer should move?', pics: [gp(`${DB}/board-PredictMove.webp`, 'Predict the Move, a sorted array with the L and R pointers to step', 1600, 1000)] },
          { span: 4, title: 'Stack Simulator', text: 'You are the stack.', pics: [gp(`${DB}/board-StackSim.webp`, 'Stack Simulator, a row of brackets to push or pop beside an empty stack', 1600, 1000)] },
          { span: 4, title: 'Complexity Challenge', text: 'Sort each task by how it grows.', pics: [gp(`${DB}/board-BigO.webp`, 'Complexity Challenge, a task card above five growth-rate bins', 1600, 1000)] },
          { span: 4, title: 'Code Builder', text: 'Put the lines in order. Two don’t belong.', pics: [gp(`${DB}/board-CodeBuilder.webp`, 'Code Builder for Contains Duplicate, with lines to place and two decoys', 1600, 1000)] },
          { span: 4, title: 'Walkthrough', text: 'See what each line does to the data.', pics: [gp(`${DB}/board-Walkthrough.webp`, 'A Two Sum walkthrough, step one of seven', 1600, 1000)] },
          { span: 4, title: 'Lesson', text: 'Drag n up and watch the work grow.', pics: [gp(`${DB}/board-Lesson.webp`, 'A Big O lesson comparing step counts at 100 items', 1600, 1111)] },
          { span: 12, title: 'A boss at the end of the world', text: 'Three phases, three lives, and new examples every rematch.', pics: [gp(`${DB}/board-BossEncounter.webp`, 'The Graph Labyrinth boss: three phases and three lives', 1600, 1200)] },
        ],
      },
      {
        title: 'Then the',
        em: 'lights go down',
        lights: true,
        cells: [
          { span: 12, title: 'A battle', text: 'The problem beside a dark editor, and no mascot in the way.', pics: [gp(`${DB}/board-BattleLookup.webp`, 'A coding battle: problem on the left, dark editor on the right, 15 minutes on the clock', 1600, 1000)] },
          { span: 6, title: 'The grade', text: 'Correct and fast enough are two separate answers.', pics: [gp(`${DB}/board-GradeResult.webp`, 'Tests passed, complexity still being checked', 1600, 1000)] },
          { span: 6, title: 'The review', text: 'The title stays hidden, so the name can’t give the pattern away.', pics: [gp(`${DB}/board-ReviewBrief.webp`, 'A review brief with the title hidden', 1600, 1000)] },
        ],
      },
      {
        title: 'Proof',
        em: 'that it stuck',
        cells: [
          { span: 6, title: 'Progress', text: 'XP shows how much you train. Belts show what you can solve.', pics: [gp(`${DB}/board-MyProgress.webp`, 'Progress: road to 70, belt, minutes trained and mastery by world', 1600, 2242)] },
          { span: 6, title: 'The seal wall', text: 'A seal is yours for good. The chip under it shows how well it’s holding up.', pics: [gp(`${DB}/board-Reviews.webp`, 'The seal wall: 24 mastered problems and how well each is holding up', 1600, 1892)] },
        ],
      },
      {
        title: 'The same dojo,',
        em: 'for GRE Quant',
        cells: [
          { span: 12, title: 'The front page', text: 'A question you can try before you sign up for anything.', pics: [gp(`${DB}/board-GreFront.webp`, 'The public GRE front page, with a sample question beside the headline', 1600, 1000)] },
          { span: 6, title: 'GRE Home', text: 'A second subject, built from the same parts.', pics: [gp(`${DB}/board-GreHome.webp`, 'GRE Home with today’s session and four ways to practice', 1600, 1433)] },
          { span: 6, title: 'A worked solution', text: 'Why it works, what to watch out for, and how to check it.', pics: [gp(`${DB}/board-GreDrill.webp`, 'A drill answer with a worked solution, the common trap and a check', 1600, 1111)] },
        ],
      },
      {
        title: 'No',
        em: 'dead ends',
        cells: [
          { span: 7, title: 'Empty, waiting and wrong', text: 'Each one says what happened and gives you somewhere to go.', pics: [gp(`${DB}/board-EdgeStates.webp`, 'Thirteen empty, waiting and error states, each with a next step', 1600, 1759)] },
          { span: 5, title: 'Coming back', text: 'What piled up, and a pace you choose.', pics: [gp(`${DB}/board-Recovery.webp`, 'You were away 5 days. No guilt. What piled up, and the problems that waited', 1600, 1111)] },
        ],
      },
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
  'favorite-places': {
    title: 'Ask for an outing,',
    em: 'get your own places back',
    intro:
      'Favorite Places has 37 boards, every state of the Plan screen among them. These are the ones I’d talk through first, with the shipped screen beside each board where there is one.',
    links: [{ href: '/projects/favorite-places', label: 'Case study' }, live('favorite-places', 'Live app')],
    cells: [
      {
        span: 12,
        title: 'Plan an outing, every state',
        text: 'Ask, answer one question if the request is vague, wait, get the plan, then see how it was made.',
        pics: [
          gph('fp-plan-empty-board.webp', 'Plan an outing: where to today?'),
          gph('fp-plan-clarify-board.webp', 'One quick question'),
          gph('fp-plan-thinking-board.webp', 'Putting your Saturday together'),
          gph('fp-plan-results-board.webp', 'Your outing, three stops'),
          gph('fp-plan-reasoning-board.webp', 'How I got this'),
        ],
      },
      {
        span: 7,
        title: 'Add a place, map first',
        text: 'Search or drop a pin. A place you already saved is flagged before you save it again.',
        pics: [gph('fp-add-search-board.webp', 'Searching for a place'), gph('fp-add-picked-board.webp', 'A place picked on the map')],
      },
      {
        span: 5,
        title: 'When nothing fits',
        text: 'It says so, instead of inventing a place.',
        pics: [gph('fp-plan-no-match-board.webp', 'None of your places fit this one')],
      },
      {
        span: 5,
        title: 'Notes into answers',
        text: 'Why you liked it, tips, and the best time to go.',
        pics: [gph('fp-detail-summary-board.webp', 'An AI summary of your notes')],
      },
      {
        span: 7,
        title: 'The light theme',
        text: 'The same screens, drawn again for light.',
        pics: [gph('fp-light-places-board.webp', 'The places list in the light theme'), gph('fp-light-plan-results-board.webp', 'A plan in the light theme')],
      },
    ],
  },
  'clause-review': {
    title: 'Flag it,',
    em: 'then check it',
    intro:
      'Clause Review has 8 boards, one for each step a lawyer takes and the versions that go wrong. They are about trust: what the model found, how sure it is, and what it could have missed.',
    links: [{ href: '/projects/clause-review', label: 'Case study' }, live('clause-review', 'Live app')],
    cells: [
      { span: 12, title: 'Reading the results', text: 'Each flag sits in the contract, with its score and excerpt beside it.', pics: [gp('cr-results-board.webp', 'Results with an Expiration Date flag', 1600, 1438)] },
      { span: 6, title: 'Adding a contract', text: 'Paste text or drop a PDF, then pick a model and how wide to cast the net.', pics: [gp('cr-start-board.webp', 'The start screen', 1600, 1250)] },
      { span: 6, title: 'Waking the server', text: 'The first review after a quiet spell can take up to a minute, and the screen says so.', pics: [gp('cr-loading-board.webp', 'Waking up the model server', 1600, 1250)] },
      { span: 7, title: 'High recall', text: 'Many more flags, and what each one is worth.', pics: [gp('cr-high-recall-board.webp', 'High recall results with a warning', 1600, 1375)] },
      { span: 5, title: 'On a phone', text: 'The selected flag sits in a sheet at the bottom.', pics: [gph('cr-phone-board.webp', 'Results on a phone')] },
      { span: 6, title: 'Comparing two models', text: 'Where they agree, and the one clause where they don’t.', pics: [gp('cr-compare-board.webp', 'Two models compared', 1600, 975)] },
      { span: 6, title: 'A scanned PDF', text: 'Text the model never scored is marked, and has to be read.', pics: [gp('cr-scanned-board.webp', 'A segment marked Not classified', 1600, 1375)] },
      { span: 12, title: 'When something goes wrong', text: 'Each message sits next to what caused it, and the contract is kept.', pics: [gp('cr-errors-board.webp', 'Error messages', 1600, 1368)] },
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
  'Tali has 216 boards, AlgoDojo has 142, Mommy’s Heart has 66 and Favorite Places has 37, many of them states people rarely see. These are the ones I’d talk through first. People and numbers in the Mommy’s Heart boards are made up.';
