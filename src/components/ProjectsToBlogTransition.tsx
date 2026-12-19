'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { revealOnScroll } from '@/lib/scrollReveal';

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

export function ProjectsToBlogTransition() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );
  const isCompactViewport = useMediaQuery('(max-width: 1023px)');

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;

    const blogSection = document.getElementById('blog');
    if (!blogSection) return;

    const ctx = gsap.context(() => {
      const headerWrapper = blogSection.querySelector<HTMLElement>(
        '.notes-header-wrapper'
      );
      const headerElements = headerWrapper
        ? (Array.from(headerWrapper.children) as HTMLElement[])
        : [];

      const targets = [
        ...headerElements,
        blogSection.querySelector<HTMLElement>('.journal-featured-wrapper'),
        blogSection.querySelector<HTMLElement>('.journal-secondary-grid'),
        blogSection.querySelector<HTMLElement>('.journal-toggle-wrapper'),
      ];

      revealOnScroll(targets, blogSection, {
        y: isCompactViewport ? 20 : 24,
        stagger: isCompactViewport ? 0.05 : 0.07,
      });
    }, blogSection);

    return () => ctx.revert();
  }, [prefersReducedMotion, isCompactViewport]);

  return null;
}
