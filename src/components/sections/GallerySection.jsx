import { useRef } from 'react';

import useViewportActivity from '../../hooks/useViewportActivity.js';
import OptimizedImage from '../ui/OptimizedImage.jsx';

export const galleryImages = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Luxury hotel lobby with artistic details',
    href: '#instagram',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    alt: 'Outdoor poolside lounge with resort atmosphere',
    href: '#instagram',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    alt: 'Resort exterior glowing with evening lighting',
    href: '#instagram',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    alt: 'Premium hospitality lounge with soft lighting',
    href: '#instagram',
  },
  {
    id: 5,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    alt: 'Luxury hotel room with warm ambient lighting',
    href: '#instagram',
  },
  {
    id: 6,
    image:
      'https://images.unsplash.com/photo-1519167758481-83f29c8b4d6d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Luxury dining table setup in a hotel restaurant',
    href: '#instagram',
  },
];

function InstagramIcon({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GalleryCard({ image, alt, href }) {
  return (
    <a
      href={href}
      aria-label={`Open Instagram style preview for ${alt}`}
      className="group relative block h-[12.25rem] w-[15.75rem] flex-none overflow-hidden rounded-[1rem] border border-[#efe3d6] bg-stone-950 shadow-[0_18px_40px_rgba(15,23,42,0.12)] sm:h-[13.25rem] sm:w-[17.5rem] lg:h-[13.5rem] lg:w-[18.5rem]"
    >
      <OptimizedImage
        alt={alt}
        className="h-full w-full object-cover transition duration-[1600ms] ease-out group-hover:scale-110"
        responsiveWidths={[320, 480, 640, 960]}
        sizes="(min-width: 1024px) 18.5rem, (min-width: 640px) 17.5rem, 15.75rem"
        src={image}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.16)_46%,rgba(0,0,0,0.48))] opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex h-16 w-16 scale-75 items-center justify-center rounded-[1rem] border border-white/30 bg-black/35 text-white opacity-0 shadow-[0_16px_34px_rgba(0,0,0,0.28)] backdrop-blur-md transition duration-300 group-hover:scale-100 group-hover:opacity-100 sm:h-20 sm:w-20">
          <InstagramIcon className="h-8 w-8 sm:h-10 sm:w-10" />
        </span>
      </div>
    </a>
  );
}

export default function GallerySection({ items = galleryImages }) {
  const sectionRef = useRef(null);
  const isGalleryActive = useViewportActivity(sectionRef, {
    rootMargin: '180px 0px',
    threshold: 0.08,
  });
  const scrollingItems = [...items, ...items];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="overflow-hidden bg-[#f7f3ed] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.38em] text-amber-700/80">
          Our Instagram
        </p>
        <h2 className="mt-4 text-4xl text-stone-950 sm:text-5xl">Arlux Hotel Theme</h2>
      </div>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f7f3ed] via-[#f7f3ed]/92 to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f7f3ed] via-[#f7f3ed]/92 to-transparent sm:w-24" />

        <div
          className="gallery-marquee-track flex w-max gap-6 py-2"
          data-animate={isGalleryActive ? 'true' : 'false'}
        >
          {scrollingItems.map((item, index) => (
            <GalleryCard key={`${item.id}-${index}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
