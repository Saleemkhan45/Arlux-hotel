import { Link } from 'react-router-dom';

import OptimizedImage from '../ui/OptimizedImage.jsx';

const ABOUT_PRIMARY_IMAGE = '/images/about-01.jpg';
const ABOUT_SECONDARY_IMAGE = '/images/about-02.jpg';
const ABOUT_AWARD_IMAGE = '/images/award.svg';
const ABOUT_BOOKING_PHONE_DISPLAY = '0 800 555 44 33';
const ABOUT_BOOKING_PHONE_HREF = 'tel:08005554433';

const DEFAULT_FEATURE_HIGHLIGHTS = [
  {
    title: 'The Greatest Lighting',
    icon: LightingIcon,
  },
  {
    title: 'Pick up & Drop',
    icon: PickupDropIcon,
  },
];

const DEFAULT_AMENITIES = ['Morning Meals for Everyone', 'The Best Parking Space'];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#c0915e]">
      <span className="text-[#c89a66]">
        <svg
          viewBox="0 0 32 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-11"
          aria-hidden="true"
        >
          <path d="M2 7h28" />
          <path d="m2 7 3-3" />
          <path d="m2 7 3 3" />
          <path d="M11 4.7 8.6 7 11 9.3" />
        </svg>
      </span>
      <span className="font-display text-[1.05rem] uppercase tracking-[0.08em]">{children}</span>
    </div>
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
      className="h-11 w-11"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function LightingIcon() {
  return (
    <BaseFeatureIcon>
      <path d="M5.5 4.5v4.2" />
      <path d="M11.8 3.5v6.1" />
      <path d="M18.2 4.5v4.2" />
      <path d="M3.8 9.1h3.4" />
      <path d="M10 9.1h3.5" />
      <path d="M16.5 9.1h3.4" />
      <path d="M5.5 9.1 4.3 13h2.4L5.5 9.1Z" />
      <path d="M11.8 9.1 10.2 15h3.2l-1.6-5.9Z" />
      <path d="M18.2 9.1 17 13h2.4l-1.2-3.9Z" />
      <path d="M11.8 15v4.2" />
      <path d="M8.8 19.2h6" />
    </BaseFeatureIcon>
  );
}

function PickupDropIcon() {
  return (
    <BaseFeatureIcon>
      <path d="M6.8 11.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z" />
      <path d="M6.8 11.2c0 3.3-3.3 5-3.3 5s-3.3-1.7-3.3-5a3.3 3.3 0 1 1 6.6 0Z" />
      <path d="M18.6 7.8a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z" />
      <path d="M18.6 7.8c0 3.3-3.3 5-3.3 5S12 11.1 12 7.8a3.3 3.3 0 1 1 6.6 0Z" />
      <path d="M8.5 15.7h6.1" strokeDasharray="1.8 2.1" />
      <path d="m12.4 14.1 2.2 1.6-2.2 1.6" />
    </BaseFeatureIcon>
  );
}

function ArrowBulletIcon() {
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#bc8750] text-white shadow-[0_10px_18px_rgba(188,135,80,0.22)]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
      <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.54 3.56.54a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.18 2.46.54 3.56a1 1 0 0 1-.24 1l-2.2 2.24Z" />
    </svg>
  );
}

function BlueprintDecoration() {
  return (
    <svg
      viewBox="0 0 360 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M30 248h212" />
      <path d="M58 244V150l82-25 74 21v98" />
      <path d="M48 244v-54l10-4v58" />
      <path d="M214 244v-78l21 7v71" />
      <path d="M86 242v-49h36v49" />
      <path d="M136 242v-37h28v37" />
      <path d="m58 150 82 22 74-21" />
      <path d="M80 135 149 108l60 17" />
      <path d="m100 122 58-27 48 13" />
      <path d="M171 105V82l15 4v23" />
      <path d="M22 246c7-52 41-102 105-143" />
      <path d="M61 246c4-45 28-88 73-126" />
      <path d="M220 244c1-39 12-79 34-109" />
      <circle cx="76" cy="260" r="11" />
      <circle cx="103" cy="260" r="11" />
      <circle cx="190" cy="260" r="11" />
      <circle cx="217" cy="260" r="11" />
    </svg>
  );
}

