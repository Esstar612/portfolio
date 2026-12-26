import { projectCardLinks, type CardLink, type ShotSpec } from '@/components/ui';
import { getProjectBySlug } from '@/data/projects';

export type Lens = 'fs' | 'fd' | 'fe' | 'be' | 'ai';

export const lenses = [
  { value: 'fs', label: 'Full stack' },
  { value: 'fd', label: 'Forward deployed' },
  { value: 'fe', label: 'Front end' },
  { value: 'be', label: 'Back end' },
  { value: 'ai', label: 'AI and data' },
] as const;

const CURRENT_ROLE = 'mommys-heart';

export const order: Record<Lens, readonly string[]> = {
  fs: ['tali', 'algodojo', 'the-newspaper', 'clause-review', 'favorite-places', CURRENT_ROLE, 'bored', 'travercity', 'cathedral-of-all-saints', 'upstate-underdog-rescue', 'magic-grid'],
  fd: ['tali', 'clause-review', 'the-newspaper', 'algodojo', CURRENT_ROLE, 'cathedral-of-all-saints', 'upstate-underdog-rescue', 'favorite-places', 'bored', 'magic-grid', 'travercity'],
  fe: ['algodojo', 'tali', 'the-newspaper', 'clause-review', 'upstate-underdog-rescue', 'cathedral-of-all-saints', CURRENT_ROLE, 'magic-grid', 'bored', 'favorite-places', 'travercity'],
  be: ['algodojo', 'tali', 'the-newspaper', 'clause-review', 'favorite-places', 'bored', 'travercity', CURRENT_ROLE, 'cathedral-of-all-saints', 'magic-grid', 'upstate-underdog-rescue'],
  ai: ['clause-review', 'the-newspaper', 'favorite-places', 'tali', 'algodojo', CURRENT_ROLE, 'bored', 'upstate-underdog-rescue', 'cathedral-of-all-saints', 'magic-grid', 'travercity'],
};

export interface WorkEntry {
  title: string;
  href?: string;
  year: string;
  description: string;
  tags: readonly string[];
  image?: ShotSpec;
  links: CardLink[];
}

const copy: Record<string, { description: string; tags: readonly string[]; alt: string }> = {
  tali: {
    description: 'Split a bill from one link. Scan the receipt, everyone taps what they had, and it comes out exact to the cent.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase'],
    alt: 'Tali on three phones: the home screen, claiming items, and the group checkout',
  },
  algodojo: {
    description: 'Interview practice that runs your Python, checks how fast it really is, and brings each problem back until you can write it cold.',
    tags: ['Next.js', 'React', 'Python', 'PostgreSQL', 'Pyodide'],
    alt: 'AlgoDojo home screen',
  },
  'clause-review': {
    description: 'Six contract clause classifiers, including a legal-BERT I fine-tuned, compared under rules written before the results existed.',
    tags: ['Python', 'PyTorch', 'Hugging Face', 'FastAPI', 'React'],
    alt: 'Clause Review flagging an expiration date in a contract',
  },
  'the-newspaper': {
    description: 'A news site that answers questions with cited sources, measured on labelled questions before it shipped.',
    tags: ['Next.js', 'TypeScript', 'RAG', 'Pinecone', 'MongoDB'],
    alt: 'The Newspaper front page',
  },
  'favorite-places': {
    description: 'Save the places you love, then ask a tool-calling agent to plan an outing. Every agent deploy is gated on 192 scored runs.',
    tags: ['Flutter', 'Python', 'LangGraph', 'FastAPI', 'LangSmith'],
    alt: 'Favorite Places on three phones',
  },
  'cathedral-of-all-saints': {
    description: 'Technical liaison and website lead on a six-person IT modernization of the first Episcopal cathedral in the United States.',
    tags: ['HTML/CSS', 'JavaScript', 'Squarespace', 'UML'],
    alt: 'Cathedral of All Saints homepage design',
  },
  'upstate-underdog-rescue': {
    description: 'A nonprofit rescue site rebuilt on twelve weeks of user research, then measured against the one it replaced.',
    tags: ['UX Research', 'A/B Testing', 'Brand System'],
    alt: 'Upstate Underdog Rescue homepage',
  },
  'magic-grid': {
    description: 'Open source layout library with 3.1K+ stars and 246K+ downloads. I help maintain it and led its React port.',
    tags: ['JavaScript', 'TypeScript', 'React', 'npm'],
    alt: 'Blocks of different heights packed into a grid',
  },
  bored: {
    description: 'Personal activity ideas with Spotify, an AI chatbot and trip planning that knows where you are.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    alt: 'BORED? homepage',
  },
  travercity: {
    description: 'Travel information with country search, Yelp discovery and community blogs.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Yelp API'],
    alt: 'Travercity homepage',
  },
};

const currentRole: WorkEntry = {
  title: 'Mommy’s Heart Inc.',
  year: '2026 to now',
  description: 'My current role: building the system Mommy’s Heart Inc. staff use to manage cases, from the design boards to the shipped screens.',
  tags: [],
  links: [{ label: 'More on About', href: '/about', icon: 'external' }],
};

function entryFor(slug: string): WorkEntry {
  if (slug === CURRENT_ROLE) return currentRole;
  const project = getProjectBySlug(slug);
  const text = copy[slug];
  if (!project || !text) throw new Error(`Unknown project ${slug}`);
  return {
    title: project.title.replace(' (Open Source)', ''),
    href: `/projects/${slug}`,
    year: project.year,
    description: text.description,
    tags: text.tags,
    image: { src: project.thumbnail, alt: text.alt },
    links: projectCardLinks(project),
  };
}

export const entries: Record<string, WorkEntry> = Object.fromEntries(order.fs.map((slug) => [slug, entryFor(slug)]));
