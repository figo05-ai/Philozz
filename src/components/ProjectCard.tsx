import type { ProjectItem } from '@/types';
import { COMPACT_PROJECT_META } from '@/data/portfolioData';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectSchematicVisual } from '@/components/ProjectSchematicVisual';

export interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  headingLevel?: 'h2' | 'h3';
  titleFontSize?: string;
}

/**
 * Shared project card used by the homepage featured row and the /projects archive.
 * Keeping one implementation prevents the two surfaces from drifting apart.
 */
export function ProjectCard({
  project,
  index,
  headingLevel = 'h3',
  titleFontSize,
}: ProjectCardProps) {
  const meta = COMPACT_PROJECT_META[project.slug] || {
    categoryLabel: project.category.toUpperCase(),
    shortSummary: project.summary,
    primaryTechs: project.technologies.slice(0, 3),
  };
  const coverSrc = project.coverImageUrl || project.thumbnailUrl;
  const displayIndex = String(index).padStart(2, '0');
  const Heading = headingLevel;

  return (
    <article
      className="gallery-project-card"
      data-project-index={index}
    >
      <div className="gallery-card-visual">
        {coverSrc ? (
          <div className="gallery-card-cover-wrap">
            <Image
              src={coverSrc}
              alt={`${project.title} Cover`}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 33vw"
              quality={85}
              loading="lazy"
              className="gallery-card-cover-img"
            />
            <div className="gallery-card-cover-badge">
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: project.productionUrl || project.demoUrl
                    ? '#55E58C'
                    : 'var(--color-gold)',
                }}
              />
              <span>{project.productionUrl || project.demoUrl ? 'LIVE' : 'VERIFIED'}</span>
            </div>
          </div>
        ) : (
          <ProjectSchematicVisual
            type={project.demoVisualType}
            slug={project.slug}
            variant="compact"
          />
        )}
      </div>

      <div className="gallery-card-body">
        <div className="gallery-card-meta">
          <span className="gallery-index-tag">{displayIndex}</span>
          <span className="gallery-meta-divider">/</span>
          <span className="gallery-category-label">{meta.categoryLabel}</span>
        </div>

        <Heading
          className="gallery-project-title"
          style={titleFontSize ? { fontSize: titleFontSize } : undefined}
        >
          <Link href={`/work/${project.slug}`} className="gallery-title-link">
            {project.title}
          </Link>
        </Heading>

        <p className="gallery-project-summary">{meta.shortSummary}</p>

        <div className="gallery-tech-pills">
          {meta.primaryTechs.map((tech) => (
            <span key={tech} className="badge-tech gallery-tech-badge">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div
        className="gallery-card-footer"
        style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}
      >
        <Link
          href={`/work/${project.slug}`}
          className="btn-gold gallery-explore-btn"
          aria-label={`Explore Case Study: ${project.title}`}
          style={{ flex: 1, minWidth: '135px', justifyContent: 'center' }}
        >
          <span>Case Study</span>
          <ArrowUpRight size={16} />
        </Link>

        {(project.productionUrl || project.demoUrl) && (
          <a
            href={project.productionUrl || project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gallery-live-btn"
            aria-label={`Live Demo of ${project.title}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.62rem 0.95rem',
              background: 'rgba(201, 164, 92, 0.12)',
              border: '1px solid rgba(201, 164, 92, 0.35)',
              borderRadius: '6px',
              color: 'var(--color-gold-light)',
              fontSize: '0.82rem',
              fontWeight: 600,
              fontFamily: 'var(--font-mono)',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#55E58C',
              }}
            />
            <span>Live ↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
