import { useRef, useState } from 'react';

import useViewportActivity from '../../hooks/useViewportActivity.js';
import { testimonials } from './TestimonialsSection.jsx';

const STRIP_IMAGES = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Luxury hotel lounge with reflective interiors',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    alt: 'Palm-lined resort pool at dusk',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    alt: 'Architectural hotel exterior at night',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1519167758481-83f29c8b4d6d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Softly lit hotel suite with draped fabric',
  },
  {
    id: 5,
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    alt: 'Resort exterior with glowing pool reflections',
  },
  {
    id: 6,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    alt: 'Elegant suite with a city-facing view',
  },
];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#c0915e]">
      <span className="h-px w-10 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="text-[0.9rem] font-medium uppercase tracking-[0.3em] text-[#c0915e]">
        {children}
      </span>
    </div>
  );
}

function BuildingSketch() {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full text-[#e6ddd1]"
      aria-hidden="true"
    >
      <path d="M30 191h192" />
      <path d="M60 188v-58l80-21 63 17v62" />
      <path d="M48 188v-34l15-7v41" />
      <path d="M201 188v-45l16 6v39" />
      <path d="M92 184v-39h29v39" />
      <path d="M133 184v-30h23v30" />
      <path d="m60 130 80 21 63-16" />
      <path d="M81 119 151 94l53 15" />
      <path d="m102 108 54-23 40 10" />
      <path d="M164 95V76l15 4v18" />
      <path d="M41 187c7-42 34-75 79-99" />
      <path d="M68 188c4-40 25-73 61-99" />
      <path d="M177 188c1-31 12-57 30-79" />
    </svg>
  );
}

function StarRow({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${
            index < rating ? 'fill-[#f5c34b] text-[#f5c34b]' : 'fill-[#d7d4cd] text-[#d7d4cd]'
          }`}
          aria-hidden="true"
        >
          <path d="M12 2.75 14.84 8.5l6.35.92-4.6 4.48 1.09 6.33L12 17.26 6.32 20.23l1.09-6.33-4.6-4.48 6.35-.92L12 2.75Z" />
        </svg>
      ))}
    </div>
  );
}

function QuoteMarks() {
  return (
    <div className="flex items-end gap-1 text-[#bc8750]">
      <span className="font-display text-[3.6rem] leading-none">"</span>
      <span className="font-display text-[3.6rem] leading-none">"</span>
    </div>
  );
}

function ArrowButton({ direction = 'left', active = false, onClick }) {
  const isLeft = direction === 'left';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? 'Previous testimonial' : 'Next testimonial'}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-[0.3rem] transition duration-300 ${
        active
          ? 'bg-[#bc8750] text-white hover:bg-[#a97542]'
          : 'bg-white text-stone-900 hover:bg-stone-100'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        {isLeft ? <path d="M15 18 9 12l6-6" /> : <path d="m9 18 6-6-6-6" />}
      </svg>
    </button>
  );
}

function StripCard({ image, alt, anchorHref }) {
  return (
    <a
      href={anchorHref}
      className="block h-[13rem] w-[14rem] flex-none overflow-hidden bg-stone-950"
      aria-label={alt}
    >
      <img src={image} alt={alt} className="h-full w-full object-cover" />
    </a>
  );
}

export default function RestaurantGuestReviewsSection({
  items = testimonials,
  sectionId = 'restaurant-reviews',
  showStrip = true,
}) {
  const sectionRef = useRef(null);
  const isStripActive = useViewportActivity(sectionRef, {
    rootMargin: '180px 0px',
    threshold: 0.08,
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex] ?? items[0];
  const clientAvatars = items.slice(0, 3).map((item) => item.avatar);
  const scrollingItems = [...STRIP_IMAGES, ...STRIP_IMAGES];
  const anchorHref = `#${sectionId}`;
  const sectionPaddingClassName = showStrip ? '' : 'pb-16 sm:pb-20 lg:pb-24';
  const sketchPositionClassName = showStrip ? 'bottom-[10.5rem]' : 'bottom-10';

  const goPrevious = () => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  };

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % items.length);
  };

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className={`relative overflow-hidden bg-[#fbf8f3] pt-16 sm:pt-20 lg:pt-24 ${sectionPaddingClassName}`}
    >
      <div
        className={`pointer-events-none absolute left-0 hidden h-40 w-64 lg:block ${sketchPositionClassName}`}
      >
        <BuildingSketch />
      </div>
      <div className="pointer-events-none absolute right-[6%] top-[52%] hidden h-8 w-8 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
          <div className="max-w-[30rem]">
            <SectionEyebrow>Testimonial</SectionEyebrow>

            <h2 className="mt-5 text-[3rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.45rem]">
              What Our Guests Sayz
            </h2>

            <p className="mt-6 text-[1.02rem] leading-8 text-stone-600">
              We pride ourselves on delivering unforgettable experiences, but don&apos;t just
              take our word for it. Our guests return time and again for the impeccable
              service, exquisite surroundings, and the feeling of true indulgence.
            </p>

            <div className="mt-9 flex items-center">
              <div className="flex -space-x-3">
                {clientAvatars.map((avatar, index) => (
                  <img
                    key={`${avatar}-${index}`}
                    src={avatar}
                    alt={`Client ${index + 1}`}
                    className="h-9 w-9 rounded-full border-[3px] border-white object-cover"
                  />
                ))}
              </div>
              <span className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#bc8750] text-[0.85rem] text-white">
                10k
              </span>
            </div>

            <p className="mt-4 text-[1.25rem] text-stone-950">
              More Then <span className="text-[#bc8750]">25K</span> Clients Reviews
            </p>
          </div>

          <div className="max-w-[32rem]">
            <article className="rounded-[0.6rem] border border-[#cf9f71] bg-white px-5 py-5 shadow-[0_18px_34px_rgba(15,23,42,0.04)] sm:px-6 sm:py-6">
              <StarRow rating={activeItem.rating} />

              <p className="mt-5 text-[1rem] italic leading-8 text-stone-700">"{activeItem.review}"</p>

              <div className="mt-5 flex items-end justify-between gap-6">
                <div className="flex items-center gap-3">
                  <img
                    src={activeItem.avatar}
                    alt={activeItem.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[1rem] font-medium text-stone-950">{activeItem.name}</p>
                    <p className="mt-1 text-[0.78rem] text-stone-500">{activeItem.role}</p>
                  </div>
                </div>

                <QuoteMarks />
              </div>
            </article>

            <div className="mt-6 flex items-center justify-center gap-4 lg:justify-start">
              <ArrowButton direction="left" onClick={goPrevious} />

              <div className="flex items-center gap-2">
                {items.slice(0, 3).map((item, index) => (
                  <span
                    key={item.name}
                    className={`h-[0.22rem] rounded-full transition-all duration-300 ${
                      index === activeIndex % 3 ? 'w-8 bg-[#bc8750]' : 'w-4 bg-[#e9e1d7]'
                    }`}
                  />
                ))}
              </div>

              <ArrowButton direction="right" active onClick={goNext} />
            </div>
          </div>
        </div>
      </div>

      {showStrip ? (
        <div className="mt-14 overflow-hidden">
          <div
            className="gallery-marquee-track flex w-max gap-4"
            data-animate={isStripActive ? 'true' : 'false'}
            style={{ animationDuration: '24s' }}
          >
            {scrollingItems.map((item, index) => (
              <StripCard key={`${item.id}-${index}`} anchorHref={anchorHref} {...item} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
