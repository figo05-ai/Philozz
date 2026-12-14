'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowUpRight, Terminal, Sparkles } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { ProjectEntity } from '@/cms/models/project';
import { ProjectCard } from '@/components/ProjectCard';

const SkillsToProjectsTransition = dynamic(
  () =>
    import('@/components/SkillsToProjectsTransition').then(
      (mod) => mod.SkillsToProjectsTransition
    ),
  { ssr: false, loading: () => null }
);

export interface ProjectsSceneProps {
  featuredProjects?: ProjectEntity[];
}

export function ProjectsScene({ featuredProjects: propsProjects }: ProjectsSceneProps = {}) {
  const containerRef = useRef<HTMLElement>(null);
  const galleryGridRef = useRef<HTMLDivElement>(null);

  // Exactly 3 approved featured projects: use CMS projects if provided, otherwise fallback to PROJECTS.slice(0, 3)
  const featuredProjects =
    propsProjects && propsProjects.length > 0 ? propsProjects.slice(0, 3) : PROJECTS.slice(0, 3);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="scene-section scene-projects"
      aria-labelledby="projects-title"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="projects-header-wrapper">
          <div className="section-tag">
            <Terminal size={14} style={{ color: 'var(--color-gold)' }} />
            <span>FEATURED PROJECTS // PRODUCTION ARCHITECTURE</span>
          </div>

          <h2 id="projects-title" className="font-editorial-large projects-editorial-heading">
            Engineering Case Studies.{' '}
            <span className="font-gold-gradient">Built for Scale.</span>
          </h2>

          <p className="projects-editorial-description">
            A curated selection of high-concurrency platforms, desktop hardware runtimes,
            and distributed queue systems engineered with PHP, Laravel, Redis, and MySQL.
          </p>
        </div>

        {/* ========================================================
            THREE-COLUMN HORIZONTAL FEATURED PROJECTS GALLERY
            At >= 1280px: All 3 cards appear in ONE horizontal row
            ======================================================== */}
        <div className="projects-gallery-wrapper">
          {/* Cinematic Transition Bridge: Skills -> Projects ("GALAXY COLLAPSE — PROJECT REVEAL") */}
          <SkillsToProjectsTransition />

          <div ref={galleryGridRef} className="projects-horizontal-gallery">
          {featuredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx + 1} />
          ))}
        </div>
      </div>

        {/* View All Projects Action Link — Navigates to dedicated /projects archive */}
        <div className="projects-toggle-wrapper">
          <Link
            href="/projects"
            className="btn-outline-gold projects-toggle-btn"
            aria-label={`View All Verified Projects (${PROJECTS.length}) — Open full archive`}
          >
            <Sparkles size={16} style={{ color: 'var(--color-gold)' }} />
            <span>View All Verified Projects ({PROJECTS.length})</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
