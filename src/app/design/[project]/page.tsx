import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DesignView } from '@/components/design/design-view';
import { boardProjects, boardsHref, isBoardProject } from '@/data/design-boards';
import { createMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return boardProjects.map((project) => ({ project: project.slug }));
}

export function generateMetadata({ params }: { params: { project: string } }): Metadata {
  const project = boardProjects.find((item) => item.slug === params.project);
  if (!project) return {};
  return createMetadata({
    title: `Design boards: ${project.name}`,
    description: `Design boards for ${project.name}, made in Claude Design under my direction, with the problem each one solves.`,
    path: boardsHref(project.slug),
  });
}

export default function ProjectDesignPage({ params }: { params: { project: string } }) {
  if (!isBoardProject(params.project)) notFound();
  return <DesignView project={params.project} />;
}
