import { cn } from '@/lib/utils';

type HeadingSize = 'd1' | 'd2' | 'd3';
type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';

const defaultLevel: Record<HeadingSize, HeadingLevel> = { d1: 'h1', d2: 'h2', d3: 'h3' };

interface HeadingProps {
  children: React.ReactNode;
  size?: HeadingSize;
  as?: HeadingLevel;
  id?: string;
  className?: string;
}

export function Heading({ children, size = 'd2', as, id, className }: HeadingProps) {
  const Tag = as ?? defaultLevel[size];
  return (
    <Tag id={id} className={cn(size, className)}>
      {children}
    </Tag>
  );
}

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  title?: React.ReactNode;
  titleId?: string;
  titleAs?: HeadingLevel;
  lead?: React.ReactNode;
  action?: React.ReactNode;
  divider?: boolean;
  wrap?: boolean;
  className?: string;
}

export function Section({
  children,
  id,
  title,
  titleId,
  titleAs = 'h2',
  lead,
  action,
  divider = false,
  wrap = true,
  className,
}: SectionProps) {
  const headingId = title ? titleId ?? (id ? `${id}-title` : undefined) : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={cn('sec', wrap && 'wrap', className)}>
      {divider && <div className="rule" style={{ marginTop: 0, marginBottom: 56 }} aria-hidden="true" />}
      {title && (
        <SectionHeader title={title} titleId={headingId} titleAs={titleAs} lead={lead} action={action} />
      )}
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  title: React.ReactNode;
  titleId?: string;
  titleAs?: HeadingLevel;
  lead?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, titleId, titleAs = 'h2', lead, action, className }: SectionHeaderProps) {
  return (
    <div className={cn('row', className)} style={{ justifyContent: 'space-between', gap: '12px 32px', marginBottom: 36 }}>
      <div className="stack" style={{ gap: 12 }}>
        <Heading size="d2" as={titleAs} id={titleId}>
          {title}
        </Heading>
        {lead && <p className="lead prose">{lead}</p>}
      </div>
      {action}
    </div>
  );
}
