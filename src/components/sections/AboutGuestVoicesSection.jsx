const GUEST_MARKERS = [
  {
    name: 'Robert Fox',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    className: 'left-[14%] top-[38%] sm:left-[16%] sm:top-[36%]',
  },
  {
    name: 'Marvin McKinney',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    className: 'left-[44%] top-[34%] sm:left-[46%] sm:top-[31%]',
  },
  {
    name: 'Tyler Dunn',
    avatar:
      'https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=300&q=80',
    className: 'left-[68%] top-[38%] sm:left-[67%] sm:top-[36%]',
  },
  {
    name: 'Kristin Watson',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    className: 'left-[26%] top-[60%] sm:left-[28%] sm:top-[58%]',
  },
  {
    name: 'Leslie Alexander',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
    className: 'left-[78%] top-[58%] sm:left-[79%] sm:top-[56%]',
  },
];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center justify-center gap-3 text-[#c0915e]">
      <span className="h-px w-10 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="font-display text-[1.05rem]">{children}</span>
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="h-px w-10 bg-[#d2b08a]" />
    </div>
  );
}

function SunSketch() {
  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full text-[#d9d0c4]"
      aria-hidden="true"
    >
      <path d="M36 120c18-12 42-18 72-18 34 0 54 10 76 10 20 0 39-8 67-8 18 0 35 5 48 14" />
      <path d="M56 110c17-15 34-23 55-23 21 0 37 7 57 7 15 0 31-6 49-6 17 0 31 4 43 11" />
      <path d="M130 80c0-34 24-58 55-58 31 0 54 24 54 58" />
      <path d="M124 80h125" />
      <path d="M132 56H67" />
      <path d="M299 55h-62" />
      <path d="M100 41 74 26" />
      <path d="m266 40 25-15" />
      <path d="M154 20V2" />
      <path d="M214 20V3" />
      <path d="M98 133c25 4 41 15 49 32" />
      <path d="M129 125c33 6 53 18 61 40" />
      <path d="M205 120c-25 6-39 18-49 36" />
      <path d="M229 128c-16 7-25 18-30 31" />
      <path d="M296 70c11 0 18 8 19 19-13 1-21-4-24-14" />
      <path d="M320 80c8-2 14 1 18 7-8 4-15 2-20-4" />
      <path d="M264 87c16 0 31 9 37 22-18 2-31-3-42-14" />
      <path d="M173 143c-9 5-16 12-21 22" />
      <path d="M273 135c17 2 31 8 43 18" />
      <path d="M340 97c9 6 18 15 25 28" />
      <path d="M351 60c6 3 12 9 17 16" />
      <path d="M271 112 290 96l16 14" />
      <path d="M287 98v17" />
      <path d="M284 109h8" />
      <path d="M288 115c10 2 17 7 25 14" />
    </svg>
  );
}

function BalloonSketch() {
  return (
    <svg
      viewBox="0 0 160 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full text-[#d9d0c4]"
      aria-hidden="true"
    >
      <path d="M80 18c34 0 60 31 60 72 0 25-10 49-28 69-9 10-17 24-18 39H66c-1-15-9-29-18-39-18-20-28-44-28-69 0-41 26-72 60-72Z" />
      <path d="M80 18v180" />
      <path d="M53 34c13 28 16 56 8 85" />
      <path d="M107 34c-13 28-16 56-8 85" />
      <path d="M37 60c16 15 28 34 34 57" />
      <path d="M123 60c-16 15-28 34-34 57" />
      <path d="M34 100c17 8 30 20 38 36" />
      <path d="M126 100c-17 8-30 20-38 36" />
      <path d="M66 198h28" />
      <path d="M70 198 60 213h40l-10-15" />
      <path d="M67 198 52 183" />
      <path d="M93 198 108 183" />
      <path d="M72 213c0 4 4 7 8 7s8-3 8-7" />
    </svg>
  );
}

