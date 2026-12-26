import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, FileText, Github, Lock, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tag } from '@/components/ui/tag';
import { Section } from '@/components/ui/section';
import { getProjectBySlug, getAllProjectSlugs } from '@/data/projects';
import { createMetadata } from '@/lib/metadata';
import { getImageSize } from '@/lib/image-size';
import { FavoritePlacesCaseStudy } from '@/components/case-studies/favorite-places';
import { ClauseReviewCaseStudy } from '@/components/case-studies/clause-review';
import { TheNewspaperCaseStudy } from '@/components/case-studies/the-newspaper';
import { TaliCaseStudy } from '@/components/case-studies/tali';
import { AlgoDojoCaseStudy } from '@/components/case-studies/algodojo';

const customCaseStudies = {
  tali: TaliCaseStudy,
  algodojo: AlgoDojoCaseStudy,
  'favorite-places': FavoritePlacesCaseStudy,
  'clause-review': ClauseReviewCaseStudy,
  'the-newspaper': TheNewspaperCaseStudy,
};

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return createMetadata({ title: project.title, description: project.tagline, path: `/projects/${project.slug}` });
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  if (project.layout === 'custom') {
    const CaseStudy = customCaseStudies[project.slug as keyof typeof customCaseStudies];
    if (!CaseStudy) notFound();
    return <CaseStudy project={project} />;
  }

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-[1100px] px-6 pb-12 pt-28 md:pt-32 lg:px-8">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink2 transition-colors hover:text-act"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Projects
        </Link>

        <p className="mb-3 text-xs font-medium uppercase tracking-[0.1em] text-act">{project.year}</p>
        <h1 className="font-display text-3xl font-normal tracking-tight text-ink md:text-4xl lg:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink2">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (<Tag key={tag}>{tag}</Tag>))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.live && (
            <Button href={project.links.live} external>Open the live app <ArrowUpRight className="h-4 w-4" /></Button>
          )}
          {project.links.androidDemo && (
            <Button href={project.links.androidDemo} variant="secondary" external>
              <Smartphone className="h-4 w-4" /> Android Demo
            </Button>
          )}
          {project.links.github && (
            <Button href={project.links.github} variant="secondary" external><Github className="h-4 w-4" /> View Source</Button>
          )}
        </div>

        {/* Stands in for a View Source button the project cannot offer */}
        {project.sourceNote && (
          <p className="mt-5 flex max-w-2xl items-start gap-2 text-sm text-ink2">
            <Lock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-ink2" aria-hidden />
            {project.sourceNote}
          </p>
        )}
      </section>

      {/* Hero image */}
      <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl" style={{ border: '1px solid var(--line)' }}>
          <Image src={project.thumbnail} alt={project.title} fill sizes="(max-width: 1100px) 100vw, 1100px" className="object-cover object-top" priority />
        </div>
      </div>

      {/* Case study */}
      <Section divider className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-16">
          {[
            { label: 'THE PROBLEM', content: project.problem },
            { label: 'THE SOLUTION', content: project.solution },
          ].map((s) => (
            <div key={s.label}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink2">{s.label}</h2>
              <p className="text-base leading-relaxed text-ink2">{s.content}</p>
            </div>
          ))}

          <div>
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.1em] text-ink2">{project.architectureLabel ?? 'TECHNICAL ARCHITECTURE'}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {(Object.entries(project.architecture) as [string, string][]).map(([layer, detail]) => (
                <div key={layer} className="rounded-2xl p-5" style={{ border: '1px solid var(--line)' }}>
                  <h3 className="mb-2 text-sm font-semibold capitalize text-ink">{layer}</h3>
                  <p className="text-sm leading-relaxed text-ink2">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink2">{project.highlightsLabel ?? 'KEY ENGINEERING HIGHLIGHTS'}</h2>
            <ul className="space-y-3">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-act" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {[
            { label: 'CHALLENGES & TRADEOFFS', content: project.challenges },
            { label: 'RESULTS & IMPACT', content: project.results },
          ].map((s) => (
            <div key={s.label}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink2">{s.label}</h2>
              <p className="text-base leading-relaxed text-ink2">{s.content}</p>
            </div>
          ))}

          {project.documents && project.documents.length > 0 && (
            <div>
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.1em] text-ink2">DELIVERABLES</h2>
              {/* A lone document spans the row rather than leaving half of it empty. */}
              <div className={project.documents.length === 1 ? 'grid gap-4' : 'grid gap-4 sm:grid-cols-2'}>
                {project.documents.map((doc) => (
                  <a
                    key={doc.file}
                    href={doc.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/doc flex flex-col rounded-2xl p-5 transition-colors hover:border-ink2"
                    style={{ border: '1px solid var(--line)' }}
                  >
                    <div className="mb-2 flex items-start gap-3">
                      <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-act" aria-hidden />
                      <h3 className="text-sm font-semibold text-ink">{doc.label}</h3>
                      <ArrowUpRight
                        className="ml-auto h-4 w-4 flex-shrink-0 text-ink2 transition-colors group-hover/doc:text-act"
                        aria-hidden
                      />
                    </div>
                    <p className="text-sm leading-relaxed text-ink2">{doc.description}</p>
                    <p className="mt-3 text-xs font-medium uppercase tracking-[0.1em] text-ink2">
                      {doc.meta}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.1em] text-ink2">SCREENSHOTS</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.images.map((src, i) => {
                const size = getImageSize(src);
                const portrait = size ? size.height > size.width : false;
                return (
                  <div
                    key={src}
                    className={
                      portrait
                        ? 'relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-2xl'
                        : 'relative aspect-video overflow-hidden rounded-2xl'
                    }
                    style={{ border: '1px solid var(--line)', background: 'var(--board)' }}
                  >
                    {/* Frame follows the capture: phone portraits get a tall tile, desktop shots stay 16:9 */}
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      fill
                      // Two ~380px columns inside a max-w-3xl container — "50vw"
                      // overstated it badly and pulled the 1920px variant for a
                      // tile that never renders wider than 380 CSS px.
                      sizes="(max-width: 640px) 100vw, 380px"
                      className="object-contain"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      <Section className="pb-20 pt-0">
        <div className="text-center">
          <Button href="/projects" variant="secondary"><ArrowLeft className="h-4 w-4" /> Back to All Projects</Button>
        </div>
      </Section>
    </div>
  );
}
