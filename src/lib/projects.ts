import { PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/projects';

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory | 'all'
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.featured);
}
