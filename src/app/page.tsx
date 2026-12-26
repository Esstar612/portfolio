import { Hero } from '@/components/home/hero';
import { MoreBuilt } from '@/components/home/more-built';
import { SelectedWork } from '@/components/home/selected-work';

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <SelectedWork />
        <MoreBuilt />
      </div>
    </>
  );
}
