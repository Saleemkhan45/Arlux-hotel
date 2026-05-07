import { startTransition, useEffect, useRef, useState } from 'react';

export default function DeferredSection({
  children,
  fallback = null,
  rootMargin = '360px 0px',
}) {
  const containerRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) {
      return undefined;
    }

    const renderDeferredContent = () => {
      startTransition(() => {
        setShouldRender(true);
      });
    };

    if (typeof window === 'undefined' || typeof IntersectionObserver !== 'function') {
      renderDeferredContent();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry?.isIntersecting) {
          return;
        }

        renderDeferredContent();
        observer.disconnect();
      },
      { rootMargin }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [rootMargin, shouldRender]);

  return <div ref={containerRef}>{shouldRender ? children : fallback}</div>;
}
