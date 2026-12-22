import React from "react";
import { notFound } from "next/navigation";
import {
  getAdjacentExperiences,
  getAllExperiences,
  getExperienceBySlug,
} from "@/lib/portfolio";
import { DetailPageShell } from "@/components/detail/detail-page-shell";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllExperiences().map((exp) => ({
    slug: exp.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) return { title: "Experience Not Found" };

  return {
    title: `${exp.role} at ${exp.company} | Shashank Pandit`,
    description: exp.overview ?? exp.description[0],
  };
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);

  if (!exp) {
    notFound();
  }

  const { prev, next } = getAdjacentExperiences(slug);

  return (
    <DetailPageShell
      kind="experience"
      basePath="/experience"
      backHref="/#experience"
      backLabel="Back to Experience"
      badge={exp.duration}
      title={`${exp.role}`}
      subtitle={`${exp.company} • ${exp.location}`}
      metrics={exp.metrics}
      overview={exp.overview ?? exp.description[0]}
      responsibilities={exp.description}
      highlights={exp.highlights}
      architecture={exp.architecture}
      tags={exp.skills}
      demoUrl={exp.demoURL ?? exp.demo ?? exp.companyUrl}
      prev={
        prev
          ? { slug: prev.slug, title: `${prev.role} — ${prev.company}` }
          : undefined
      }
      next={
        next
          ? { slug: next.slug, title: `${next.role} — ${next.company}` }
          : undefined
      }
    />
  );
}
