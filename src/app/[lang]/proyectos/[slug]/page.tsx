import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetailView } from "@/components/project-detail-view";
import { getProject, projectSlugs } from "@/content/projects";
import { getDictionary } from "@/lib/dictionary";
import { hasLocale } from "@/lib/i18n";
import { projectMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

interface ProjectPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export const generateStaticParams = () =>
  projectSlugs.map((slug) => ({ slug }));

export const generateMetadata = async ({
  params,
}: ProjectPageProps): Promise<Metadata> => {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) {
    return {};
  }
  const project = getProject(slug, lang);
  if (!project) {
    return {};
  }
  return projectMetadata(lang, project, getDictionary(lang));
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }
  const project = getProject(slug, lang);
  if (!project) {
    notFound();
  }
  const dict = getDictionary(lang);

  return <ProjectDetailView dict={dict} locale={lang} project={project} />;
};

export default ProjectPage;
