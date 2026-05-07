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
    title: 'Fast Wifi Internet',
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
    title: 'Swimming Pool',
    icon: SwimmingPoolIcon,
  },
];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center justify-center gap-3 text-[#bc8750]">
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
      <span className="text-[0.86rem] font-medium uppercase tracking-[0.08em] sm:text-[0.95rem]">
        {children}
      </span>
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

function FacilityIconShell({ children }) {
  return (
    <div className="relative z-10 mx-auto inline-flex h-16 w-16 items-center justify-center text-[#b8844e] transition duration-500 group-hover:scale-[1.04] group-hover:text-[#a8713e]">
      {children}
    </div>
  );
}

function FacilityCard({ title, icon: Icon }) {
  return (
    <article className="group relative overflow-hidden rounded-[0.32rem] border border-[#f3ede4] bg-[#fcfbf8] px-6 py-11 text-center transition duration-500 hover:-translate-y-1 hover:border-[#e4d3bf] hover:shadow-[0_20px_36px_rgba(184,132,78,0.1)] sm:px-7 sm:py-12">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(184,132,78,0.06),transparent_48%,rgba(255,255,255,0.62))] opacity-0 transition duration-500 group-hover:opacity-100" />
      <FacilityIconShell>
        <Icon />
      </FacilityIconShell>
      <h3 className="relative z-10 mt-4 font-display text-[1.7rem] leading-[1.2] text-stone-900 transition duration-300 group-hover:text-[#8f653b] sm:text-[1.78rem]">
        {title}
      </h3>
    </article>
  );
}

function BaseIcon({ children }) {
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

function SmartKeyIcon() {
  return (
    <BaseIcon>
      <path d="M7 9.4h10a1.6 1.6 0 0 1 1.6 1.6v6.2H5.4V11A1.6 1.6 0 0 1 7 9.4Z" />
      <path d="M13.5 13.2h3.2" />
      <path d="M8 13.2h2.2" />
      <path d="M10.3 13.2a2.25 2.25 0 1 1 0 4.5" />
      <path d="M10.3 15.45H14" />
      <path d="M9.5 6.3a4.9 4.9 0 0 1 5 0" />
      <path d="M11.1 4.4a2.8 2.8 0 0 1 1.8-.6c.63 0 1.23.22 1.72.6" />
    </BaseIcon>
  );
}

function ParkingIcon() {
  return (
    <BaseIcon>
      <path d="M4.5 14.4h12.2l1.5-3.2a1.2 1.2 0 0 0-1.08-1.72H7.9c-.58 0-1.02.23-1.36.74L4.5 14.4Z" />
      <path d="M6.2 14.4v2.3" />
      <path d="M15.2 14.4v2.3" />
      <circle cx="7.5" cy="16.9" r="1.2" />
      <circle cx="13.9" cy="16.9" r="1.2" />
      <path d="M19 5h2.6v6.5H19" />
      <path d="M19 5h-2.1" />
      <path d="M19 8.2h1.9" />
    </BaseIcon>
  );
}

function WifiIcon() {
  return (
    <BaseIcon>
      <path d="M3.5 9.5a13 13 0 0 1 17 0" />
      <path d="M6.8 12.8a8.2 8.2 0 0 1 10.4 0" />
      <path d="M10.1 16.1a3.5 3.5 0 0 1 3.8 0" />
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
    </BaseIcon>
  );
}

function FoodDrinkIcon() {
  return (
    <BaseIcon>
      <path d="M7 4v6" />
      <path d="M9.5 4v6" />
      <path d="M7 9.5c0 1.8 1 2.9 2.5 3.5V20" />
      <path d="M15 4c1.6 2 2 4.2 2 6.2S16.6 14 15 15v5" />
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

export default function FacilitiesSection() {
  return (
    <section id="services" className="bg-white py-14 sm:py-18 lg:py-24">
      <div className="mx-auto max-w-[1120px] px-3 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Facilities</SectionEyebrow>
          <h2 className="mt-5 text-[2.55rem] font-normal leading-none text-stone-950 sm:text-[3.25rem]">
            Hotl&apos;s Facilities
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {facilities.map((facility) => (
            <FacilityCard key={facility.title} {...facility} />
          ))}
        </div>
      </div>
    </section>
  );
}
