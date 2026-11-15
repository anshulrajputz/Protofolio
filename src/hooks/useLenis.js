import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/**
 * useLenis Hook
 * Initializes smooth scrolling with Lenis, respects prefers-reduced-motion,
 * binds internal #hash links to smooth navigation, and provides controls
 * to stop/start scrolling (e.g. for modal or mobile menu focus locks).
 */
export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Respect user motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Global anchor smooth scrolling
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;

      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = targetId === '#top' ? 0 : document.querySelector(targetId);
      if (targetEl !== null) {
        e.preventDefault();
        lenis.scrollTo(targetEl, {
          duration: 1.4,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}

export default useLenis;
