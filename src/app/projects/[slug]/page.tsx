import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BoardFigure, BoardFrame } from '@/components/ui';
import { CaseHeader, CaseShell, Facts, Lines, Part, Prose, type CaseAction } from '@/components/case-studies/case-layout';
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

  const toc = [
    { id: 'problem', label: 'The problem' },
    { id: 'solution', label: 'The solution' },
    { id: 'architecture', label: project.architectureLabel ? sentence(project.architectureLabel) : 'Architecture' },
    { id: 'highlights', label: project.highlightsLabel ? sentence(project.highlightsLabel) : 'Highlights' },
    { id: 'challenges', label: 'Challenges' },
    { id: 'results', label: 'Results' },
    ...(project.documents?.length ? [{ id: 'deliverables', label: 'Deliverables' }] : []),
    { id: 'screenshots', label: 'Screenshots' },
  ];
  const actions: CaseAction[] = [
    ...(project.links.live ? [{ label: 'Open the live app', href: project.links.live }] : []),
    ...(project.links.androidDemo ? [{ label: 'Android demo', href: project.links.androidDemo, secondary: true }] : []),
    ...(project.links.github ? [{ label: 'View source', href: project.links.github, secondary: true, icon: 'github' as const }] : []),
  ];
  const cover = getImageSize(project.thumbnail);

  return (
    <CaseShell
      toc={toc}
      header={
        <>
          <CaseHeader title={project.title} lead={project.tagline} actions={actions} note={project.sourceNote} />
          <Facts
            items={[
              { label: 'Year', value: project.year },
              { label: 'Stack', value: project.tags.join(', ') },
            ]}
          />
        </>
      }
      hero={
        <BoardFrame layout="pics">
          <BoardFigure
            big
            src={project.thumbnail}
            alt={project.title}
            width={cover?.width ?? 1600}
            height={cover?.height ?? 900}
            priority
            sizes="(max-width: 1040px) 92vw, 960px"
            figureWidth="min(960px, 100%)"
          />
        </BoardFrame>
      }
    >
      <Part id="problem" title="The problem" first>
        <Prose>
          <p className="prose">{project.problem}</p>
        </Prose>
      </Part>
      <Part id="solution" title="The solution">
        <Prose>
          <p className="prose">{project.solution}</p>
        </Prose>
      </Part>
      <Part id="architecture" title={project.architectureLabel ? sentence(project.architectureLabel) : 'Technical architecture'}>
        <dl className="decisions" style={{ marginTop: 24 }}>
          {(Object.entries(project.architecture) as [string, string][]).map(([layer, detail]) => (
            <div key={layer}>
              <dt style={{ textTransform: 'capitalize' }}>{layer}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </Part>
      <Part id="highlights" title={project.highlightsLabel ? sentence(project.highlightsLabel) : 'Engineering highlights'}>
        <Lines items={project.highlights} />
      </Part>
      <Part id="challenges" title="Challenges and tradeoffs">
        <Prose>
          <p className="prose">{project.challenges}</p>
        </Prose>
      </Part>
      <Part id="results" title="Results">
        <Prose>
          <p className="prose">{project.results}</p>
        </Prose>
      </Part>
      {project.documents && project.documents.length > 0 && (
        <Part id="deliverables" title="Deliverables">
          <div className="cards three" style={{ marginTop: 24 }}>
            {project.documents.map((doc) => (
              <a key={doc.file} href={doc.file} className="card" style={{ color: 'inherit', textDecoration: 'none' }}>
                <div className="card-b">
                  <h3 className="d3">{doc.label}</h3>
                  <p className="soft sm">{doc.description}</p>
                  <p className="sm" style={{ color: 'var(--act)', fontWeight: 600 }}>
                    {doc.meta}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </Part>
      )}
      <Part id="screenshots" title="Screenshots">
        <BoardFrame layout="pics" style={{ marginTop: 24 }}>
          {project.images.map((src, i) => {
            const size = getImageSize(src);
            const portrait = size ? size.height > size.width : false;
            return (
              <BoardFigure
                key={src}
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                width={size?.width ?? 1600}
                height={size?.height ?? 900}
                phone={portrait}
                sizes={portrait ? '240px' : '(max-width: 980px) 88vw, 420px'}
                figureWidth={portrait ? 'min(240px, 100%)' : 'min(420px, 100%)'}
              />
            );
          })}
        </BoardFrame>
      </Part>
    </CaseShell>
  );
}

function sentence(label: string) {
  const lower = label.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
