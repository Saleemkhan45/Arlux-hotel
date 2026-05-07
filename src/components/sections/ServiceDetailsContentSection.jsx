import { useState } from 'react';

const categories = [
  'Smart Key',
  'Free Car Parking',
  'Fast Wifi Internet',
  'Room Service',
  'Food & Drink',
  'Swimming Pool',
];

const packageInclusions = [
  {
    title: 'Family-Size Room Or Suite',
    description:
      'Spacious accommodations with extra beds or connecting rooms, ideal for families.',
  },
  {
    title: 'Daily Breakfast Buffet For The Family',
    description:
      'A variety of kid-friendly and healthy options included each morning.',
  },
  {
    title: 'Welcome Gifts For Children',
    description:
      'Fun surprises like toys, coloring books, or snack packs upon arrival.',
  },
  {
    title: "Complimentary Kids' Club Access",
    description:
      'Supervised activities, games, and crafts for different age groups.',
  },
  {
    title: 'Family Movie Night Experience',
    description:
      'Enjoy in-room movie setup or join our weekly family screenings with popcorn.',
  },
  {
    title: 'Kids Eat Free (Under Age 6)',
    description:
      "Special dining benefits when ordering from the children's menu with a paying adult.",
  },
  {
    title: "Access To Family Pool And Kids' Play Area",
    description: 'Safe, clean recreational areas for fun and relaxation.',
  },
  {
    title: 'Free Late Check-Out (Based On Availability)',
    description: 'Enjoy a little more time before departure.',
  },
];

const bookingInfo = [
  {
    title: 'Availability',
    description: 'Year-round (subject to blackout dates).',
  },
  {
    title: 'Minimum Stay',
    description: '2 nights.',
  },
  {
    title: 'How To Book',
    description:
      'Select the Family Fun Package when reserving your room online or contact our reservations team.',
  },
  {
    title: 'Cancellation Policy',
    description: 'Flexible options available. Check specific rates for exact terms.',
  },
];

const hours = [
  { label: 'Breakfast', value: '7.00 AM to 10.30 AM' },
  { label: 'Lunch', value: '1.00 PM to 2.30 PM' },
  { label: 'Supper', value: '6.00 PM to 7.00 PM' },
  { label: 'Dinner', value: '9.30 PM to 11.00 PM' },
  { label: 'Super Offer', value: 'Monday To Friday' },
];

const faqs = [
  {
    question: 'Can I Participate In Events Without Being A Member?',
    answer:
      'Yes. Selected events, dining experiences, and seasonal family programs are open to non-members with advance reservation.',
  },
  {
    question: 'Are There Events For Beginners And Experienced Guests?',
    answer:
      "Yes. We offer family activities and curated experiences tailored to every comfort level, whether you're visiting for the first time or returning for a longer luxury stay.",
  },
  {
    question: 'Do You Provide Full Restorations For Vintage Motorcycles?',
    answer:
      'No. This page highlights our hotel services only, including family stays, concierge planning, wellness access, and curated dining moments.',
  },
  {
    question: 'Are There Exclusive Merchandise Items For Club Members?',
    answer:
      'Members receive access to limited-edition gifts and seasonal amenities, while hotel guests can still shop selected signature items during their stay.',
  },
];

function ArrowCircleIcon() {
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1f1f1d] text-white">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-3 w-3"
        aria-hidden="true"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  );
}

function CheckIcon() {
  return (
    <span className="mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#bc8750] text-white">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3 w-3"
        aria-hidden="true"
      >
        <path d="m5 12 4 4 10-10" />
      </svg>
    </span>
  );
}

