import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CaseToc, type TocItem } from '@/components/case-studies/case-toc';
import { boardsHref, type BoardProject } from '@/data/design-boards';
import { cn } from '@/lib/utils';
import './case.css';

export type { TocItem };

export interface CaseAction {
  label: string;
  href: string;
  secondary?: boolean;
  icon?: 'external' | 'github' | 'boards';
}

interface CaseHeaderProps {
  title: string;
  lead: React.ReactNode;
  actions?: readonly CaseAction[];
  note?: React.ReactNode;
}

export function designBoardsAction(project: BoardProject): CaseAction {
  return { label: 'Design boards', href: boardsHref(project), secondary: true, icon: 'boards' };
}

export function CaseHeader({ title, lead, actions = [], note }: CaseHeaderProps) {
  return (
    <>
      <p>
        <Link href="/projects">All work</Link>
      </p>
      <div className="split" style={{ margin: '28px 0 48px', alignItems: 'end' }}>
        <h1 className="d1">{title}</h1>
        <div className="stack" style={{ gap: 24, alignItems: 'flex-start' }}>
          <p className="lead">{lead}</p>
          {(actions.length > 0 || note) && (
            <div className="row" style={{ gap: 12 }}>
              {actions.map((action) => (
                <Button
                  key={action.href}
                  href={action.href}
                  external={/^https?:/.test(action.href)}
                  variant={action.secondary ? 'secondary' : 'primary'}
                  icon={action.icon ?? (action.secondary ? undefined : 'external')}
                  iconFirst={action.icon === 'github' || action.icon === 'boards'}
                >
                  {action.label}
                </Button>
              ))}
              {note && (
                <p className="soft sm" style={{ width: '100%' }}>
                  {note}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export interface Fact {
  label: string;
  value: React.ReactNode;
}

export function Facts({ items }: { items: readonly Fact[] }) {
  return (
    <dl className="facts">
      {items.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface CaseShellProps {
  header: React.ReactNode;
  hero?: React.ReactNode;
  toc: readonly TocItem[];
  children: React.ReactNode;
}

export function CaseShell({ header, hero, toc, children }: CaseShellProps) {
  return (
    <div className="wrap" style={{ paddingTop: 48 }}>
      {header}
      {hero && <div style={{ marginTop: 40 }}>{hero}</div>}
      <div className="case" style={{ marginTop: 88 }}>
        <CaseToc items={toc} />
        <div style={{ minWidth: 0 }}>{children}</div>
      </div>
    </div>
  );
}

interface PartProps {
  id: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  first?: boolean;
  children: React.ReactNode;
}

export function Part({ id, title, lead, first = false, children }: PartProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="case-part" style={first ? undefined : { marginTop: 96 }}>
      <h2 id={`${id}-title`} className="d2">
        {title}
      </h2>
      {lead && (
        <p className="lead prose" style={{ marginTop: 16 }}>
          {lead}
        </p>
      )}
      {children}
    </section>
  );
}

export function Piece({ title, children, className }: { title: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('piece stack', className)} style={{ gap: 24 }}>
      <h3 className="d3">{title}</h3>
      {children}
    </section>
  );
}

export function Folds({ children }: { children: React.ReactNode }) {
  return <div style={{ marginTop: 24 }}>{children}</div>;
}

export function Fold({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <details className="fold">
      <summary>
        <h3 className="d3">{title}</h3>
      </summary>
      <div className="stack" style={{ gap: 12 }}>
        {children}
      </div>
    </details>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="stack" style={{ gap: 16, marginTop: 20 }}>
      {children}
    </div>
  );
}

export function Lines({ items }: { items: readonly React.ReactNode[] }) {
  return (
    <ul className="lines" style={{ marginTop: 20 }}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

interface MetricRow {
  label: string;
  values: readonly React.ReactNode[];
}

interface MetricTableProps {
  caption: string;
  columns: readonly string[];
  rows: readonly MetricRow[];
  note?: React.ReactNode;
}

export function MetricTable({ caption, columns, rows, note }: MetricTableProps) {
  const first = Math.round(100 - (columns.length - 1) * (columns.length > 2 ? 25 : 40));
  return (
    <>
      <div className="table-scroll" style={{ marginTop: 24 }} tabIndex={0} role="region" aria-label={caption}>
        <table className="t">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {columns.map((column, i) => (
                <th key={column} scope="col" style={{ width: i === 0 ? `${first}%` : undefined }}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" style={{ fontWeight: 500 }}>
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td key={i}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && (
        <p className="soft sm" style={{ marginTop: 12 }}>
          {note}
        </p>
      )}
    </>
  );
}

interface BarPairProps {
  label: string;
  before: number;
  after: number;
  beforeText: string;
  afterText: string;
}

export function BarPair({ label, before, after, beforeText, afterText }: BarPairProps) {
  const width = `${Math.max((after / before) * 100, 1).toFixed(1)}%`;
  return (
    <div className="stack" style={{ gap: 8 }}>
      <p style={{ fontWeight: 620 }}>{label}</p>
      <div className="bar-grid">
        <div className="bar old" style={{ width: '100%' }} aria-hidden="true" />
        <span className="sm soft">{beforeText}</span>
        <div className="bar" style={{ width }} aria-hidden="true" />
        <strong className="sm">{afterText}</strong>
      </div>
    </div>
  );
}
