'use client';

import { useState } from 'react';
import { Segmented } from '@/components/ui/segmented';
import { BoardFrame, Shot, type ShotSpec } from '@/components/ui/shot';
import { cn } from '@/lib/utils';

export type ShipBoardView = 'ship' | 'board';

interface ShipBoardProps {
  name: string;
  board: readonly ShotSpec[];
  shipped?: readonly ShotSpec[];
  demo?: React.ReactNode;
  shippedLabel?: string;
  boardLabel?: string;
  initial?: ShipBoardView;
  priority?: boolean;
  className?: string;
}

function Shots({ shots, prefix, priority }: { shots: readonly ShotSpec[]; prefix: string; priority?: boolean }) {
  const duo = shots.length > 1;
  return (
    <>
      {shots.map((shot) => (
        <Shot
          key={typeof shot.src === 'string' ? shot.src : shot.src.src}
          {...shot}
          alt={prefix + shot.alt}
          phone={shot.phone ?? duo}
          priority={priority}
          sizes={duo ? '(max-width: 980px) 42vw, 270px' : shot.phone ? '(max-width: 980px) 80vw, 300px' : '(max-width: 980px) 100vw, 700px'}
          style={duo ? { width: '46%', maxWidth: 270 } : shot.phone ? { width: '100%', maxWidth: 300 } : { width: '100%' }}
        />
      ))}
    </>
  );
}

export function ShipBoard({
  name,
  board,
  shipped,
  demo,
  shippedLabel,
  boardLabel = 'Design board',
  initial = 'ship',
  priority,
  className,
}: ShipBoardProps) {
  const [view, setView] = useState<ShipBoardView>(initial);
  const showBoard = view === 'board';

  return (
    <div className={cn('stack', className)} style={{ gap: 20, alignItems: 'center' }}>
      <BoardFrame layout="stage" style={{ width: '100%' }}>
        {showBoard ? (
          <Shots shots={board} prefix="Design board: " priority={priority} />
        ) : shipped ? (
          <Shots shots={shipped} prefix="Shipped screen: " priority={priority} />
        ) : (
          demo
        )}
      </BoardFrame>
      <Segmented
        label={`${name}: shipped screen or design board`}
        value={view}
        onChange={setView}
        options={[
          { value: 'ship', label: shippedLabel ?? (shipped ? 'Shipped' : 'Try it with a keyboard') },
          { value: 'board', label: boardLabel },
        ]}
      />
    </div>
  );
}
