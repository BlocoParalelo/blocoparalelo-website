import { describe, expect, it } from 'vitest';
import { FOCUS_AREAS } from '@/data/areas';
import { PROJECTS } from '@/data/projects';
import { filterProjectsByCategory, getFeaturedProjects } from '@/lib/projects';

describe('institutional data integrity', () => {
  it('provides all six focus areas with bilingual copy', () => {
    expect(FOCUS_AREAS).toHaveLength(6);
    for (const area of FOCUS_AREAS) {
      expect(area.title['pt-br'].length).toBeGreaterThan(0);
      expect(area.title.en.length).toBeGreaterThan(0);
    }
  });

  it('filters projects by category', () => {
    expect(filterProjectsByCategory(PROJECTS, 'all')).toHaveLength(PROJECTS.length);
    const software = filterProjectsByCategory(PROJECTS, 'software');
    expect(software.every((p) => p.category === 'software')).toBe(true);
  });

  it('returns featured projects', () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((p) => p.featured)).toBe(true);
  });
});
