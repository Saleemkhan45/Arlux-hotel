import { useEffect, useState } from 'react';

export default function useViewportActivity(
  targetRef,
  { rootMargin = '120px 0px', threshold = 0.12 } = {}
) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const targetElement = targetRef.current;

    if (!targetElement) {
      return undefined;
    }

    if (typeof window === 'undefined' || typeof IntersectionObserver !== 'function') {
      setIsActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(Boolean(entry?.isIntersecting));
      },
      {
        rootMargin,
        threshold,
      }
    );

    observer.observe(targetElement);

    return () => observer.disconnect();
  }, [rootMargin, targetRef, threshold]);

  return isActive;
}
