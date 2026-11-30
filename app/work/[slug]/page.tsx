import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectCaseStudy from '@/components/pages/ProjectCaseStudy';
import { projects } from '@/data/content';

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.id === slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: project.title,
    description: `${project.category}. ${project.summary}`,
    openGraph: { title: `${project.title} — SMART_TECH`, description: project.summary, images: [] },
    twitter: { title: `${project.title} — SMART_TECH`, description: project.summary, images: [] }
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.id === slug);
  if (!project) notFound();
  const related = projects.filter(item => item.id !== project.id);

  return <ProjectCaseStudy source={project} related={related} />;
}
