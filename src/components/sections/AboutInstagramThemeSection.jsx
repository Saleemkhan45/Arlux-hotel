import { useEffect, useRef, useState } from 'react';

import useViewportActivity from '../../hooks/useViewportActivity.js';
import OptimizedImage from '../ui/OptimizedImage.jsx';

const INSTAGRAM_IMAGES = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    alt: 'Luxury resort exterior glowing with warm evening lighting',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    alt: 'Elegant hotel room with layered lighting and a city view',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    alt: 'High-end hotel lounge with dark reflective finishes',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    alt: 'Palm-lined pool area at a luxury resort',
  },
  {
    id: 5,
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    alt: 'Architectural hotel exterior illuminated at night',
  },
  {
    id: 6,
    image:
      'https://images.unsplash.com/photo-1519167758481-83f29c8b4d6d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Softly lit luxury suite with draped fabric details',
  },
  {
    id: 7,
    image: '/images/hero-01-optimized.jpg',
    alt: 'Luxury hotel suite with warm lighting and dramatic evening atmosphere',
  },
];

const INSTAGRAM_FALLBACK_IMAGE = '/images/about-01.jpg';

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center justify-center gap-3 text-[#c0915e]">
      <span className="h-px w-10 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="font-display text-[1.05rem]">{children}</span>
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="h-px w-10 bg-[#d2b08a]" />
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5.5 w-5.5"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ThemeImageCard({ image, alt, className = '' }) {
  const [imageSrc, setImageSrc] = useState(image);

  useEffect(() => {
    setImageSrc(image);
  }, [image]);

  return (
    <a
      href="#instagram"
      aria-label={`Open Instagram-style preview for ${alt}`}
      className={`group relative block min-w-0 overflow-hidden rounded-[0.15rem] bg-stone-950 ${className}`}
    >
      <OptimizedImage
        alt={alt}
        className="h-[13rem] w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.05] sm:h-[14rem] xl:h-[15rem]"
        onError={() => {
          if (imageSrc !== INSTAGRAM_FALLBACK_IMAGE) {
            setImageSrc(INSTAGRAM_FALLBACK_IMAGE);
          }
        }}
        responsiveWidths={[320, 480, 640, 960]}
        sizes="(min-width: 1280px) 19rem, (min-width: 1024px) 18rem, (min-width: 640px) 16rem, 50vw"
        src={imageSrc}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.2)_52%,rgba(0,0,0,0.42))] opacity-0 transition duration-500 ease-out group-hover:opacity-100" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex h-12 w-12 scale-[0.94] items-center justify-center rounded-full border border-white/35 bg-black/30 text-white opacity-0 backdrop-blur-sm transition duration-500 ease-out group-hover:scale-100 group-hover:opacity-100">
          <InstagramIcon />
        </span>
      </div>
    </a>
  );
}

export default function AboutInstagramThemeSection({ items = INSTAGRAM_IMAGES, showHeader = true }) {
  const sectionRef = useRef(null);
  const isGalleryActive = useViewportActivity(sectionRef, {
    rootMargin: '180px 0px',
    threshold: 0.08,
  });
  const scrollingItems = [...items, ...items];
  const sectionPaddingClassName = showHeader
    ? 'pt-16 sm:pt-20 lg:pt-24'
    : 'pt-4 sm:pt-6 lg:pt-8';

  return (
    <section
      id="instagram"
      ref={sectionRef}
      className={`overflow-hidden bg-[#fbf8f3] ${sectionPaddingClassName}`}
    >
      {showHeader ? (
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <SectionEyebrow>Our Instagram</SectionEyebrow>
          <h2 className="mt-4 text-[2.9rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.4rem]">
            Arlux Hotel Theme
          </h2>
        </div>
      ) : null}

      <div className={`${showHeader ? 'mt-10' : 'mt-0'} grid grid-cols-2 gap-3 px-4 sm:hidden`}>
        {items.slice(0, 6).map((item) => (
          <ThemeImageCard key={item.id} {...item} />
        ))}
      </div>

      <div className={`relative ${showHeader ? 'mt-10' : 'mt-0'} hidden overflow-hidden sm:block`}>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#fbf8f3] via-[#fbf8f3]/96 to-transparent lg:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#fbf8f3] via-[#fbf8f3]/96 to-transparent lg:w-24" />

        <div
          className="gallery-marquee-track flex w-max gap-4 py-1"
          data-animate={isGalleryActive ? 'true' : 'false'}
        >
          {scrollingItems.map((item, index) => (
            <ThemeImageCard
              key={`${item.id}-${index}`}
              {...item}
              className="w-[16rem] flex-none lg:w-[18rem] xl:w-[19rem]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
