'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface RevealOptions {
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

/**
 * Lightweight one-shot entrance reveal.
 * Animates only opacity/transform, clears inline styles when complete, and
 * never leaves content hidden when the visitor jumps or scrolls quickly.
 */
export function revealOnScroll(
  targets: Array<Element | null | undefined>,
  trigger: Element,
  options: RevealOptions = {}
): void {
  const elements = targets.filter((el): el is HTMLElement => el instanceof HTMLElement);
  if (elements.length === 0) return;

  gsap.fromTo(
    elements,
    { opacity: 0, y: options.y ?? 22 },
    {
      opacity: 1,
      y: 0,
      duration: options.duration ?? 0.55,
      ease: 'power2.out',
      stagger: options.stagger ?? 0.06,
      clearProps: 'opacity,transform',
      overwrite: 'auto',
      scrollTrigger: {
        trigger,
        start: options.start ?? 'top 82%',
        once: true,
      },
    }
  );
}
