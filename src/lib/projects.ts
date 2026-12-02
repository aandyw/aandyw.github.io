import { getAllContent, getContentBySlug, getContentSlugs } from "./content";

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  url?: string;
  date: string;
  tags: string[];
  content: string;
}

export function getAllProjects(): Project[] {
  const projects = getAllContent<Project>("projects");
  return projects.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
}

export function getProjectBySlug(slug: string): Project | null {
  return getContentBySlug<Project>("projects", slug);
}

export function getProjectSlugs(): string[] {
  return getContentSlugs("projects");
}
