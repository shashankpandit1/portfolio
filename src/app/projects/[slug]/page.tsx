import React from "react";
import { notFound } from "next/navigation";
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
} from "@/lib/portfolio";
import { DetailPageShell } from "@/components/detail/detail-page-shell";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Shashank Pandit`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <DetailPageShell
      kind="project"
      basePath="/projects"
      backHref="/#projects"
      backLabel="Back to Projects"
      badge={project.category}
      title={project.title}
      subtitle={project.description}
      metrics={project.metrics}
      overview={project.overview ?? project.description}
      highlights={project.highlights}
      architecture={project.architecture}
      tags={project.tags}
      githubUrl={project.github}
      demoUrl={project.demoURL ?? project.demo}
      prev={prev ? { slug: prev.slug, title: prev.title } : undefined}
      next={next ? { slug: next.slug, title: next.title } : undefined}
    />
  );
}
