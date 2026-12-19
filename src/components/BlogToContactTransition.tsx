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

export function BlogToContactTransition() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );
  const isCompactViewport = useMediaQuery('(max-width: 1023px)');

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;

    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    const ctx = gsap.context(() => {
      const targets = [
        contactSection.querySelector<HTMLElement>('.contact-header-tag'),
        contactSection.querySelector<HTMLElement>('.contact-main-heading'),
        contactSection.querySelector<HTMLElement>('.contact-desc'),
        contactSection.querySelector<HTMLElement>('.contact-portrait-group'),
        contactSection.querySelector<HTMLElement>('.contact-cta-group'),
        contactSection.querySelector<HTMLElement>('.contact-channels-group'),
        contactSection.querySelector<HTMLElement>('.site-footer'),
      ];

      revealOnScroll(targets, contactSection, {
        y: isCompactViewport ? 18 : 22,
        stagger: isCompactViewport ? 0.05 : 0.07,
      });
    }, contactSection);

    return () => ctx.revert();
  }, [prefersReducedMotion, isCompactViewport]);

  return null;
}
