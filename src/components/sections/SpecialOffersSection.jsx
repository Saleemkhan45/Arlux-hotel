import { useEffect, useRef, useState } from 'react';

import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import OptimizedImage from '../ui/OptimizedImage.jsx';

const AUTO_PLAY_DELAY_MS = 3200;
const SLIDE_TRANSITION_MS = 700;
const WHEEL_SCROLL_COOLDOWN_MS = 650;

export const specialOffers = [
  {
    title: 'Family Fun Package',
    category: 'Experience Services',
    description:
      'Escape with your loved one and enjoy a luxury suite, champagne on arrival',
    bullets: [
      '15% off on family suites',
      'The local amusement park',
      'Complimentary tickets',
      'Free meals for kids under 12',
    ],
    originalPrice: '$129.00',
    price: '$99.00',
    image:
      'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Spa & Beauty Center',
    category: 'Relaxation',
    description:
      'Unwind with calming spa rituals, candlelit serenity, and private wellness moments designed to leave you restored from head to toe.',
    bullets: [
      'Private aromatherapy ritual',
      'Complimentary herbal tea service',
      'Late checkout until 2 PM',
      'Pool and steam access',
    ],
    originalPrice: '$199.00',
    price: '$149.00',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Romantic Escape',
    category: 'Private Dining',
    description:
      'Celebrate together with a candlelit dinner, rose petal turndown, and a softly styled suite made for a memorable evening away.',
    bullets: [
      'Chef-curated dinner for two',
      'Rose petal turndown service',
      'In-room breakfast spread',
      'Complimentary late checkout',
    ],
    originalPrice: '$229.00',
    price: '$179.00',
    image:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Weekend Wellness Retreat',
    category: 'Signature Journey',
    description:
      'Reset with sunrise yoga, spa therapies, nourishing breakfasts, and a restorative suite stay shaped around complete calm.',
    bullets: [
      'Sunrise yoga on the terrace',
      'Daily detox breakfast',
      'One signature massage per guest',
      'Mindfulness welcome kit',
    ],
    originalPrice: '$209.00',
    price: '$159.00',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Executive City Break',
    category: 'Premium Stay',
    description:
      'Blend work and indulgence with airport pickup, lounge access, and a polished suite retreat in the heart of the city.',
    bullets: [
      'Executive lounge access',
      'Airport pickup included',
      'Express laundry service',
      'Evening cocktail hour for two',
    ],
    originalPrice: '$239.00',
    price: '$189.00',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
  },
];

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
      <span className="scale-x-[-1] text-[#c89a66]">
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
    </div>
  );
}

function BlueprintDecoration() {
  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M16 134h270" />
      <path d="M40 130V69l78-24 85 20v65" />
      <path d="M28 130V92l12-5v43" />
      <path d="M205 130V82l27 7v41" />
      <path d="M77 128V88h36v40" />
      <path d="M128 128V97h28v31" />
      <path d="m40 69 78 22 85-20" />
      <path d="M65 57 127 33l66 17" />
      <path d="m91 44 55-23 53 13" />
      <path d="M154 31V14l15 4v18" />
      <path d="M10 133c15-39 50-75 112-107" />
      <path d="M64 132c10-33 33-61 71-89" />
      <path d="M223 130c5-30 18-56 39-79" />
    </svg>
  );
}

