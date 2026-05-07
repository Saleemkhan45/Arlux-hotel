import { useEffect, useRef, useState } from 'react';

import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import OptimizedImage from '../ui/OptimizedImage.jsx';

const AUTO_PLAY_DELAY_MS = 2800;
const SLIDE_TRANSITION_MS = 0.9;

export const testimonials = [
  {
    name: 'Marvin McKinney',
    role: 'Product Manager',
    rating: 4,
    review:
      "From the moment we arrived, every detail was flawless. The staff anticipated our every need, and the suite was pure perfection. We'll be back soon!",
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Kristin Watson',
    role: 'Travel Editor',
    rating: 5,
    review:
      'The atmosphere felt warm, polished, and deeply relaxing. Every space carried a sense of quiet luxury that made the whole stay unforgettable.',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Robert Fox',
    role: 'Creative Director',
    rating: 4,
    review:
      'From the service to the suites, everything felt considered and personal. It was elegant without trying too hard, which made it even more memorable.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Leslie Alexander',
    role: 'Interior Stylist',
    rating: 5,
    review:
      'Everything felt curated, calm, and beautifully maintained. It was one of those stays where the design and service worked together perfectly.',
    avatar:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
  },
];

const clientAvatars = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=300&q=80',
];

function getWrappedIndex(index, total) {
  return (index + total) % total;
}

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#b8844e]">
      <span className="text-[#c89a66]">
        <svg
          viewBox="0 0 34 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-11"
          aria-hidden="true"
        >
          <path d="M2 7h30" />
          <path d="m2 7 3-3" />
          <path d="m2 7 3 3" />
          <path d="M12 4.6 9.5 7 12 9.4" />
        </svg>
      </span>
      <span className="text-[0.95rem] font-medium uppercase tracking-[0.08em]">{children}</span>
    </div>
  );
}

function BlueprintDecoration() {
  return (
    <svg
      viewBox="0 0 420 240"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M20 180h275" />
      <path d="M52 176V94l92-27 86 24v85" />
      <path d="M42 176v-51l10-4v55" />
      <path d="M229 176v-63l24 8v55" />
      <path d="M86 174v-47h40v47" />
      <path d="M141 174v-35h28v35" />
      <path d="m52 94 92 24 86-24" />
      <path d="M77 80 149 52l63 18" />
      <path d="m100 66 58-25 49 12" />
      <path d="M171 50V26l16 4v20" />
      <path d="M16 178c10-45 47-90 118-128" />
      <path d="M74 177c6-39 30-73 76-104" />
      <path d="M243 175c4-35 17-64 39-89" />
    </svg>
  );
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < rating;

        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            className={`h-5 w-5 ${filled ? 'fill-[#ffc84d] text-[#ffc84d]' : 'fill-[#d7d4cd] text-[#d7d4cd]'}`}
            aria-hidden="true"
          >
            <path d="M12 2.75 14.84 8.5l6.35.92-4.6 4.48 1.09 6.33L12 17.26 6.32 20.23l1.09-6.33-4.6-4.48 6.35-.92L12 2.75Z" />
          </svg>
        );
      })}
    </div>
  );
}

function QuoteMark() {
  return (
    <div className="flex items-end gap-1 text-[#b8844e]">
      <span className="font-display text-[4rem] leading-none">"</span>
      <span className="font-display text-[4rem] leading-none">"</span>
    </div>
  );
}

