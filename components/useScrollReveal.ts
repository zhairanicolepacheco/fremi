'use client';

import { useEffect } from 'react';

/**
 * useScrollReveal
 * Attaches an IntersectionObserver to all elements with class "rv"
 * and adds class "in" when they enter the viewport.
 * Call this once in your root layout or page component.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const rvSiblings = Array.from(el.parentElement?.children ?? []).filter(c =>
            c.classList.contains('rv')
          );
          const idx = rvSiblings.indexOf(el);
          el.style.transitionDelay = `${(idx % 4) * 0.1}s`;
          el.classList.add('in');
          observer.unobserve(el);
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll('.rv').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
