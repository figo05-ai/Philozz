import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  COMPACT_PROJECT_META,
  NOTES,
  PROJECTS,
} from '@/data/portfolioData';

const publicRoot = path.resolve(process.cwd(), 'public');

function assetExists(url: string): boolean {
  if (!url.startsWith('/')) return true;
  return fs.existsSync(path.join(publicRoot, url));
}

describe('portfolio content integrity', () => {
  it('has unique project and note slugs', () => {
    const projectSlugs = PROJECTS.map((p) => p.slug);
    const noteSlugs = NOTES.map((n) => n.slug);
    expect(new Set(projectSlugs).size).toBe(projectSlugs.length);
    expect(new Set(noteSlugs).size).toBe(noteSlugs.length);
  });

  it('has complete compact metadata for every project', () => {
    for (const project of PROJECTS) {
      const meta = COMPACT_PROJECT_META[project.slug];
      expect(meta, project.slug).toBeDefined();
      expect(meta.categoryLabel.length).toBeGreaterThan(0);
      expect(meta.shortSummary.length).toBeGreaterThan(0);
      expect(meta.primaryTechs).toHaveLength(3);
    }
  });

  it('only references project screenshots that exist on disk', () => {
    for (const project of PROJECTS) {
      const images = [
        project.coverImageUrl,
        project.thumbnailUrl,
        ...(project.galleryImages ?? []),
      ].filter((value): value is string => Boolean(value));

      for (const image of images) {
        expect(image, `${project.slug} uses a non-WebP project asset`).toMatch(
          /^\/images\/projects\/.+\.webp$/
        );
        expect(assetExists(image), `${project.slug} references missing ${image}`).toBe(true);
      }
    }
  });

  it('keeps the academy case-study gallery complete', () => {
    const academy = PROJECTS.find((project) => project.slug === 'academy-lms');
    expect(academy).toBeDefined();
    expect(academy?.coverImageUrl).toBe('/images/projects/academy/01-home.webp');
    expect(academy?.galleryImages).toHaveLength(46);
  });

  it('has valid article content', () => {
    for (const note of NOTES) {
      expect(note.title.length).toBeGreaterThan(0);
      expect(note.sections.length).toBeGreaterThan(0);
      expect(note.date.length).toBeGreaterThan(0);
    }
  });
});
