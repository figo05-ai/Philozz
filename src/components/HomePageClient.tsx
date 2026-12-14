'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { Navigation } from '@/components/Navigation';
import { HeroScene } from '@/scenes/HeroScene';
import { ArchitectureScene } from '@/scenes/ArchitectureScene';
import { ProjectsScene } from '@/scenes/ProjectsScene';
import { NotesScene } from '@/scenes/NotesScene';
import { FinaleScene } from '@/scenes/FinaleScene';
import { FallbackView } from '@/components/FallbackView';
import { GoldenGatewayV3 } from '@/components/GoldenGatewayV3';
import { useTestOverrides } from '@/lib/useTestOverrides';
import { HomepageConfigEntity, BrandInfoEntity } from '@/cms/models/site';

import {
  TechnologyEntity,
  OrbitSlotsTuple,
  ExpertiseAreaEntity,
} from '@/cms/models/technology';

import { ProjectEntity } from '@/cms/models/project';
import { ArticleEntity } from '@/cms/models/article';

// Dynamically import Three.js Canvas to split WebGL from initial critical bundle
const PortfolioCanvas = dynamic(
  () => import('@/three/PortfolioCanvas').then((mod) => mod.PortfolioCanvas),
  { ssr: false }
);

export interface HomePageClientProps {
  homepageConfig?: HomepageConfigEntity;
  brandInfo?: BrandInfoEntity;
  technologies?: TechnologyEntity[];
  orbitSlots?: OrbitSlotsTuple;
  expertiseAreas?: ExpertiseAreaEntity[];
  featuredProjects?: ProjectEntity[];
  featuredArticles?: ArticleEntity[];
}

export function HomePageClient({
  homepageConfig,
  brandInfo,
  technologies,
  orbitSlots,
  expertiseAreas,
  featuredProjects,
  featuredArticles,
}: HomePageClientProps = {}) {
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { isWebGLDisabled, isMotionDisabled, isMobile } = useTestOverrides();
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  // Defer the desktop WebGL bundle until the browser is idle so the hero image,
  // fonts and first paint win the critical path.
  useEffect(() => {
    if (!isMounted || isMobile || isWebGLDisabled) return;

    let cancelled = false;
    const mount = () => {
      if (!cancelled) setIsCanvasReady(true);
    };
    const requestIdle = window.requestIdleCallback;
    if (typeof requestIdle === 'function') {
      const id = requestIdle(mount, { timeout: 2000 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(mount, 1000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isMounted, isMobile, isWebGLDisabled]);

  return (
    <>
      {/* Golden Gateway V3: Clean Crossbar Opening */}
      <GoldenGatewayV3 isMotionDisabled={isMotionDisabled} />

      {/* 3D Luxury Background Cosmos (desktop only: the fixed WebGL loop is too
          expensive for phone GPUs and the mobile hero is fully DOM-rendered) */}
      {isMounted && !isMobile && isCanvasReady && (
        <PortfolioCanvas
          isWebGLDisabled={isWebGLDisabled}
          isMotionDisabled={isMotionDisabled}
          isMobile={isMobile}
        />
      )}

      {/* Navigation Header */}
      <Navigation brand={brandInfo} />

      {/* Main Luxury Content Stream */}
      <main id="main-content" className="content-layer-scroll">
        <HeroScene
          config={homepageConfig?.hero}
          brand={brandInfo}
          aboutConfig={homepageConfig?.about}
        />
        <ArchitectureScene
          technologies={technologies}
          orbitSlots={orbitSlots}
          expertiseAreas={expertiseAreas}
        />
        <ProjectsScene featuredProjects={featuredProjects} />
        <NotesScene featuredArticles={featuredArticles} />
      </main>

      {/* Top-Level Contentinfo Landmark Footer */}
      <FinaleScene config={homepageConfig?.contact} brand={brandInfo} />

      {/* Fallback & Accessibility Status */}
      <FallbackView isWebGLDisabled={isWebGLDisabled} />
    </>
  );
}
