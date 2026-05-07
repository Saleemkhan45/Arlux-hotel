import { useRef } from 'react';

import useViewportActivity from '../../hooks/useViewportActivity.js';

const highlightItems = [
  'Best Luxury Resort',
  'Luxury Hotel In California',
  'Luxury Stay Experience',
  'Modern City Hotel',
  'Health And Fitness',
  'Fitness',
];

function SparkleDivider() {
  return (
    <span
      className="inline-flex h-5 w-5 items-center justify-center text-[#b8844e]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M12 2.75 14.05 9.95 21.25 12l-7.2 2.05L12 21.25l-2.05-7.2L2.75 12l7.2-2.05L12 2.75Z" />
      </svg>
    </span>
  );
}

function TickerItems({ items, ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6" aria-hidden={ariaHidden}>
      {items.map((item) => (
        <div
          key={`${ariaHidden ? 'duplicate' : 'primary'}-${item}`}
          className="flex items-center gap-4 sm:gap-6"
        >
          <span className="whitespace-nowrap font-display text-[1.95rem] leading-none tracking-[-0.04em] text-stone-50 sm:text-[2rem]">
            {item}
          </span>
          <SparkleDivider />
        </div>
      ))}
    </div>
  );
}

export default function HighlightsTickerSection({ items = highlightItems }) {
  const sectionRef = useRef(null);
  const isTickerActive = useViewportActivity(sectionRef, {
    rootMargin: '180px 0px',
    threshold: 0.08,
  });

  if (!items.length) {
    return null;
  }

  return (
    <section
      aria-label="Luxury property highlights"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-[#b8844e]/20 bg-[#1d1a17] py-5 sm:bg-[linear-gradient(180deg,#25221e,#1d1a17)] sm:py-4"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#1d1a17] to-transparent sm:w-12" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#1d1a17] to-transparent sm:w-12" />

      <div
        className="feature-ticker-track flex w-max items-center"
        data-animate={isTickerActive ? 'true' : 'false'}
      >
        <TickerItems items={items} />
        <TickerItems items={items} ariaHidden />
      </div>
    </section>
  );
}
