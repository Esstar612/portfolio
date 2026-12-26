'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Icon } from '@/components/ui/icons';
import { siteConfig } from '@/data/site-config';

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const focusAfterToggle = useRef<'menu' | 'button' | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (focusAfterToggle.current === 'menu') firstLink.current?.focus();
    if (focusAfterToggle.current === 'button') menuButton.current?.focus();
    focusAfterToggle.current = null;
  }, [open]);

  function toggle(next: boolean) {
    focusAfterToggle.current = next ? 'menu' : 'button';
    setOpen(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      toggle(false);
    }
  }

  return (
    <header className={open ? 'hd open' : 'hd'} onKeyDown={onKeyDown}>
      <div className="wrap hd-in">
        <Link className="hd-name" href="/">
          Star <em>Olaojo</em>
        </Link>
        <div className="row" style={{ gap: 10 }}>
          <nav className="hd-nav" id="site-menu" aria-label="Main">
            {siteConfig.nav.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                ref={index === 0 ? firstLink : undefined}
                aria-current={isCurrent(pathname, link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <a className="hd-cv" href={siteConfig.links.resume}>
              Resume <Icon name="external" size={12} />
            </a>
          </nav>
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className="icon only-phone"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => toggle(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
