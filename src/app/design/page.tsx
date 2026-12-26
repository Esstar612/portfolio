import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Design',
};

export default function DesignPage() {
  return (
    <div className="wrap" style={{ paddingTop: 64 }}>
      <h1 className="d1">
        Design <em>direction</em>
      </h1>
    </div>
  );
}
