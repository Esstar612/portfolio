import { Metadata } from 'next';
import { Github, Linkedin, Mail } from 'lucide-react';
import { ContactForm } from '@/components/sections/contact-form';
import { createMetadata } from '@/lib/metadata';
import { siteConfig } from '@/data/site-config';
import './contact.css';

export const metadata: Metadata = createMetadata({
  title: 'Contact',
  description: 'Get in touch for software engineering roles, collaborations, or just to say hello.',
  path: '/contact',
});

const ways = [
  { label: 'Email', value: siteConfig.links.email, href: `mailto:${siteConfig.links.email}`, icon: Mail },
  { label: 'GitHub', value: 'github.com/Esstar612', href: siteConfig.links.github, icon: Github },
  { label: 'LinkedIn', value: 'linkedin.com/in/star-olaojo', href: siteConfig.links.linkedin, icon: Linkedin },
];

export default function ContactPage() {
  return (
    <div className="pg-contact">
      <div className="wrap">
        <div className="rule" aria-hidden="true" />
      </div>
      <div className="col">
        <h1 className="d1" style={{ fontSize: 'clamp(2.3rem, 3.4vw, 2.9rem)' }}>
          Let’s <em>connect</em>.
        </h1>
        <p className="lead" style={{ marginTop: 20 }}>
          Open to software engineering roles, collaborations, and interesting conversations. The fastest way to reach
          me is email.
        </p>
        <ul className="stack" style={{ gap: 16, marginTop: 40 }}>
          {ways.map((way) => (
            <li key={way.label}>
              <a className="way" href={way.href}>
                <way.icon size={21} aria-hidden="true" style={{ flex: 'none' }} />
                <span>
                  <strong>{way.label}</strong>
                  <span className="soft">{way.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <h2 className="kicker">Or send a message</h2>
        <ContactForm />
      </div>
    </div>
  );
}
