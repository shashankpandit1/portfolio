import portfolioData from "@/data/portfolio.json";

export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  category: "frontend" | "fullstack" | "devops";
  tags: string[];
  github: string;
  demo?: string;
  demoURL?: string;
  metrics?: string;
  overview?: string;
  highlights?: string[];
  architecture?: string[];
}

export interface ExperienceItem {
  slug: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
  skills: string[];
  demo?: string;
  demoURL?: string;
  companyUrl?: string;
  metrics?: string;
  overview?: string;
  highlights?: string[];
  architecture?: string[];
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getAllProjects(): ProjectItem[] {
  const rawProjects = portfolioData.projects as Array<
    Omit<ProjectItem, "slug"> & { slug?: string }
  >;

  return rawProjects.map((project) => ({
    ...project,
    slug: project.slug ? slugify(project.slug) : slugify(project.title),
  }));
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev?: ProjectItem;
  next?: ProjectItem;
} {
  const projects = getAllProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}

export function getAllExperiences(): ExperienceItem[] {
  const rawExperiences = portfolioData.experience as Array<
    Omit<ExperienceItem, "slug"> & { slug?: string }
  >;

  return rawExperiences.map((exp) => ({
    ...exp,
    slug: exp.slug
      ? slugify(exp.slug)
      : slugify(`${exp.company}-${exp.role}`),
  }));
}

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return getAllExperiences().find((exp) => exp.slug === slug);
}

export function getAdjacentExperiences(slug: string): {
  prev?: ExperienceItem;
  next?: ExperienceItem;
} {
  const experiences = getAllExperiences();
  const index = experiences.findIndex((e) => e.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? experiences[index - 1] : undefined,
    next: index < experiences.length - 1 ? experiences[index + 1] : undefined,
  };
}
