import type { Metadata, Viewport } from 'next';
import { Sora, Lora, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { SiteAnalytics } from '@/components/analytics/site-analytics';
import { ClickTracker, type TrackedLink } from '@/components/analytics/click-tracker';
import { projects } from '@/data/projects';
import { siteConfig } from '@/data/site-config';
import '@/styles/globals.css';

const fontBody = Sora({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const fontDisplay = Lora({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.svg',
  },
};

const trackedLinks: TrackedLink[] = projects.flatMap(({ slug, links }) => [
  ...(links.live ? [{ prefix: links.live, project: slug, kind: 'Live app opened' as const }] : []),
  ...(links.androidDemo ? [{ prefix: links.androidDemo, project: slug, kind: 'Android app opened' as const }] : []),
  ...(links.github ? [{ prefix: links.github, project: slug, kind: 'Code opened' as const }] : []),
]);

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f6fc' },
    { media: '(prefers-color-scheme: dark)', color: '#14111f' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontBody.variable} ${fontDisplay.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen">
        <ThemeProvider>
          <a className="skip" href="#main">
            Skip to the main content
          </a>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
        <SiteAnalytics />
        <ClickTracker links={trackedLinks} />
      </body>
    </html>
  );
}