function BulletIcon({ light = false }) {
  return (
    <span
      className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
        light ? 'bg-white text-[#b8844e]' : 'bg-[#f1e5d7] text-[#b8844e]'
      }`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3" aria-hidden="true">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  );
}

function PreviewOfferCard({ title, image }) {
  return (
    <article className="offer-card-enter relative h-[21rem] w-[18.75rem] flex-none overflow-hidden rounded-[1rem] bg-[#f3f1ec] shadow-[0_22px_40px_rgba(15,23,42,0.06)]">
      <OptimizedImage
        src={image}
        alt={title}
        className="h-full w-full object-cover"
        responsiveWidths={[320, 480, 640]}
        sizes="18.75rem"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.12)_55%,rgba(0,0,0,0.28))]" />

      <div className="absolute bottom-5 right-5 flex items-center gap-1.5 text-white/90">
        <span className="h-6 w-1.5 rounded-full bg-current" />
        <span className="h-6 w-1.5 rounded-full bg-current" />
        <span className="h-6 w-1.5 rounded-full bg-current" />
      </div>
    </article>
  );
}

function FeaturedOfferCard({ title, category, description, bullets, price, originalPrice, image }) {
  return (
    <article className="offer-card-enter relative z-10 overflow-hidden rounded-[0.7rem] bg-[#bf8d58] text-white shadow-[0_28px_52px_rgba(184,132,78,0.22)] sm:rounded-[1rem] sm:bg-[#b8844e] sm:shadow-[0_28px_52px_rgba(184,132,78,0.24)]">
      <div className="flex flex-col lg:grid lg:min-h-[21rem] lg:grid-cols-[minmax(0,0.41fr)_minmax(0,0.59fr)]">
        <div className="px-4 pt-4 sm:px-0 sm:pt-0">
          <div className="relative h-[17rem] overflow-hidden rounded-[0.6rem] sm:h-[18rem] sm:rounded-none lg:h-full">
            <OptimizedImage
              src={image}
              alt={title}
              className="h-full w-full object-cover"
              responsiveWidths={[480, 720, 960, 1200]}
              sizes="(min-width: 1024px) 34rem, 100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.12)_55%,rgba(0,0,0,0.18))]" />
          </div>
        </div>

        <div className="flex flex-1 flex-col px-6 py-7 sm:px-8 sm:py-8 lg:px-8 xl:px-10">
          <p className="text-[1rem] text-white/92">{category}</p>
          <h3 className="mt-4 max-w-[14rem] text-[2.05rem] leading-[1.18] text-white sm:max-w-none sm:text-[2.45rem]">
            {title}
          </h3>
          <p className="mt-4 max-w-[16rem] text-[1rem] leading-[2.05rem] text-white/95 sm:max-w-[31rem] sm:leading-8 sm:text-white/92">
            {description}
          </p>

          <div className="mt-6 grid gap-x-9 gap-y-4 sm:grid-cols-2">
            {bullets.map((item) => (
              <div key={item} className="flex items-center gap-3 text-[1rem] leading-7 text-white">
                <BulletIcon light />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div className="flex items-end gap-4">
              <span className="text-[1.55rem] text-white/65 line-through">{originalPrice}</span>
              <span className="font-display text-[3rem] leading-none text-white">{price}</span>
            </div>

            <a
              href="#booking"
              className="hidden items-center justify-center rounded-[0.45rem] border border-white/30 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-white hover:text-[#9e6b36] lg:inline-flex"
            >
              Book this offer
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function ArrowButton({ direction = 'left', onClick }) {
  const isLeft = direction === 'left';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? 'Show previous offer' : 'Show next offer'}
      className="inline-flex h-12 w-12 items-center justify-center rounded-[0.45rem] border border-[#dfcfbd] bg-white text-stone-900 shadow-[0_12px_24px_rgba(15,23,42,0.04)] transition duration-300 hover:border-[#c79358] hover:bg-[#b8844e] hover:text-white"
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

function getWrappedIndex(index, total) {
  return (index + total) % total;
}

function OfferSlide({ leftOffer, featuredOffer, rightOffer }) {
  return (
    <div className="w-full flex-none px-1 sm:px-1">
      <div className="relative flex items-center justify-center lg:min-h-[25rem]">
        <div className="pointer-events-none absolute left-0 top-1/2 z-0 hidden -translate-y-1/2 lg:block">
          <div className="relative h-[21rem] w-[8.75rem] overflow-hidden">
            <div className="absolute right-0 top-0">
              <PreviewOfferCard {...leftOffer} />
            </div>
            <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#fbf8f3] to-transparent" />
          </div>
        </div>

        <div className="relative z-10 w-full lg:px-[8.75rem] xl:px-[9.25rem]">
          <FeaturedOfferCard {...featuredOffer} />
        </div>

        <div className="pointer-events-none absolute right-0 top-1/2 z-0 hidden -translate-y-1/2 lg:block">
          <div className="relative h-[21rem] w-[8.75rem] overflow-hidden">
            <div className="absolute left-0 top-0">
              <PreviewOfferCard {...rightOffer} />
            </div>
            <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#fbf8f3] to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SpecialOffersSection({ offers = specialOffers, sectionId = 'offers' }) {
  const sectionRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isViewportActive, setIsViewportActive] = useState(false);
  const wheelLockRef = useRef(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!offers.length) {
      return;
    }

    setCurrentSlide(0);
  }, [offers.length]);

  useEffect(() => {
    if (!sectionRef.current || offers.length < 2) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsViewportActive(Boolean(entry?.isIntersecting));
      },
      {
        threshold: 0.25,
        rootMargin: '0px 0px -12% 0px',
      }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [offers.length]);

  useEffect(() => {
    if (offers.length < 2 || isPaused || prefersReducedMotion || !isViewportActive) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCurrentSlide((slideIndex) => getWrappedIndex(slideIndex + 1, offers.length));
    }, AUTO_PLAY_DELAY_MS);

    return () => window.clearInterval(intervalId);
  }, [isPaused, isViewportActive, offers.length, prefersReducedMotion]);

  if (!offers.length) {
    return null;
  }

  const activeIndex = getWrappedIndex(currentSlide, offers.length);

  const handlePause = () => setIsPaused(true);
  const handleResume = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false);
    }
  };
  const handleSelectSlide = (index) => {
    setCurrentSlide(index);
  };
  const handlePreviousSlide = () => {
    if (offers.length < 2) {
      return;
    }

    setCurrentSlide((slideIndex) => getWrappedIndex(slideIndex - 1, offers.length));
  };
  const handleNextSlide = () => {
    if (offers.length < 2) {
      return;
    }

    setCurrentSlide((slideIndex) => getWrappedIndex(slideIndex + 1, offers.length));
  };
  const handleWheelNavigate = (event) => {
    if (offers.length < 2) {
      return;
    }

    const dominantDelta =
      Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;

    if (Math.abs(dominantDelta) < 12) {
      return;
    }

    event.preventDefault();

    const now = Date.now();
    if (now < wheelLockRef.current) {
      return;
    }

    wheelLockRef.current = now + WHEEL_SCROLL_COOLDOWN_MS;

    if (dominantDelta > 0) {
      handleNextSlide();
      return;
    }

    handlePreviousSlide();
  };

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-14 sm:bg-[#fbf8f3] sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-[11rem] w-full text-[#ece4d9] opacity-80 sm:hidden">
        <BlueprintDecoration />
      </div>

      <div className="pointer-events-none absolute right-0 top-0 hidden h-[14rem] w-[28rem] opacity-40 sm:block">
        <div className="absolute right-6 top-0 h-36 w-36 rotate-[24deg] border border-stone-200" />
        <div className="absolute right-16 top-6 h-32 w-32 rotate-[24deg] border border-stone-200" />
        <div className="absolute right-28 top-10 h-24 w-24 rotate-[24deg] border border-stone-200" />
      </div>

      <div className="mx-auto max-w-[1360px] px-0 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="px-4 sm:px-0">
            <SectionEyebrow>Exclusive Deals</SectionEyebrow>
          </div>
          <h2 className="mt-5 px-4 text-[2.95rem] leading-[1.08] tracking-[-0.03em] text-stone-950 sm:mt-6 sm:px-0 sm:text-[3.6rem]">
            Our Special Offers
          </h2>
        </div>

        <div className="mt-9 sm:mt-12 lg:mt-14">
          <div className="relative mx-auto max-w-[1260px]">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-24 bg-gradient-to-r from-[#fbf8f3] via-[#fbf8f3]/92 to-transparent lg:block" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-24 bg-gradient-to-l from-[#fbf8f3] via-[#fbf8f3]/92 to-transparent lg:block" />

            <div
              className="relative isolate"
              onMouseEnter={handlePause}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={handlePause}
              onBlurCapture={handleResume}
              onWheel={handleWheelNavigate}
            >
              <div className="overflow-hidden">
                <div
                  className="flex will-change-transform"
                  style={{
                    transform: `translateX(-${activeIndex * 100}%)`,
                    transition: `transform ${SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                >
                  {offers.map((offer, index) => (
                    <OfferSlide
                      key={offer.title}
                      leftOffer={offers[getWrappedIndex(index - 1, offers.length)]}
                      featuredOffer={offer}
                      rightOffer={offers[getWrappedIndex(index + 1, offers.length)]}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-7 hidden items-center justify-center gap-4 sm:flex">
                <ArrowButton direction="left" onClick={handlePreviousSlide} />

                <div className="flex items-center justify-center gap-2.5">
                  {offers.map((offer, index) => {
                    const isActive = index === activeIndex;

                    return (
                      <button
                        key={offer.title}
                        type="button"
                        onClick={() => handleSelectSlide(index)}
                        aria-label={`Show offer ${index + 1}`}
                        aria-pressed={isActive}
                        className={`inline-flex h-4 items-center rounded-full transition duration-300 ${
                          isActive ? 'w-11 bg-[#e9d9c7]' : 'w-4 bg-[#f0ebe3] hover:bg-[#e0d1bf]'
                        }`}
                      >
                        <span
                          className={`mx-auto rounded-full transition duration-300 ${
                            isActive ? 'h-2.5 w-2.5 bg-[#b8844e]' : 'h-2 w-2 bg-[#d4c0a8]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <ArrowButton direction="right" onClick={handleNextSlide} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
