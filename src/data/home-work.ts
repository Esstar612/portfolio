import type { ShotSpec } from '@/components/ui/shot';

export type WorkKey = 'tali' | 'dojo' | 'news' | 'clause' | 'places';
export type Lens = 'fs' | 'fd' | 'fe' | 'be' | 'ai';

export interface WorkItem {
  key: WorkKey;
  name: string;
  slug: string;
  live: string;
  code?: string;
  text: string;
  tags: readonly string[];
  shipped: readonly ShotSpec[];
  board: readonly ShotSpec[];
}

const phone = { width: 780, height: 1688, phone: true } as const;

export const work: Record<WorkKey, WorkItem> = {
  tali: {
    key: 'tali',
    name: 'Tali',
    slug: 'tali',
    live: 'https://talisplit.com',
    text: 'Split a bill from one link: scan the receipt, everyone taps what they had, and tax, tip and payments come out exact to the cent. No accounts, no app.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase'],
    shipped: [
      { src: '/images/projects/tali/claim-mine.jpg', alt: 'tap what you had, with the total owed at the bottom', ...phone },
      { src: '/images/projects/tali/checkout.jpg', alt: 'group checkout, showing what Sam owes and how it was worked out', ...phone },
    ],
    board: [
      { src: '/images/home/tali-claim-board.webp', alt: 'split this bill, with how Tali works in three steps and the first item to claim', width: 600, height: 1299, phone: true },
      { src: '/images/home/tali-remind-board.webp', alt: 'coming to you, with a reminder button and a payment marked sent', width: 600, height: 1299, phone: true },
    ],
  },
  dojo: {
    key: 'dojo',
    name: 'AlgoDojo',
    slug: 'algodojo',
    live: 'https://algodojo-nu.vercel.app',
    text: 'A NeetCode 150 trainer that grades Python for correctness and Big O in isolated microVMs, then brings every solved problem back until it can be written cold.',
    tags: ['Next.js', 'React', 'TypeScript', 'Python', 'PostgreSQL'],
    shipped: [{ src: '/images/projects/algodojo/home.jpg', alt: 'AlgoDojo Home, with the mascot Kata, today’s goal and one Start training button', width: 2720, height: 1800 }],
    board: [{ src: '/images/home/algodojo-home-board.webp', alt: 'AlgoDojo Home, with the mascot Kata, today’s goal and one Start training button', width: 1280, height: 996 }],
  },
  news: {
    key: 'news',
    name: 'The Newspaper',
    slug: 'the-newspaper',
    live: 'https://newspaper-kohl.vercel.app',
    code: 'https://github.com/Esstar612/newspaper',
    text: 'A front page for the New York Times and the BBC that answers questions with cited sources, measured on labelled questions before it shipped.',
    tags: ['Next.js', 'TypeScript', 'RAG', 'Pinecone', 'Claude'],
    shipped: [{ src: '/images/home/newspaper-ask-live.webp', alt: 'the Ask box open while typing, with an Ask option above matching articles', width: 1280, height: 800 }],
    board: [{ src: '/images/home/newspaper-ask-board.webp', alt: 'the Ask box open while typing, with an Ask option above matching articles', width: 1280, height: 900 }],
  },
  clause: {
    key: 'clause',
    name: 'Clause Review',
    slug: 'clause-review',
    live: 'https://clause-review-alpha.vercel.app',
    code: 'https://github.com/Esstar612/cuad-clause-classifier',
    text: 'Points a lawyer to the contract clauses worth checking. I fine-tuned a legal-BERT for it and compared six models under rules written before the results existed.',
    tags: ['Python', 'PyTorch', 'Hugging Face', 'LLM evaluation', 'Claude'],
    shipped: [{ src: '/images/projects/clause-review/results.jpg', alt: 'contract review with a flagged clause', width: 2200, height: 1375 }],
    board: [{ src: '/images/home/clause-review-board.webp', alt: 'contract review with a flagged clause', width: 1000, height: 1250 }],
  },
  places: {
    key: 'places',
    name: 'Favorite Places',
    slug: 'favorite-places',
    live: 'https://favorite-places-app-94adb.web.app',
    code: 'https://github.com/Esstar612/FavoritePlaces',
    text: 'Save the places you love, then ask a tool-calling agent to plan an outing from them. Every agent deploy is gated on 192 scored eval runs.',
    tags: ['Flutter', 'Python', 'LangGraph', 'FastAPI', 'LangSmith'],
    shipped: [{ src: '/images/projects/favorite-places/v2-plan-trace.jpg', alt: 'a planned outing with How I got this open, listing every tool call', width: 824, height: 1830, phone: true }],
    board: [{ src: '/images/home/favorite-places-plan-board.webp', alt: 'a planned outing with How I got this open, listing every tool call', width: 600, height: 1300, phone: true }],
  },
};

export const lenses: readonly { value: Lens; label: string }[] = [
  { value: 'fs', label: 'Full stack' },
  { value: 'fd', label: 'Forward deployed' },
  { value: 'fe', label: 'Front end' },
  { value: 'be', label: 'Back end' },
  { value: 'ai', label: 'AI and data' },
];

export const order: Record<Lens, readonly WorkKey[]> = {
  fs: ['tali', 'dojo', 'news', 'clause'],
  fd: ['tali', 'clause', 'news', 'dojo'],
  fe: ['dojo', 'tali', 'news', 'clause'],
  be: ['dojo', 'tali', 'news', 'clause'],
  ai: ['clause', 'news', 'places', 'tali'],
};
