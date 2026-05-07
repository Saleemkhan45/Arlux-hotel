function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.54 3.56.54a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.18 2.46.54 3.56a1 1 0 0 1-.24 1l-2.2 2.24Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M4 5h16a1 1 0 0 1 1 1v.38l-9 6.3-9-6.3V6a1 1 0 0 1 1-1Zm17 3.32v9.18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.32l8.43 5.9a1 1 0 0 0 1.14 0L21 8.32Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M18.9 4H21l-4.59 5.25L21.8 20h-4.22l-3.3-4.32L10.5 20H8.4l4.9-5.6L2.8 4H7.1l2.98 3.92L13.52 4h5.38Zm-1.47 14h1.17L6.47 5.9H5.21L17.43 18Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M21.58 7.19a2.74 2.74 0 0 0-1.93-1.93C17.94 4.8 12 4.8 12 4.8s-5.94 0-7.65.46A2.74 2.74 0 0 0 2.42 7.2 28.2 28.2 0 0 0 2 12a28.2 28.2 0 0 0 .42 4.81 2.74 2.74 0 0 0 1.93 1.93C6.06 19.2 12 19.2 12 19.2s5.94 0 7.65-.46a2.74 2.74 0 0 0 1.93-1.93A28.2 28.2 0 0 0 22 12a28.2 28.2 0 0 0-.42-4.81ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4H16V5.5c-.5-.1-1.3-.2-2.4-.2-2.3 0-3.8 1.4-3.8 4v1.9H7.5V14h2.3v7h3.7Z" />
    </svg>
  );
}

function ContactRow({ icon, children }) {
  return (
    <div className="flex items-center gap-3 text-[1rem] text-stone-900">
      <span className="text-[#1f1f1d]">{icon}</span>
      <span>{children}</span>
    </div>
  );
}

function SocialButton({ href, label, icon }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-[0.35rem] bg-[#f4f1ec] text-[#1f1f1d] transition duration-300 hover:bg-[#b8844e] hover:text-white"
    >
      {icon}
    </a>
  );
}

export default function TeamMemberProfileSection({
  member = {
    name: 'Leslie Alexander',
    role: 'Office Manager',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80',
    description:
      'At the heart of our real estate success is a team of passionate, experienced professionals dedicated to helping you find the perfect home. From property advisors to marketing experts, every member brings their own strengths to deliver a seamless experience.',
    phone: '555-234-6543',
    email: 'example@gmail.com',
  },
}) {
  return (
    <section className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute right-[9%] top-1/2 hidden h-8 w-8 -translate-y-1/2 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 xl:gap-20">
          <div className="mx-auto w-full max-w-[32rem] lg:mx-0">
            <div className="overflow-hidden rounded-[1.2rem] shadow-[0_24px_48px_rgba(15,23,42,0.08)]">
              <img
                src={member.image}
                alt={member.name}
                className="h-[28rem] w-full object-cover sm:h-[32rem] lg:h-[36rem]"
              />
            </div>
          </div>

          <div className="max-w-[33rem]">
            <h2 className="text-[3rem] leading-[1.04] tracking-[-0.04em] text-stone-950 sm:text-[3.6rem]">
              {member.name}
            </h2>

            <p className="mt-3 text-[1.25rem] text-stone-700">{member.role}</p>

            <p className="mt-8 text-[1.04rem] leading-9 text-stone-600">{member.description}</p>

            <div className="mt-9 space-y-4">
              <ContactRow icon={<PhoneIcon />}>{member.phone}</ContactRow>
              <ContactRow icon={<MailIcon />}>{member.email}</ContactRow>
            </div>

            <div className="mt-10 flex items-center gap-3">
              <SocialButton href="#twitter" label="Twitter" icon={<TwitterIcon />} />
              <SocialButton href="#youtube" label="YouTube" icon={<YouTubeIcon />} />
              <SocialButton href="#instagram" label="Instagram" icon={<InstagramIcon />} />
              <SocialButton href="#facebook" label="Facebook" icon={<FacebookIcon />} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
