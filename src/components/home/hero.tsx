import { Button } from '@/components/ui/button';
import { ClaimPanel } from './claim-panel';
import { RotatingVerb } from './rotating-verb';
import styles from './home.module.css';

export function Hero() {
  return (
    <section className={`wrap ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.heroText}>
        <p className="eyebrow">Software Engineer</p>
        <h1 id="hero-title" className="d1">
          <span className="sr-only">I craft and ship digital products.</span>
          <span aria-hidden="true">
            I <RotatingVerb /> and <em>ship</em> digital products.
          </span>
        </h1>
        <p className="lead" style={{ maxWidth: '33em' }}>
          Full-stack and forward deployed engineer building production-grade web platforms, mobile apps and AI systems, from the database to the screen.
        </p>
        <div className="row" style={{ gap: 14 }}>
          <Button href="/projects">View my work</Button>
          <Button href="/design" variant="secondary">
            See my designs
          </Button>
        </div>
      </div>
      <div className={styles.heroDemo}>
        <ClaimPanel />
      </div>
    </section>
  );
}
