import { cn } from '@/lib/utils';

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('chip', className)}>{children}</span>;
}

export function Chips({ items, label, className }: { items: readonly string[]; label?: string; className?: string }) {
  return (
    <ul className={cn('chips', className)} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function NoteTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('tag', className)}>{children}</span>;
}
