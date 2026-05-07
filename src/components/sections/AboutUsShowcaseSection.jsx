import { Link } from 'react-router-dom';

import OptimizedImage from '../ui/OptimizedImage.jsx';

const DINING_IMAGE =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80';
const SUITE_IMAGE =
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80';

const FRAMEWORK_METRICS = [
  { label: 'Room Service', value: 90 },
  { label: 'Breakfast Included', value: 55 },
  { label: 'Laundry & Ironing', value: 79 },
];

const FEATURE_ITEMS = [
  {
    title: 'Fitness Center',
    description: 'Wellness spaces for easy daily routines.',
    icon: FitnessCenterIcon,
  },
  {
    title: 'Disinfection',
    description: 'Careful sanitization across guest areas.',
    icon: DisinfectionIcon,
  },
  {
    title: 'Rooms And Suites',
    description: 'Comfort-first stays with refined interiors.',
    icon: RoomsAndSuitesIcon,
  },
  {
    title: 'Store Luggage',
    description: 'Convenient support before check-in and after checkout.',
    icon: StoreLuggageIcon,
  },
];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#c0915e]">
      <span className="h-px w-12 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="font-display text-[1.1rem]">{children}</span>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6 translate-x-[0.08rem]"
      aria-hidden="true"
    >
      <path d="M8 6.3c0-.85.92-1.38 1.66-.95l7.44 4.7c.71.45.71 1.48 0 1.93l-7.44 4.7A1.1 1.1 0 0 1 8 15.7V6.3Z" />
    </svg>
  );
}

function BaseFeatureIcon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function FitnessCenterIcon() {
  return (
    <BaseFeatureIcon>
      <path d="M6 7v10" />
      <path d="M18 7v10" />
      <path d="M9 9.5v5" />
      <path d="M15 9.5v5" />
      <path d="M6 12h12" />
      <path d="M4.5 9.5h2" />
      <path d="M4.5 14.5h2" />
      <path d="M17.5 9.5h2" />
      <path d="M17.5 14.5h2" />
    </BaseFeatureIcon>
  );
}

function DisinfectionIcon() {
  return (
    <BaseFeatureIcon>
      <path d="M8 20h8" />
      <path d="M10 20v-5.5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2V20" />
      <path d="M9 8.5h6" />
      <path d="M10 5h4v3.5h-4z" />
      <path d="M15.5 7.2 18 5.8" />
      <path d="m18.6 10.2 1.4-.1" />
      <path d="m17.2 13.2 1.2.9" />
      <path d="M6.5 13.5c.7-1.7 2.3-3 4.3-3.4" />
    </BaseFeatureIcon>
  );
}

function RoomsAndSuitesIcon() {
  return (
    <BaseFeatureIcon>
      <path d="M4 13.5h16" />
      <path d="M6 13.5V11a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2.5" />
      <path d="M14 13.5V10.5A1.5 1.5 0 0 1 15.5 9h1A1.5 1.5 0 0 1 18 10.5v3" />
      <path d="M5.5 17.5v-4" />
      <path d="M18.5 17.5v-4" />
      <path d="M8.5 7V5.5" />
      <path d="M15.5 7V5.5" />
    </BaseFeatureIcon>
  );
}

function StoreLuggageIcon() {
  return (
    <BaseFeatureIcon>
      <rect x="6" y="6.5" width="12" height="13" rx="2.5" />
      <path d="M9 6.5V5.2A1.7 1.7 0 0 1 10.7 3.5h2.6A1.7 1.7 0 0 1 15 5.2v1.3" />
      <path d="M12 10v6" />
      <path d="M9.5 12.5h5" />
    </BaseFeatureIcon>
  );
}

function FrameworkProgress({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-[1rem] text-stone-950">
        <span>{label}</span>
        <span className="font-semibold">{value}%</span>
      </div>

      <div className="mt-3 h-[0.42rem] overflow-hidden bg-[#efede8]">
        <div className="h-full bg-[#bc8750]" style={{ width: `${value}%` }} aria-hidden="true" />
      </div>
    </div>
  );
}

