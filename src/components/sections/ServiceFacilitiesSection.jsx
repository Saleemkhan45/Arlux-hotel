const facilities = [
  {
    title: 'Smart Key',
    icon: SmartKeyIcon,
  },
  {
    title: 'Free Car Parking',
    icon: ParkingIcon,
  },
  {
    title: 'Fast Wifi Interner',
    icon: WifiIcon,
  },
  {
    title: 'Room Service',
    icon: RoomServiceIcon,
  },
  {
    title: 'Food & Drink',
    icon: FoodDrinkIcon,
  },
  {
    title: 'Swimming - Pool',
    icon: SwimmingPoolIcon,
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
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="h-px w-10 bg-[#d2b08a]" />
    </div>
  );
}

function FacilityCard({ title, icon: Icon }) {
  return (
    <article className="flex min-h-[8rem] flex-col items-center justify-center rounded-[0.2rem] bg-[#f7f6f2] px-5 py-8 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_32px_rgba(15,23,42,0.05)]">
      <span className="text-[#bc8750]">
        <Icon />
      </span>
      <h3 className="mt-4 text-[1.05rem] leading-7 text-stone-950">{title}</h3>
    </article>
  );
}

function BaseIcon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-9 w-9"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function SmartKeyIcon() {
  return (
    <BaseIcon>
      <path d="M14.5 7.5a3.5 3.5 0 1 0-3.8 3.48" />
      <path d="M10.7 10.98 4 17.7V20h2.3l1.2-1.2v-1.3h1.3L10 16.2v-1.3h1.3l2.9-2.9" />
      <circle cx="11" cy="7.5" r=".4" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

function ParkingIcon() {
  return (
    <BaseIcon>
      <path d="M4 15.5h16" />
      <path d="M6 15.5v-4.1l2.4-2.9h7.2l2.4 2.9v4.1" />
      <path d="M8.5 8.5 9.7 5h4.6l1.2 3.5" />
      <circle cx="8" cy="17.5" r="1.3" />
      <circle cx="16" cy="17.5" r="1.3" />
      <path d="M19 7.2h2v3.4h-2" />
    </BaseIcon>
  );
}

function WifiIcon() {
  return (
    <BaseIcon>
      <path d="M3.5 9.5a13 13 0 0 1 17 0" />
      <path d="M6.8 12.8a8.2 8.2 0 0 1 10.4 0" />
      <path d="M10.1 16.1a3.5 3.5 0 0 1 3.8 0" />
      <path d="M4.5 6.7h15" />
      <circle cx="12" cy="19" r=".6" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

function RoomServiceIcon() {
  return (
    <BaseIcon>
      <path d="M4 14h16" />
      <path d="M6 14a6 6 0 0 1 12 0" />
      <path d="M12 8V6.2" />
      <path d="M4.5 17.5h15" />
      <path d="m6.2 8.8-1.2 1.2" />
    </BaseIcon>
  );
}

function FoodDrinkIcon() {
  return (
    <BaseIcon>
      <path d="M6.5 4.5v6" />
      <path d="M9 4.5v6" />
      <path d="M6.5 10c0 1.8 1 2.9 2.5 3.4V20" />
      <path d="M14.5 5h4l-2 4h-2Z" />
      <path d="M16.5 9V20" />
    </BaseIcon>
  );
}

function SwimmingPoolIcon() {
  return (
    <BaseIcon>
      <path d="M7 6a2.5 2.5 0 1 1 5 0v8" />
      <path d="M12 10h4l1.5 2.2" />
      <path d="M3.5 18.5c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0" />
    </BaseIcon>
  );
}

export default function ServiceFacilitiesSection() {
  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute right-[8%] top-[66%] hidden h-8 w-8 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Facilities</SectionEyebrow>
          <h2 className="mt-5 text-[3rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.5rem]">
            Hotl&apos;s Facilities
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {facilities.map((facility) => (
            <FacilityCard key={facility.title} {...facility} />
          ))}
        </div>
      </div>
    </section>
  );
}
