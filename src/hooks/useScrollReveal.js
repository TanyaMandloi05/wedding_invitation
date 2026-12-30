import { useEffect, useRef, useState } from 'react';

function shouldStartVisible() {
  if (typeof window === 'undefined') return true;
  if (typeof IntersectionObserver === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Lightweight IntersectionObserver hook for graceful scroll-triggered reveals.
 * Respects prefers-reduced-motion automatically.
 */
export function useScrollReveal({ threshold = 0.16, rootMargin = '0px 0px -48px 0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(shouldStartVisible);

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return [ref, isVisible];
}
