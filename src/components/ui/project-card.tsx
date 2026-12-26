import Link from 'next/link';
import { Icon, type IconName } from '@/components/ui/icons';
import { Chips } from '@/components/ui/tag';
import { Shot, type ShotSpec } from '@/components/ui/shot';
import { cn } from '@/lib/utils';
import type { Project } from '@/data/projects';

export interface CardLink {
  label: string;
  href: string;
  icon?: IconName;
  iconFirst?: boolean;
}

export type CardVariant = 'default' | 'small' | 'lead';

interface CardProps {
  title: string;
  href?: string;
  description: React.ReactNode;
  year?: string;
  tags?: readonly string[];
  image?: ShotSpec;
  links?: readonly CardLink[];
  headingAs?: 'h2' | 'h3';
  variant?: CardVariant;
  imageSizes?: string;
  priority?: boolean;
  className?: string;
}

function isInternal(href: string) {
  return href.startsWith('/') && !href.endsWith('.pdf');
}

function CardAnchor({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return isInternal(href) ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function Card({
  title,
  href,
  description,
  year,
  tags,
  image,
  links = [],
  headingAs: Heading = 'h3',
  variant = 'default',
  imageSizes,
  priority,
  className,
}: CardProps) {
  const lead = variant === 'lead';
  return (
    <article className={cn('card', variant === 'small' && 'small', lead && 'lead1', className)}>
      {image && (
        <Shot
          {...image}
          className="card-img"
          bare
          priority={priority}
          sizes={imageSizes ?? (lead ? '(max-width: 980px) 100vw, 700px' : '(max-width: 980px) 100vw, 600px')}
        />
      )}
      <div className="card-b">
        {year && <span className="yr">{year}</span>}
        <Heading className={lead ? 'd2' : 'd3'}>{href ? <CardAnchor href={href}>{title}</CardAnchor> : title}</Heading>
        <p className={lead ? 'lead' : 'soft sm'}>{description}</p>
        {tags && tags.length > 0 && <Chips items={tags} />}
        {links.length > 0 && (
          <div className="card-f">
            {links.map((link) => (
              <CardAnchor key={link.href} href={link.href}>
                {link.iconFirst && link.icon && <Icon name={link.icon} size={link.icon === 'github' ? 16 : 14} />}
                <span className="sr-only">{title}: </span>
                {link.label}
                {!link.iconFirst && link.icon && <Icon name={link.icon} size={14} />}
              </CardAnchor>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function projectCardLinks(project: Project): CardLink[] {
  return [
    ...(project.links.live ? [{ label: 'Live app', href: project.links.live, icon: 'external' as const }] : []),
    ...(project.links.github ? [{ label: 'Code', href: project.links.github, icon: 'github' as const, iconFirst: true }] : []),
    { label: 'Case study', href: `/projects/${project.slug}`, icon: 'external' as const },
  ];
}

interface ProjectCardProps {
  project: Project;
  headingLevel?: 'h2' | 'h3';
  variant?: CardVariant;
  image?: ShotSpec | null;
  description?: React.ReactNode;
  tagLimit?: number;
  priority?: boolean;
  className?: string;
}

export function ProjectCard({ project, headingLevel = 'h3', variant, image, description, tagLimit = 5, priority, className }: ProjectCardProps) {
  return (
    <Card
      title={project.title}
      href={`/projects/${project.slug}`}
      year={project.year}
      description={description ?? project.tagline}
      tags={project.tags.slice(0, tagLimit)}
      image={image === null ? undefined : image ?? { src: project.thumbnail, alt: `${project.title} preview` }}
      links={projectCardLinks(project)}
      headingAs={headingLevel}
      variant={variant}
      priority={priority}
      className={className}
    />
  );
}
