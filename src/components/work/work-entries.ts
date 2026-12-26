import { projectCardLinks, type CardLink, type ShotSpec } from '@/components/ui';
import { boardsHref, isBoardProject } from '@/data/design-boards';
import { work } from '@/data/home-work';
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

const copy: Record<string, { description?: string; tags?: readonly string[]; alt: string }> = {
  tali: {
    alt: 'Tali on three phones: the home screen, claiming items, and the group checkout',
  },
  algodojo: {
    alt: 'AlgoDojo home screen',
  },
  'clause-review': {
    alt: 'Clause Review flagging an expiration date in a contract',
  },
  'the-newspaper': {
    alt: 'The Newspaper front page',
  },
  'favorite-places': {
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
  title: 'Mommy’s Heart',
  href: boardsHref('mommys-heart'),
  year: '2026 to now',
  description: 'My current role: redesigning a nonprofit’s case management system and building AI summaries that a person reviews first.',
  tags: ['Tailwind CSS', 'AI summaries', 'Case management'],
  image: {
    src: '/images/design/mommys-heart-case-card.webp',
    alt: 'The case page: what needs you today, a to-do list and contacts',
    width: 1200,
    height: 750,
  },
  links: [{ label: 'Boards', href: boardsHref('mommys-heart'), icon: 'boards', iconFirst: true }],
};

function entryFor(slug: string): WorkEntry {
  if (slug === CURRENT_ROLE) return currentRole;
  const project = getProjectBySlug(slug);
  const text = copy[slug];
  if (!project || !text) throw new Error(`Unknown project ${slug}`);
  const featured = Object.values(work).find((item) => item.slug === slug);
  return {
    title: project.title.replace(' (Open Source)', ''),
    href: `/projects/${slug}`,
    year: project.year,
    description: featured?.text ?? text.description ?? '',
    tags: featured?.tags ?? text.tags ?? [],
    image: { src: project.thumbnail, alt: text.alt },
    links: isBoardProject(slug)
      ? [...projectCardLinks(project), { label: 'Boards', href: boardsHref(slug), icon: 'boards' as const, iconFirst: true }]
      : projectCardLinks(project),
  };
}

export const entries: Record<string, WorkEntry> = Object.fromEntries(order.fs.map((slug) => [slug, entryFor(slug)]));
