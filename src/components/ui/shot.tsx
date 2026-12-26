import Image, { type StaticImageData } from 'next/image';
import { NoteTag } from '@/components/ui/tag';
import { cn } from '@/lib/utils';

export interface ShotSpec {
  src: string | StaticImageData;
  alt: string;
  width?: number;
  height?: number;
  phone?: boolean;
}

export interface ShotProps extends ShotSpec {
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  bare?: boolean;
}

export function Shot({ src, alt, width, height, phone = false, sizes, priority, className, style, bare = false }: ShotProps) {
  const fixed = typeof src === 'string';
  return (
    <Image
      src={src}
      alt={alt}
      width={fixed ? width ?? 1600 : undefined}
      height={fixed ? height ?? 900 : undefined}
      sizes={sizes ?? (phone ? '(max-width: 820px) 46vw, 270px' : '(max-width: 820px) 100vw, 760px')}
      priority={priority}
      className={cn(!bare && 'shot', !bare && phone && 'phone', className)}
      style={bare ? style : { height: 'auto', ...style }}
    />
  );
}

type BoardLayout = 'plain' | 'stage' | 'pics';

interface BoardFrameProps {
  children: React.ReactNode;
  layout?: BoardLayout;
  padding?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export function BoardFrame({ children, layout = 'plain', padding, className, style }: BoardFrameProps) {
  return (
    <div
      className={cn('board', layout === 'stage' && 'stage', layout === 'pics' && 'pics', className)}
      style={{ ...(padding !== undefined ? { padding } : {}), ...style }}
    >
      {children}
    </div>
  );
}

interface BoardFigureProps extends ShotProps {
  label?: string;
  caption?: React.ReactNode;
  figureWidth?: number | string;
  big?: boolean;
}

export function BoardFigure({ label, caption, figureWidth, big = false, ...shot }: BoardFigureProps) {
  return (
    <figure className={cn(big && 'big')} style={figureWidth !== undefined ? { width: figureWidth } : undefined}>
      {label && <NoteTag>{label}</NoteTag>}
      <Shot {...shot} style={{ width: '100%', ...shot.style }} />
      {caption && <figcaption className="soft sm">{caption}</figcaption>}
    </figure>
  );
}