function WorldMapBackdrop() {
  return (
    <svg
      viewBox="0 0 1200 420"
      fill="none"
      className="absolute inset-x-0 top-12 mx-auto h-[16rem] w-full max-w-[58rem] opacity-60 sm:h-[20rem] lg:h-[22rem]"
      aria-hidden="true"
    >
      <defs>
        <pattern id="guest-map-dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2" fill="#ddd2c4" />
        </pattern>
      </defs>

      <g fill="url(#guest-map-dots)">
        <path d="M110 175c31-42 86-73 163-77 23-1 41 7 52 22 13 19 32 30 56 35 30 6 61 18 71 43 10 25-8 48-34 57-27 9-59 8-89 15-36 8-63 29-96 47-28 16-64 30-96 18-25-10-37-35-35-61 1-24 14-42 17-65 3-17-1-34-9-53Z" />
        <path d="M335 247c23 18 42 43 50 73 9 35 4 72-12 105-10 20-26 45-50 47-24 2-39-21-43-43-4-23 2-46 7-69 4-22 5-46-1-68-5-17-10-40 5-52 11-9 30-6 44 7Z" />
        <path d="M447 146c29-31 72-50 118-56 63-8 127-12 190-7 42 3 84 6 125 14 44 9 86 26 131 29 38 2 78 13 93 45 13 28-3 54-29 67-28 14-61 12-92 16-42 4-79 17-116 35-27 13-55 20-85 20-34 0-62 10-89 28-17 11-37 24-58 20-23-4-38-28-48-50-12-28-34-54-58-73-22-17-46-35-57-62-9-22-2-48 25-56Z" />
        <path d="M598 232c20-6 39 8 54 22 19 17 38 33 50 56 14 26 13 60 3 88-10 29-29 57-49 80-13 15-31 31-52 26-20-4-31-25-39-43-12-27-18-56-27-84-9-29-29-56-30-87-1-29 11-50 38-58 17-5 34-4 52 0Z" />
        <path d="M920 304c25-13 57-16 84-10 31 7 64 27 77 57 10 23 5 51-13 68-19 18-47 21-73 16-30-6-58-20-83-38-20-14-42-35-40-62 1-16 10-25 22-31 8-4 17-5 26-10Z" />
      </g>
    </svg>
  );
}

function GuestMarker({ name, avatar, className }) {
  return (
    <div className={`absolute ${className}`}>
      <div className="group relative">
        <img
          src={avatar}
          alt={name}
          className="h-14 w-14 rounded-full border-[4px] border-white object-cover shadow-[0_14px_28px_rgba(15,23,42,0.1)] transition duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
        />
        <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1f1f1d] px-3 py-1 text-[0.72rem] uppercase tracking-[0.08em] text-white opacity-0 shadow-[0_10px_22px_rgba(0,0,0,0.16)] transition duration-300 group-hover:opacity-100">
          {name}
        </span>
      </div>
    </div>
  );
}

export default function AboutGuestVoicesSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute left-0 top-3 h-32 w-80 opacity-80 sm:h-40 sm:w-[28rem]">
        <SunSketch />
      </div>
      <div className="pointer-events-none absolute right-8 top-3 hidden h-40 w-28 opacity-80 sm:block lg:h-52 lg:w-36">
        <BalloonSketch />
      </div>
      <div className="pointer-events-none absolute right-[24%] top-[42%] hidden h-7 w-7 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionEyebrow>Testimonial</SectionEyebrow>

          <h2 className="mt-4 text-[2.8rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.5rem]">
            What Our Guests Say
          </h2>
        </div>

        <div className="relative mx-auto mt-10 h-[18rem] max-w-[980px] sm:mt-12 sm:h-[22rem] lg:h-[24rem]">
          <WorldMapBackdrop />

          {GUEST_MARKERS.map((marker) => (
            <GuestMarker key={marker.name} {...marker} />
          ))}
        </div>
      </div>
    </section>
  );
}
