'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { revealOnScroll } from '@/lib/scrollReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getServerSnapshot(): boolean {
  return false;
}

export function SkillsToProjectsTransition() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );
  const isCompactViewport = useMediaQuery('(max-width: 1023px)');

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;

    const projectsSection = document.getElementById('projects');
    const skillsSection = document.getElementById('skills');
    if (!projectsSection || !skillsSection) return;

    const isCompact =
      isCompactViewport || window.matchMedia('(max-width: 1023px)').matches;

    const ctx = gsap.context(() => {
      const header = projectsSection.querySelector<HTMLElement>('.projects-header-wrapper');
      const gallery = projectsSection.querySelector<HTMLElement>(
        '.projects-horizontal-gallery'
      );
      const toggle = projectsSection.querySelector<HTMLElement>(
        '.projects-toggle-wrapper'
      );

      if (isCompact) {
        // Small screens: a lightweight one-shot reveal, no sticky overlays.
        revealOnScroll([header, gallery, toggle], projectsSection, {
          y: 24,
          stagger: 0.08,
        });
        return;
      }

      const skillsContent = skillsSection.querySelector<HTMLElement>(
        '.tech-stack-triptych'
      );

      // Desktop: a single ownership-scoped scrub timeline.
      // It only fades the skills triptych out and reveals the real projects
      // wrappers; no duplicate cards, no overlays, and no cross-section state.
      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'skills-to-projects',
          trigger: projectsSection,
          start: 'top 92%',
          end: 'top 28%',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });

      if (skillsContent) {
        tl.fromTo(
          skillsContent,
          { opacity: 1, y: 0, scale: 1 },
          {
            opacity: 0,
            y: -36,
            scale: 0.96,
            ease: 'power1.in',
            duration: 0.55,
          },
          0
        );
      }

      if (header) {
        tl.fromTo(
          header,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            duration: 0.46,
          },
          0.20
        );
      }

      if (gallery) {
        tl.fromTo(
          gallery,
          { opacity: 0, y: 36, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: 'power2.out',
            duration: 0.48,
          },
          0.32
        );
      }

      if (toggle) {
        tl.fromTo(
          toggle,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            duration: 0.26,
          },
          0.54
        );
      }

      // Pad to exactly 1.0 so timeline progress maps 1:1 with ScrollTrigger.
      tl.to({}, { duration: 0.001 }, 1.0);
    }, projectsSection);

    return () => ctx.revert();
  }, [prefersReducedMotion, isCompactViewport]);

  return null;
}