function FeatureHighlight({ title, icon: Icon }) {
  return (
    <article className="flex items-center gap-4">
      <span className="shrink-0 text-[#bc8750]">
        <Icon />
      </span>
      <h3 className="max-w-[8rem] font-display text-[1.16rem] leading-[1.45] text-stone-700 sm:text-[1.35rem]">
        {title}
      </h3>
    </article>
  );
}

function AmenityItem({ children }) {
  return (
    <div className="flex items-center gap-4">
      <ArrowBulletIcon />
      <span className="font-display text-[1.05rem] text-stone-700 sm:text-[1.12rem]">
        {children}
      </span>
    </div>
  );
}

function ActionButton({ button }) {
  if (!button?.label || !button?.href) {
    return null;
  }

  const className =
    'inline-flex h-[3.15rem] min-w-[10.2rem] items-center justify-center rounded-[0.25rem] bg-[#bc8750] px-7 text-sm font-semibold uppercase tracking-[0.04em] text-white transition duration-300 hover:bg-[#a97542]';

  if (button.href.startsWith('/')) {
    return (
      <Link to={button.href} className={className}>
        {button.label}
      </Link>
    );
  }

  return (
    <a href={button.href} className={className}>
      {button.label}
    </a>
  );
}

export default function AboutSection({
  sectionId = 'pages',
  eyebrow = 'About Us',
  title = 'More Than A Stay - A Legacy Of Luxury',
  description = "At our hotel, luxury is more than just a word - it's a tradition. From exquisite design to personalized service, every detail is thoughtfully curated to create unforgettable experiences. Whether you're here for relaxation or celebration, we offer more than a stay - we offer a legacy of comfort, elegance, and world-class hospitality.",
  primaryImage = ABOUT_PRIMARY_IMAGE,
  primaryImageAlt = 'Luxury hotel lounge with tall windows and seating area',
  secondaryImage = ABOUT_SECONDARY_IMAGE,
  secondaryImageAlt = 'Luxury resort pool illuminated at night',
  awardImage = ABOUT_AWARD_IMAGE,
  awardTitle = 'Award Winning Hotel',
  featureHighlights = DEFAULT_FEATURE_HIGHLIGHTS,
  amenities = DEFAULT_AMENITIES,
  button = { label: 'ABOUT US', href: '/about-us' },
  bookingLabel = 'Booking Now',
  phoneDisplay = ABOUT_BOOKING_PHONE_DISPLAY,
  phoneHref = ABOUT_BOOKING_PHONE_HREF,
}) {
  return (
    <section
      id={sectionId}
      className="relative overflow-hidden bg-white py-12 sm:py-20 lg:py-[5.6rem]"
    >
      <div className="pointer-events-none absolute bottom-[-0.6rem] right-[-1.9rem] h-[16rem] w-[17rem] text-[#f2ece3] opacity-90 sm:bottom-[-1rem] sm:right-[-1rem] sm:h-[19rem] sm:w-[21rem] lg:bottom-[-1.5rem] lg:right-[-0.5rem] lg:h-[19rem] lg:w-[21rem]">
        <BlueprintDecoration />
      </div>

      <div className="mx-auto max-w-[1230px] px-2.5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-[31.5rem_minmax(0,1fr)] lg:items-center lg:gap-12 xl:gap-16">
          <div className="relative mx-auto w-full max-w-[31.5rem] lg:mx-0">
            <div className="relative h-[21.25rem] sm:h-[25rem] lg:h-[30rem]">
              <div className="absolute left-0 top-0 z-10 h-[17.7rem] w-full overflow-hidden rounded-[0.55rem] shadow-[0_20px_40px_rgba(15,23,42,0.08)] sm:h-[21rem] lg:h-[24.4rem] lg:w-[21.45rem] lg:rounded-[0.75rem] lg:shadow-[0_24px_46px_rgba(15,23,42,0.1)]">
                <OptimizedImage
                  src={primaryImage}
                  alt={primaryImageAlt}
                  className="h-full w-full object-cover"
                  width="456"
                  height="520"
                />
              </div>

              <div className="absolute left-[9.8rem] top-[4rem] z-20 hidden w-[10.5rem] rounded-[0.45rem] bg-[#1f1f1d] px-4 py-6 text-center text-white shadow-[0_24px_42px_rgba(15,23,42,0.16)] sm:left-[14.8rem] sm:top-[4.25rem] sm:w-[12.2rem] sm:px-5 sm:py-7 lg:block lg:left-[16.35rem] lg:top-[4.5rem] lg:w-[12.4rem]">
                <OptimizedImage
                  alt=""
                  className="mx-auto h-10 w-auto sm:h-12"
                  aria-hidden="true"
                  src={awardImage}
                />
                <h3 className="mt-4 text-[1.2rem] leading-[1.45] text-white sm:text-[1.45rem]">
                  {awardTitle}
                </h3>
              </div>

              <div className="absolute bottom-0 right-0 z-20 w-[57%] overflow-hidden rounded-[0.4rem] border-[5px] border-white shadow-[0_20px_36px_rgba(15,23,42,0.12)] sm:w-[54%] lg:left-[15rem] lg:right-auto lg:w-[17.65rem] lg:rounded-[0.25rem] lg:border-b-0 lg:border-r-0">
                <OptimizedImage
                  alt={secondaryImageAlt}
                  className="h-[10.8rem] w-full object-cover sm:h-[12.8rem] lg:h-[15.3rem]"
                  src={secondaryImage}
                  width="327"
                  height="351"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-[36.5rem]">
            <SectionEyebrow>{eyebrow}</SectionEyebrow>

            <h2 className="mt-5 max-w-[17.75rem] text-[2.9rem] font-normal leading-[1.06] tracking-[-0.045em] text-stone-950 sm:max-w-[31rem] sm:text-[3.55rem] lg:text-[4.05rem]">
              {title}
            </h2>

            {description ? (
              <p className="mt-6 max-w-[18.1rem] text-[1rem] leading-[2.05rem] text-stone-500 sm:max-w-[34.5rem] sm:text-[1.01rem] sm:leading-[2.45rem]">
                {description}
              </p>
            ) : null}

            {featureHighlights.length ? (
              <div className="mt-6 grid max-w-[18.2rem] gap-5 sm:max-w-[29rem] sm:gap-7 sm:grid-cols-2">
                {featureHighlights.map((feature) => (
                  <FeatureHighlight key={feature.title} {...feature} />
                ))}
              </div>
            ) : null}

            {amenities.length ? (
              <div className="mt-7 max-w-[18.4rem] space-y-4 sm:max-w-none">
                {amenities.map((amenity) => (
                  <AmenityItem key={amenity}>{amenity}</AmenityItem>
                ))}
              </div>
            ) : null}

            <div className="mt-8 flex flex-col gap-5 sm:mt-9 sm:flex-row sm:items-center sm:gap-5">
              <ActionButton button={button} />

              <a
                href={phoneHref}
                className="inline-flex items-center gap-4 transition duration-300 hover:text-[#bc8750]"
              >
                <span className="inline-flex h-[3.6rem] w-[3.6rem] items-center justify-center rounded-full bg-[#1f1f1d] text-white shadow-[0_16px_28px_rgba(15,23,42,0.14)]">
                  <PhoneIcon />
                </span>

                <span>
                  <span className="block text-[0.98rem] text-stone-600">{bookingLabel}</span>
                  <span className="mt-1 block font-display text-[1.35rem] leading-none text-[#bc8750] sm:text-[1.55rem]">
                    {phoneDisplay}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
