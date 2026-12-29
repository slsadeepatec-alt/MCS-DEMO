import type { Metadata } from 'next';
import { DEFAULT_COMMERCE_CONFIG } from '@/lib/commerce/defaults';
import { ProjectDetailClient } from '@/components/engineering/ProjectDetailClient';

export const metadata: Metadata = {
  title: 'Project Case Study | MCS Engineering',
  description:
    'Detailed engineering project overview including scope, planning timeline, cost estimate, photo gallery, and direct enquiry.',
};

export async function generateStaticParams() {
  return DEFAULT_COMMERCE_CONFIG.portfolioProjects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProjectDetailClient projectId={id} />;
}
