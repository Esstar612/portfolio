import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <p className="soft sm">&copy; {new Date().getFullYear()} {siteConfig.name}</p>
        <nav aria-label="Footer" className="row">
          {siteConfig.nav.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="row">
          <a href={siteConfig.links.github}>GitHub</a>
          <a href={siteConfig.links.linkedin}>LinkedIn</a>
          <a href={siteConfig.links.resume}>Resume</a>
        </div>
      </div>
    </footer>
  );
}
