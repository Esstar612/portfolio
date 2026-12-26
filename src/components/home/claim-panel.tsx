'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Segmented } from '@/components/ui/segmented';
import { ClaimDemo } from './claim-demo';

type Mode = 'use' | 'notes';

export function ClaimPanel() {
  const [mode, setMode] = useState<Mode>('use');
  return (
    <>
      <ClaimDemo notes={mode === 'notes'} />
      <Segmented
        label="How to show the screen"
        value={mode}
        onChange={setMode}
        options={[
          { value: 'use', label: 'Use it' },
          { value: 'notes', label: 'Show design notes' },
        ]}
      />
      <p className="soft sm" style={{ maxWidth: 360, textAlign: 'center' }}>
        A working screen from <Link href="/projects/tali">Tali</Link>, my bill splitting app. Tap what you had.
      </p>
    </>
  );
}
