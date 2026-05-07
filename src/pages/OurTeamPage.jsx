import PageHeroSection from '../components/sections/PageHeroSection.jsx';

const teamMembers = [
  {
    name: 'Sophia Bennett',
    role: 'General Manager',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
    description:
      'Leads the guest experience with a calm, detail-driven approach to luxury hospitality.',
  },
  {
    name: 'Daniel Carter',
    role: 'Executive Chef',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
    description:
      'Curates modern menus inspired by seasonal ingredients and beautifully balanced flavor.',
  },
  {
    name: 'Amelia Reed',
    role: 'Guest Relations Director',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80',
    description:
      'Designs thoughtful stay moments that feel personal, seamless, and memorable.',
  },
  {
    name: 'Ethan Brooks',
    role: 'Wellness Experience Lead',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
    description:
      'Shapes our spa, retreat, and wellbeing journeys around rest, renewal, and calm.',
  },
];

const TEAM_SOCIALS = [
  { label: 'Instagram', href: '#instagram', icon: InstagramIcon },
  { label: 'Facebook', href: '#facebook', icon: FacebookIcon },
  { label: 'Twitter', href: '#twitter', icon: TwitterIcon },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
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
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4H16V5.5c-.5-.1-1.3-.2-2.4-.2-2.3 0-3.8 1.4-3.8 4v1.9H7.5V14h2.3v7h3.7Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M18.9 4H21l-4.59 5.25L21.8 20h-4.22l-3.3-4.32L10.5 20H8.4l4.9-5.6L2.8 4H7.1l2.98 3.92L13.52 4h5.38Zm-1.47 14h1.17L6.47 5.9H5.21L17.43 18Z" />
    </svg>
  );
}

function TeamSocialPanel({ socials = TEAM_SOCIALS }) {
  return (
    <div className="pointer-events-none absolute inset-y-6 right-3 flex translate-x-3 items-center opacity-0 transition duration-300 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100">
      <div className="flex h-full rounded-[0.75rem] bg-[#bf8953] shadow-[0_18px_28px_rgba(191,137,83,0.24)]">
        <div className="flex flex-col items-center justify-center gap-3 px-2.5 py-4">
          {socials.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1f1f1d] text-white transition duration-300 hover:scale-105 hover:bg-white hover:text-[#1f1f1d]"
              >
                <Icon />
              </a>
            );
          })}
        </div>

        <div className="flex items-center justify-center pr-1.5">
          <span className="font-display text-[0.92rem] tracking-[0.03em] text-white [writing-mode:vertical-rl]">
            Follow On:
          </span>
        </div>
      </div>
    </div>
  );
}

function TeamCard({ name, role, image, description }) {
  return (
    <article className="group overflow-hidden rounded-[1rem] border border-[#eadfce] bg-white shadow-[0_20px_42px_rgba(15,23,42,0.05)]">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-[21rem] w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.03),rgba(0,0,0,0.16)_55%,rgba(0,0,0,0.08))] opacity-0 transition duration-300 group-hover:opacity-100" />
        <TeamSocialPanel />
      </div>
      <div className="px-6 py-7">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#b8844e]">{role}</p>
        <h2 className="mt-3 text-[2rem] leading-none text-stone-950">{name}</h2>
        <p className="mt-4 text-[1rem] leading-8 text-stone-600">{description}</p>
      </div>
    </article>
  );
}

export default function OurTeamPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Our Team"
        title="Meet The People Behind The Arlux Experience"
        description="From welcome to farewell, our team is devoted to creating a stay that feels polished, warm, and deeply personal for every guest."
        image="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Arlux hospitality team"
      />

      <section className="bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
