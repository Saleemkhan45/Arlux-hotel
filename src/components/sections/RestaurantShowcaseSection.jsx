import { Link } from 'react-router-dom';

const CHEF_IMAGE =
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80';
const DISH_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80';

const FEATURE_TABS = ['Italian Restaurant', 'Spa Complex', "Children's Animators"];

const WORKING_HOURS = [
  { label: 'Breakfast', value: '7:00am - 11:30am' },
  { label: 'Lunch', value: '0:30pm - 4:30pm' },
  { label: 'Dinner', value: '7:30pm - 10:30pm' },
  { label: 'Evening Bar', value: '11:00pm - 02:00pm' },
];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#c0915e]">
      <span className="h-px w-10 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="text-[0.92rem] font-medium uppercase tracking-[0.42em] text-[#c0915e]">
        {children}
      </span>
    </div>
  );
}

function DiningSketch() {
  return (
    <svg
      viewBox="0 0 380 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full text-[#e6ddd2]"
      aria-hidden="true"
    >
      <path d="M286 326V187" />
      <path d="M300 326V187" />
      <path d="M243 326c0-58 22-108 50-139" />
      <path d="M342 326c0-58-22-108-50-139" />
      <path d="M214 247h116" />
      <path d="M228 233c24 0 40 7 58 22" />
      <path d="M315 233c-24 0-40 7-58 22" />
      <path d="M95 328c-3-57 16-108 56-142" />
      <path d="M141 328c-2-55 12-102 45-141" />
      <path d="M44 326h157" />
      <path d="M78 153c21-13 52-17 73 0" />
      <path d="M67 173c25-15 71-17 94 0" />
      <path d="M58 194c34-21 90-23 120 0" />
      <path d="M107 158c-10-41 10-83 52-105" />
      <path d="M147 165c-1-47 22-88 58-113" />
      <path d="M123 176c5-52 35-100 79-127" />
      <path d="M244 326c5-31 13-59 28-79" />
      <path d="M340 326c-6-31-14-59-28-79" />
      <path d="M248 70h64" />
      <path d="M260 84h42" />
      <path d="M275 100h12" />
    </svg>
  );
}

function TabButton({ label, active = false }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-[3rem] items-center justify-center rounded-[0.3rem] px-6 text-[1rem] transition duration-300 ${
        active
          ? 'bg-[#bc8750] font-semibold text-white shadow-[0_14px_28px_rgba(188,135,80,0.2)]'
          : 'bg-[#f4efe8] text-stone-800 hover:bg-[#eadfce]'
      }`}
    >
      {label}
    </button>
  );
}

export default function RestaurantShowcaseSection({ readMoreTo = '/restaurant' }) {
  return (
    <section className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute right-0 bottom-0 hidden h-[22rem] w-[24rem] lg:block">
        <DiningSketch />
      </div>
      <div className="pointer-events-none absolute left-[57%] top-[39%] hidden h-8 w-8 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
          <div className="relative mx-auto w-full max-w-[35rem] lg:mx-0">
            <div className="relative z-10 max-w-[24rem] overflow-hidden rounded-[1.05rem] shadow-[0_24px_42px_rgba(15,23,42,0.1)]">
              <img
                src={CHEF_IMAGE}
                alt="Chef preparing a dish in a modern restaurant kitchen"
                className="h-[14rem] w-full object-cover sm:h-[16rem]"
              />
            </div>

            <div className="relative z-0 -mt-10 ml-[18%] w-[68%] overflow-hidden rounded-[1.05rem] shadow-[0_24px_42px_rgba(15,23,42,0.12)] sm:-mt-12 sm:w-[72%]">
              <img
                src={DISH_IMAGE}
                alt="Signature plated dish served in the restaurant"
                className="h-[18rem] w-full object-cover sm:h-[22rem]"
              />
            </div>

            <div className="absolute bottom-6 left-0 z-20 rounded-[0.9rem] bg-[#1f1f1d] px-7 py-8 text-center text-white shadow-[0_24px_40px_rgba(0,0,0,0.25)] sm:left-0 sm:px-9">
              <p className="font-display text-[3.4rem] leading-none text-white">46+</p>
              <p className="mt-4 text-[1.05rem] leading-8 text-stone-100">
                Experience
                <br />
                Hoteler
              </p>
            </div>
          </div>

          <div className="relative z-10 max-w-[36rem]">
            <SectionEyebrow>Enjoy Your Day</SectionEyebrow>

            <h2 className="mt-6 text-[3rem] leading-[1.06] tracking-[-0.04em] text-stone-950 sm:text-[3.7rem]">
              Locate The Greatest Arlux City Hotel
            </h2>

            <p className="mt-6 text-[1.03rem] leading-8 text-stone-600">
              Discover the perfect stay in the heart of the city. Our hotel is strategically
              located near major business districts, top attractions, and relaxing lifestyle
              spaces designed for memorable days.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {FEATURE_TABS.map((tab, index) => (
                <TabButton key={tab} label={tab} active={index === 0} />
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[1.22rem] text-stone-950">Working Hours:</p>

              <div className="mt-4 space-y-4">
                {WORKING_HOURS.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-[9rem_minmax(0,1fr)] gap-4 text-[1.02rem] text-stone-700"
                  >
                    <span className="font-medium text-stone-950">{item.label} :</span>
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to={readMoreTo}
              className="mt-10 inline-flex min-h-[3.45rem] items-center justify-center rounded-[0.3rem] bg-[#bc8750] px-8 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-[#a97542]"
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