function FeatureItem({ title, description, icon: Icon }) {
  return (
    <article className="flex items-start gap-4">
      <span className="shrink-0 text-[#bc8750]">
        <Icon />
      </span>

      <div>
        <h3 className="text-[1.65rem] leading-none text-stone-950">{title}</h3>
        <p className="mt-2 max-w-[15rem] text-[0.98rem] leading-6 text-stone-600">{description}</p>
      </div>
    </article>
  );
}

export default function AboutUsShowcaseSection() {
  return (
    <section className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute left-[-7rem] bottom-0 h-72 w-72 rounded-full bg-[#ead8c0]/45 blur-3xl" />
      <div className="pointer-events-none absolute right-[-2rem] top-12 h-[24rem] w-[24rem] rounded-full border border-[#f1e7db] opacity-70" />
      <div className="pointer-events-none absolute right-[8%] top-[20%] hidden h-8 w-8 rounded-full bg-[#bc8750]/15 lg:block" />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
            <div className="relative z-10 max-w-[19rem] overflow-hidden rounded-[1.1rem] shadow-[0_24px_42px_rgba(15,23,42,0.12)] sm:max-w-[20.5rem]">
              <OptimizedImage
                alt="Guests dining with an ocean view"
                className="h-[16rem] w-full object-cover sm:h-[18rem]"
                responsiveWidths={[480, 720, 960, 1200]}
                sizes="(min-width: 640px) 20.5rem, 19rem"
                src={DINING_IMAGE}
              />
            </div>

            <div className="pointer-events-none absolute left-[46%] top-[18%] z-20 hidden h-24 w-24 items-center justify-center rounded-full border border-[#f2e6d8] bg-white/70 shadow-[0_18px_36px_rgba(15,23,42,0.08)] backdrop-blur-md sm:flex">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#bc8750] text-white">
                <PlayIcon />
              </span>
            </div>

            <div className="relative z-0 -mt-12 ml-[20%] w-[58%] overflow-hidden rounded-[1.1rem] shadow-[0_24px_42px_rgba(15,23,42,0.12)] sm:-mt-16 sm:ml-[23%] sm:w-[60%]">
              <OptimizedImage
                alt="Sunlit suite with a coastal view"
                className="h-[12rem] w-full object-cover sm:h-[14rem]"
                responsiveWidths={[320, 480, 640, 960]}
                sizes="(min-width: 640px) 12rem, 58vw"
                src={SUITE_IMAGE}
              />
            </div>

            <div className="absolute bottom-6 left-[10%] z-20 rounded-[0.9rem] bg-[#1f1f1d] px-6 py-6 text-center text-white shadow-[0_22px_40px_rgba(0,0,0,0.25)] sm:left-[12%]">
              <p className="font-display text-[3.1rem] leading-none text-white">21+</p>
              <p className="mt-3 text-[0.95rem] leading-7 text-stone-100">
                Years Of
                <br />
                Experience
              </p>
            </div>
          </div>

          <div className="relative z-10 max-w-[34rem]">
            <SectionEyebrow>Hotel Facilities</SectionEyebrow>

            <h2 className="mt-5 text-[3rem] leading-[1.04] tracking-[-0.04em] text-stone-950 sm:text-[3.6rem]">
              The Framework
            </h2>

            <p className="mt-5 text-[1rem] leading-8 text-stone-600">
              The framework blends modern luxury with timeless design, offering sophisticated
              spaces, elegant details, and a serene atmosphere crafted for elevated guest
              experiences.
            </p>

            <div className="mt-8 space-y-7">
              {FRAMEWORK_METRICS.map((metric) => (
                <FrameworkProgress key={metric.label} {...metric} />
              ))}
            </div>

            <div className="mt-9">
              <Link
                to="/service-page"
                className="inline-flex min-h-[3.2rem] items-center justify-center rounded-[0.3rem] bg-[#1f1f1d] px-7 text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#2b2925]"
              >
                View All Details
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 xl:mt-16 xl:grid-cols-4">
          {FEATURE_ITEMS.map((item) => (
            <FeatureItem key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