function ArrowButton({ direction = 'left', onClick, active = false }) {
  const isLeft = direction === 'left';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? 'Previous testimonial' : 'Next testimonial'}
      className={`inline-flex h-12 w-12 items-center justify-center rounded-[0.3rem] border transition duration-300 ${
        active
          ? 'border-[#b8844e] bg-[#b8844e] text-white hover:bg-[#c79358]'
          : 'border-[#efe4d4] bg-white text-stone-900 hover:bg-stone-100'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        {isLeft ? <path d="M15 18 9 12l6-6" /> : <path d="m9 18 6-6-6-6" />}
      </svg>
    </button>
  );
}

function ClientReviewCluster() {
  return (
    <div>
      <div className="flex items-center">
        <div className="flex -space-x-3">
          {clientAvatars.map((avatar, index) => (
            <OptimizedImage
              key={avatar}
              alt={`Client ${index + 1}`}
              className="h-14 w-14 rounded-full border-[3px] border-white object-cover shadow-[0_10px_20px_rgba(15,23,42,0.08)]"
              responsiveWidths={[96, 192, 300]}
              sizes="3.5rem"
              src={avatar}
            />
          ))}
        </div>

        <span className="-ml-3 inline-flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-white bg-[#b8844e] font-display text-[1.25rem] text-white shadow-[0_12px_24px_rgba(184,132,78,0.16)]">
          10k
        </span>
      </div>

      <p className="mt-5 text-[1.05rem] leading-8 text-stone-800 sm:text-[1.35rem] sm:leading-9">
        More Then <span className="text-[#b8844e]">25K</span> Clients Reviews
      </p>
    </div>
  );
}

function FeaturedTestimonialCard({ item }) {
  return (
    <article className="w-full overflow-hidden rounded-[0.95rem] border border-[#d6a978] bg-white px-5 py-6 shadow-[0_18px_34px_rgba(15,23,42,0.03)] sm:px-9 sm:py-10">
      <StarRating rating={item.rating} />

      <p className="mt-6 max-w-[28rem] text-[1rem] leading-[2.1rem] text-stone-900 italic sm:mt-7 sm:text-[1.04rem] sm:leading-9">
        {item.review}
      </p>

      <div className="mt-7 flex min-w-0 items-end justify-between gap-4 sm:mt-8 sm:gap-6">
        <div className="flex min-w-0 items-center gap-4">
          <OptimizedImage
            alt={item.name}
            className="h-12 w-12 rounded-full object-cover shadow-[0_10px_18px_rgba(15,23,42,0.08)] sm:h-14 sm:w-14"
            responsiveWidths={[96, 192, 300]}
            sizes="(min-width: 640px) 3.5rem, 3rem"
            src={item.avatar}
          />
          <div className="min-w-0">
            <p className="truncate font-display text-[1.55rem] leading-none text-stone-950 sm:text-[1.8rem]">
              {item.name}
            </p>
            <p className="mt-1.5 text-[0.98rem] text-stone-600 sm:mt-2 sm:text-[1rem]">
              {item.role}
            </p>
          </div>
        </div>

        <QuoteMark />
      </div>
    </article>
  );
}

function TestimonialSlide({ item, slideWidthPercent }) {
  return (
    <div className="min-w-0 flex-none" style={{ width: `${slideWidthPercent}%` }}>
      <div className="w-full min-w-0 lg:px-[4.4rem]">
        <FeaturedTestimonialCard item={item} />
      </div>
    </div>
  );
}

export default function TestimonialsSection({ items = testimonials }) {
  const sectionRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isViewportActive, setIsViewportActive] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!items.length) {
      return;
    }

    setCurrentSlide(0);
  }, [items.length]);

  useEffect(() => {
    if (!sectionRef.current || items.length < 2) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsViewportActive(Boolean(entry?.isIntersecting));
      },
      {
        threshold: 0.25,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    if (items.length < 2 || isPaused || prefersReducedMotion || !isViewportActive) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCurrentSlide((slideIndex) => getWrappedIndex(slideIndex + 1, items.length));
    }, AUTO_PLAY_DELAY_MS);

    return () => window.clearInterval(intervalId);
  }, [isPaused, isViewportActive, items.length, prefersReducedMotion]);

  if (!items.length) {
    return null;
  }

  const activeIndex = getWrappedIndex(currentSlide, items.length);

  const goToPrevious = () => {
    if (items.length < 2) {
      return;
    }

    setCurrentSlide((slideIndex) => getWrappedIndex(slideIndex - 1, items.length));
  };

  const goToNext = () => {
    if (items.length < 2) {
      return;
    }

    setCurrentSlide((slideIndex) => getWrappedIndex(slideIndex + 1, items.length));
  };

  const handleSelectSlide = (index) => {
    setCurrentSlide(index);
  };

  const slideWidthPercent = 100 / items.length;
  const trackTranslatePercent = activeIndex * slideWidthPercent;
  const trackTransition = prefersReducedMotion
    ? 'transform 10ms linear'
    : `transform ${SLIDE_TRANSITION_MS}s ease-in-out`;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-14 sm:bg-[#fbf8f3] sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute bottom-0 left-0 h-[14rem] w-full text-[#eee6db] opacity-85 sm:hidden">
        <BlueprintDecoration />
      </div>

      <div className="pointer-events-none absolute bottom-8 left-0 hidden h-[16rem] w-[34rem] opacity-30 sm:block">
        <div className="absolute left-10 bottom-0 h-36 w-36 rotate-[24deg] border border-stone-200" />
        <div className="absolute left-20 bottom-5 h-32 w-32 rotate-[24deg] border border-stone-200" />
        <div className="absolute left-28 bottom-10 h-24 w-24 rotate-[24deg] border border-stone-200" />
        <div className="absolute left-0 bottom-14 h-48 w-60 border border-stone-200" />
      </div>

      <div className="mx-auto max-w-[1220px] px-2 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="relative z-10 max-w-[18.5rem] px-2 sm:max-w-[34rem] sm:px-0">
            <SectionEyebrow>Testimonial</SectionEyebrow>

            <h2 className="mt-5 text-[2.95rem] leading-[1.1] tracking-[-0.03em] text-stone-950 sm:mt-6 sm:text-[3.6rem]">
              What Our Guests Sayz
            </h2>

            <p className="mt-6 text-[1rem] leading-[2.05rem] text-stone-600 sm:mt-7 sm:text-[1.05rem] sm:leading-9">
              We pride ourselves on delivering unforgettable experiences but don&apos;t just
              take our word for it. Our guests return time and again for the impeccable
              service, exquisite surroundings, and the feeling of true indulgence.
            </p>

            <div className="mt-10 sm:mt-12">
              <ClientReviewCluster />
            </div>
          </div>

          <div
            className="relative z-10 min-w-0 px-2 sm:px-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="w-full min-w-0 overflow-hidden">
              <div
                className="flex will-change-transform"
                style={{
                  width: `${items.length * 100}%`,
                  transform: `translateX(-${trackTranslatePercent}%)`,
                  transition: trackTransition,
                }}
              >
                {items.map((item) => (
                  <TestimonialSlide
                    key={item.name}
                    item={item}
                    slideWidthPercent={slideWidthPercent}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 px-1 sm:mt-11 sm:justify-center sm:gap-4 sm:px-0 lg:justify-center">
              <ArrowButton direction="left" onClick={goToPrevious} />

              <div className="flex items-center gap-2 sm:gap-2.5">
                {items.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleSelectSlide(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-pressed={index === activeIndex}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex ? 'w-12 bg-[#b8844e]' : 'w-7 bg-white/90 hover:bg-[#dcccb9]'
                    }`}
                  />
                ))}
              </div>

              <ArrowButton direction="right" onClick={goToNext} active />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
