import { useState } from 'react';
import { Link } from 'react-router-dom';

const serviceOffers = [
  {
    title: 'Spa Retreat',
    price: 'From $249 / Night',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
    alt: 'Relaxing spa retreat experience at a luxury resort',
  },
  {
    title: 'Family Fun Package',
    price: 'From $269 / Night',
    image:
      'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=1200&q=80',
    alt: 'Family enjoying a luxury beach vacation together',
  },
  {
    title: 'Traveler Special',
    price: 'From $229 / Night',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    alt: 'Solo traveler enjoying a scenic destination stay',
  },
  {
    title: 'Romantic Getaway',
    price: 'From $289 / Night',
    image:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80',
    alt: 'Romantic couple getaway by the sea',
  },
];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#c0915e]">
      <span className="h-px w-10 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="text-[0.9rem] font-medium uppercase tracking-[0.26em] text-[#c0915e]">
        {children}
      </span>
    </div>
  );
}

function BuildingSketch() {
  return (
    <svg
      viewBox="0 0 360 250"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full text-[#ece3d7]"
      aria-hidden="true"
    >
      <path d="M20 220h210" />
      <path d="M42 216V120l84-24 72 21v99" />
      <path d="M32 216v-55l10-4v59" />
      <path d="M195 216v-70l20 7v63" />
      <path d="M75 214v-52h35v52" />
      <path d="M124 214v-39h27v39" />
      <path d="m42 120 84 24 72-21" />
      <path d="M67 108 134 83l58 16" />
      <path d="m91 95 55-25 46 12" />
      <path d="M154 81V60l14 4v18" />
      <path d="M18 218c6-52 37-98 95-136" />
      <path d="M56 217c4-46 27-89 72-125" />
      <path d="M202 216c2-42 15-78 35-107" />
      <circle cx="68" cy="228" r="12" />
      <circle cx="176" cy="228" r="12" />
      <circle cx="95" cy="228" r="12" />
      <circle cx="203" cy="228" r="12" />
    </svg>
  );
}

function OfferListButton({ title, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-4 text-left"
    >
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-white transition duration-300 ${
          active ? 'bg-[#bc8750]' : 'bg-[#c79a68] group-hover:bg-[#bc8750]'
        }`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </span>

      <span
        className={`text-[1.55rem] leading-none transition duration-300 ${
          active ? 'text-[#bc8750]' : 'text-stone-950 group-hover:text-[#bc8750]'
        }`}
      >
        {title}
      </span>
    </button>
  );
}

function ArrowButton({ direction = 'left', active = false, onClick }) {
  const isLeft = direction === 'left';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? 'Previous offer' : 'Next offer'}
      className={`inline-flex h-12 w-12 items-center justify-center transition duration-300 ${
        active
          ? 'bg-[#bc8750] text-white hover:bg-[#a97542]'
          : 'bg-white text-stone-950 hover:bg-stone-100'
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

function PriceBadge({ children, compact = false }) {
  return (
    <span
      className={`absolute right-0 top-5 bg-[#bc8750] font-semibold uppercase tracking-[0.05em] text-white shadow-[0_14px_24px_rgba(188,135,80,0.18)] ${
        compact ? 'px-3 py-2 text-[0.72rem]' : 'px-5 py-3 text-[0.82rem]'
      }`}
    >
      {children}
    </span>
  );
}

export default function ServiceOfferingsSection({ items = serviceOffers }) {
  const [activeIndex, setActiveIndex] = useState(1);

  if (!items.length) {
    return null;
  }

  const activeItem = items[activeIndex] ?? items[0];
  const previewItem = items[(activeIndex - 1 + items.length) % items.length];

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % items.length);
  };

  return (
    <section className="relative overflow-hidden bg-[#f8f2e9] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute bottom-0 left-0 hidden h-[19rem] w-[23rem] lg:block">
        <BuildingSketch />
      </div>

      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <div className="relative z-10 max-w-[31rem]">
            <SectionEyebrow>Services</SectionEyebrow>

            <h2 className="mt-6 text-[3rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.5rem]">
              Our Offerings
            </h2>

            <p className="mt-6 text-[1rem] leading-8 text-stone-600">
              At our hotel, luxury is more than just a word. It&apos;s a tradition. From
              exquisite design to personalized service, every detail is thoughtfully
              considered for an elevated stay.
            </p>

            <div className="mt-7 space-y-6">
              {items.slice(0, 2).map((item, index) => (
                <OfferListButton
                  key={item.title}
                  title={item.title}
                  active={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>

            <p className="mt-6 text-[1rem] leading-8 text-stone-600">
              At our hotel, luxury is more than just a word. It&apos;s a tradition. From
              exquisite design to personalized service, every detail is thoughtfully
              considered for an elevated stay.
            </p>

            <div className="mt-7 space-y-6">
              {items.slice(2).map((item, index) => (
                <OfferListButton
                  key={item.title}
                  title={item.title}
                  active={activeIndex === index + 2}
                  onClick={() => setActiveIndex(index + 2)}
                />
              ))}
            </div>

            <Link
              to="/service-details"
              className="mt-10 inline-flex min-h-[3.3rem] items-center justify-center rounded-[0.25rem] bg-[#bc8750] px-7 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-[#a97542]"
            >
              View Service Details
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[39rem] lg:mx-0">
            <div className="absolute left-0 top-1/2 z-0 hidden h-[26rem] w-[7rem] -translate-y-1/2 overflow-hidden lg:block">
              <div className="relative h-full w-full overflow-hidden rounded-[0.3rem] bg-white shadow-[0_22px_44px_rgba(15,23,42,0.08)]">
                <img
                  src={previewItem.image}
                  alt={previewItem.alt}
                  className="h-full w-[20rem] max-w-none object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.03),rgba(0,0,0,0.16)_55%,rgba(0,0,0,0.24))]" />
                <PriceBadge compact>{previewItem.price}</PriceBadge>
              </div>
            </div>

            <article className="relative z-10 ml-auto max-w-[31rem] overflow-hidden rounded-[0.3rem] bg-white shadow-[0_26px_52px_rgba(15,23,42,0.08)]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-[24rem] w-full object-cover sm:h-[29rem]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.03),rgba(0,0,0,0.14)_55%,rgba(0,0,0,0.22))]" />
              <PriceBadge>{activeItem.price}</PriceBadge>
            </article>

            <div className="absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 translate-x-1/2 flex-col overflow-hidden rounded-[0.15rem] shadow-[0_20px_32px_rgba(15,23,42,0.12)] lg:flex">
              <ArrowButton direction="left" onClick={showPrevious} />
              <ArrowButton direction="right" active onClick={showNext} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
