
import { useEffect } from 'react';

export default function useScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      return;
    }

    const sections = document.querySelectorAll(
      '.page-section:not(#home) > .section-inner'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -5% 0px',
      }
    );

    sections.forEach((section) => {
      section.classList.add('is-reveal-ready');
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => {
        section.classList.remove(
          'is-reveal-ready',
          'is-reveal-visible'
        );
      });
    };
  }, []);
}
