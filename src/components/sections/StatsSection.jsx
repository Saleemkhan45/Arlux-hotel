import { useEffect, useRef, useState } from 'react';

import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';

const stats = [
  { value: 799, suffix: '', label: 'Active' },
  { value: 35, suffix: '+', label: 'People' },
  { value: 21, suffix: '+', label: 'Years' },
  { value: 12, suffix: '', label: 'Award Winner' },
];

function easeOutCubic(progress) {
  return 1 - (1 - progress) ** 3;
}

function StatItem({ value, suffix = '', label, reduceMotion, startAnimation }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) {
      return undefined;
    }

    if (reduceMotion) {
      setDisplayValue(value);
      return undefined;
    }

    let animationFrameId = 0;
    const durationMs = 1500;
    const animationStart = performance.now();

    const updateValue = (timestamp) => {
      const progress = Math.min((timestamp - animationStart) / durationMs, 1);
      const easedProgress = easeOutCubic(progress);

      setDisplayValue(Math.round(value * easedProgress));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(updateValue);
      }
    };

    animationFrameId = window.requestAnimationFrame(updateValue);

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [reduceMotion, startAnimation, value]);

  return (
    <div className="relative flex min-h-[10.5rem] items-center justify-center border-b border-stone-200/90 px-6 py-8 text-center md:border-b-0 md:border-r md:last:border-r-0">
      <span className="font-display text-[4.9rem] leading-none tracking-[-0.04em] text-[#eadfce] sm:text-[5.8rem]">
        {displayValue}
        {suffix}
      </span>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[0.05rem] text-[1.15rem] text-stone-700">
        {label}
      </span>
    </div>
  );
}

export default function StatsSection({ items = stats }) {
  const sectionRef = useRef(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!sectionRef.current || hasEnteredView) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry?.isIntersecting) {
          return;
        }

        setHasEnteredView(true);
        observer.disconnect();
      },
      {
        threshold: 0.35,
        rootMargin: '0px 0px -8% 0px',
      }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [hasEnteredView]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="bg-[#ece4d8] pb-16 pt-0 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[0.35rem] border border-stone-200 bg-white shadow-[0_12px_28px_rgba(15,23,42,0.03)]">
          <div className="grid md:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => (
              <StatItem
                key={`${item.value}-${item.label}`}
                value={item.value}
                suffix={item.suffix}
                label={item.label}
                reduceMotion={prefersReducedMotion}
                startAnimation={hasEnteredView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