function ChevronIcon({ open = false }) {
  return (
    <span
      className={`inline-flex h-10 w-10 items-center justify-center text-[#bc8750] transition duration-300 ${
        open ? 'rotate-90' : ''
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
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.54 3.56.54a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.18 2.46.54 3.56a1 1 0 0 1-.24 1l-2.2 2.24Z" />
    </svg>
  );
}

function SidebarPanel({ title, children }) {
  return (
    <article className="rounded-[1rem] bg-[#f7f5f1] px-6 py-7 shadow-[0_18px_36px_rgba(15,23,42,0.04)] sm:px-8">
      <h3 className="text-[2rem] leading-none text-stone-950">{title}</h3>
      <div className="mt-6 h-px bg-[#ddd5ca]" />
      <div className="mt-6">{children}</div>
    </article>
  );
}

function CategoryItem({ label, active = false }) {
  return (
    <button
      type="button"
      className={`flex w-full items-center justify-between rounded-[0.35rem] px-5 py-5 text-left text-[1rem] transition duration-300 ${
        active
          ? 'bg-white text-stone-950 shadow-[0_12px_28px_rgba(15,23,42,0.05)]'
          : 'bg-white text-stone-700 hover:bg-[#fcfaf7] hover:text-stone-950'
      }`}
    >
      <span>{label}</span>
      <ArrowCircleIcon />
    </button>
  );
}

function DetailList({ items }) {
  return (
    <div className="space-y-6">
      {items.map((item) => (
        <div key={item.title} className="flex items-start gap-4">
          <CheckIcon />
          <div>
            <h3 className="text-[1.22rem] leading-7 text-stone-950">{item.title}</h3>
            <p className="mt-1 text-[1rem] leading-8 text-stone-600">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function FaqItem({ item, open = false, onToggle }) {
  return (
    <article className="overflow-hidden rounded-[0.55rem] bg-[#f7f5f1]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-[1.45rem] leading-[1.35] text-stone-950">{item.question}</span>
        <ChevronIcon open={open} />
      </button>

      <div
        className={`grid transition-all duration-300 ${
          open ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 text-[1rem] leading-8 text-stone-600">{item.answer}</p>
        </div>
      </div>
    </article>
  );
}

function Field({ children }) {
  return (
    <div className="rounded-[0.35rem] border border-[#ece4d8] bg-white px-4 shadow-sm shadow-[#f4ede4]">
      {children}
    </div>
  );
}

export default function ServiceDetailsContentSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState(1);

  return (
    <section className="bg-white pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.62fr)] lg:gap-8">
          <div className="space-y-12">
            <div className="rounded-[0.7rem] border-l-[3px] border-[#bc8750] bg-[#f8f4ed] px-7 py-7 shadow-[0_16px_36px_rgba(15,23,42,0.05)]">
              <p className="max-w-[43rem] text-[1.6rem] italic leading-[1.55] text-stone-950 sm:text-[2rem]">
                Our team of UI/UX experts conducts a thorough evaluation of the submitted
                element, analyzing its usability, functionality, and comfort across every
                guest touchpoint.
              </p>
            </div>

            <section>
              <h2 className="text-[2.3rem] leading-[1.1] tracking-[-0.03em] text-stone-950 sm:text-[2.85rem]">
                Package Inclusions:
              </h2>
              <div className="mt-7">
                <DetailList items={packageInclusions} />
              </div>
            </section>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-[0.45rem]">
                <img
                  src="https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=1200&q=80"
                  alt="Family relaxing together on a luxury hotel bed"
                  className="h-[16rem] w-full object-cover sm:h-[18rem]"
                />
              </div>

              <div className="overflow-hidden rounded-[0.45rem]">
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
                  alt="Family enjoying a calm and refined suite lounge"
                  className="h-[16rem] w-full object-cover sm:h-[18rem]"
                />
              </div>
            </div>

            <section>
              <h2 className="text-[2.3rem] leading-[1.1] tracking-[-0.03em] text-stone-950 sm:text-[2.85rem]">
                Booking Info:
              </h2>
              <div className="mt-7">
                <DetailList items={bookingInfo} />
              </div>
            </section>

            <section>
              <h2 className="text-[2.35rem] leading-[1.1] tracking-[-0.03em] text-stone-950 sm:text-[3rem]">
                Frequently Asked Question
              </h2>

              <div className="mt-7 space-y-4">
                {faqs.map((item, index) => (
                  <FaqItem
                    key={item.question}
                    item={item}
                    open={openFaqIndex === index}
                    onToggle={() =>
                      setOpenFaqIndex((currentValue) =>
                        currentValue === index ? -1 : index
                      )
                    }
                  />
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-32">
            <SidebarPanel title="All Categories">
              <div className="space-y-4">
                {categories.map((item, index) => (
                  <CategoryItem key={item} label={item} active={index === 0} />
                ))}
              </div>
            </SidebarPanel>

            <SidebarPanel title="Hours">
              <div className="space-y-5">
                {hours.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-5 text-[1rem]"
                  >
                    <span className="text-stone-800">{item.label} -</span>
                    <span className="text-right font-medium text-[#bc8750]">{item.value}</span>
                  </div>
                ))}
              </div>
            </SidebarPanel>

            <SidebarPanel title="Hotel Booking">
              <form className="space-y-5">
                <Field>
                  <input
                    type="text"
                    placeholder="Check In"
                    className="h-14 w-full bg-transparent text-stone-700 outline-none placeholder:text-stone-400"
                  />
                </Field>

                <Field>
                  <input
                    type="text"
                    placeholder="Check Out"
                    className="h-14 w-full bg-transparent text-stone-700 outline-none placeholder:text-stone-400"
                  />
                </Field>

                <Field>
                  <select
                    defaultValue=""
                    className="h-14 w-full bg-transparent text-stone-700 outline-none"
                  >
                    <option value="" disabled>
                      Room
                    </option>
                    <option value="suite">Suite Room</option>
                    <option value="family">Family Suite</option>
                    <option value="deluxe">Deluxe King</option>
                  </select>
                </Field>

                <Field>
                  <select
                    defaultValue=""
                    className="h-14 w-full bg-transparent text-stone-700 outline-none"
                  >
                    <option value="" disabled>
                      Guest
                    </option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </Field>

                <button
                  type="button"
                  className="inline-flex min-h-[3.45rem] w-full items-center justify-center rounded-[0.25rem] bg-[#bc8750] px-6 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-[#a97542]"
                >
                  Check Availability
                </button>
              </form>
            </SidebarPanel>

            <article className="relative overflow-hidden rounded-[1rem]">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
                alt="Luxury lounge prepared for hotel reservations"
                className="h-full min-h-[16rem] w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(34,24,14,0.82),rgba(188,135,80,0.78))]" />

              <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-10 text-center text-white">
                <h3 className="max-w-[15rem] text-[2rem] leading-[1.22] text-white">
                  Please Contact Us By Phone Or Email To Make A Reservation.
                </h3>

                <span className="mt-8 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#bc8750] shadow-[0_16px_28px_rgba(15,23,42,0.18)]">
                  <PhoneIcon />
                </span>

                <p className="mt-6 text-[1rem] leading-7 text-white/85">
                  Need Reservation? Call us, it&apos;s toll-free.
                </p>
                <a
                  href="tel:+0094382229540"
                  className="mt-2 text-[2rem] leading-none text-white hover:text-[#fff1de]"
                >
                  +009 (438) 222 9540
                </a>
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}
