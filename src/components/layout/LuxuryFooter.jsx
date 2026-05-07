import { Link } from 'react-router-dom';

import { footerContactInfo, siteWorkingHours } from '../../siteContact.js';

const usefulLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us' },
  { label: 'Rooms', href: '/#rooms' },
  { label: 'Blog', href: '/#blog' },
];

const policyLinks = [
  { label: 'Terms & Conditions', href: '#terms' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Contact Us', href: '/contact-us' },
];

function CrownLogoIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-11 w-11"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" />
      <path d="M15 42h34" />
      <path d="m18 42 3-18 11 9 11-9 3 18" />
      <path d="M23 42V27" />
      <path d="M32 42V30" />
      <path d="M41 42V27" />
      <path d="M21 20h0" />
      <path d="M32 15h0" />
      <path d="M43 20h0" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M5.5 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM4 10h3v10H4V10Zm5 0h2.88v1.42h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V20h-3v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V20H9V10Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M19.46 7.2c.01.18.01.36.01.54 0 5.53-4.2 11.9-11.9 11.9-2.37 0-4.58-.7-6.43-1.9.33.04.66.05 1 .05 1.96 0 3.77-.67 5.2-1.8a4.2 4.2 0 0 1-3.92-2.91c.26.04.52.07.8.07.38 0 .76-.05 1.11-.15a4.2 4.2 0 0 1-3.37-4.12v-.05c.56.31 1.2.5 1.88.52a4.2 4.2 0 0 1-1.86-3.49c0-.77.21-1.48.57-2.1a11.9 11.9 0 0 0 8.64 4.38 4.73 4.73 0 0 1-.1-.96 4.2 4.2 0 0 1 7.26-2.87 8.4 8.4 0 0 0 2.66-1.02 4.2 4.2 0 0 1-1.84 2.32 8.39 8.39 0 0 0 2.42-.67 9.03 9.03 0 0 1-2.1 2.18Z" />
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
      className="h-5 w-5"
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
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4H16V5.5c-.5-.1-1.3-.2-2.4-.2-2.3 0-3.8 1.4-3.8 4v1.9H7.5V14h2.3v7h3.7Z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden="true">
      <path d="M12 2.75A6.75 6.75 0 0 0 5.25 9.5c0 5.17 6.02 11.13 6.28 11.38a.67.67 0 0 0 .94 0c.26-.25 6.28-6.2 6.28-11.38A6.75 6.75 0 0 0 12 2.75Zm0 9.25a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden="true">
      <path d="M4 5h16a1 1 0 0 1 1 1v.38l-9 6.3-9-6.3V6a1 1 0 0 1 1-1Zm17 3.32v9.18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.32l8.43 5.9a1 1 0 0 0 1.14 0L21 8.32Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden="true">
      <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.54 3.56.54a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.18 2.46.54 3.56a1 1 0 0 1-.24 1l-2.2 2.24Z" />
    </svg>
  );
}

function FooterTitle({ children }) {
  return <h3 className="text-[2.25rem] leading-none text-white">{children}</h3>;
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center text-stone-300 transition duration-300 hover:-translate-y-0.5 hover:text-[#c79358]"
    >
      {children}
    </a>
  );
}

function FooterLink({ href, className, children }) {
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function ContactIcon({ type }) {
  const iconMap = {
    location: <MapPinIcon />,
    mail: <MailIcon />,
    phone: <PhoneIcon />,
  };

  return (
    <span className="mt-1 inline-flex h-8 w-8 flex-none items-center justify-center text-[#c79358]">
      {iconMap[type]}
    </span>
  );
}

function ChevronUpIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

export default function LuxuryFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#1f1f1d] text-white">
      <div className="relative">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 py-16 sm:py-18 lg:grid-cols-[1.28fr_0.62fr_0.9fr_1.04fr] lg:gap-14 xl:gap-20">
            <div className="max-w-[24rem]">
              <Link
                to="/"
                className="inline-flex items-center gap-4 text-white transition duration-300 hover:text-[#e7c297]"
              >
                <span className="text-[#c79358]">
                  <CrownLogoIcon />
                </span>
                <span className="font-display text-[3.05rem] leading-none tracking-[0.04em]">
                  Arlux
                </span>
              </Link>

              <p className="mt-8 text-[1.08rem] leading-9 text-stone-300">
                At Arlux, we believe luxury is not just a destination, it is a
                feeling, an experience, and a way of life.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-2">
                <SocialLink href="#linkedin" label="LinkedIn">
                  <LinkedinIcon />
                </SocialLink>
                <SocialLink href="#twitter" label="Twitter">
                  <TwitterIcon />
                </SocialLink>
                <SocialLink href="#instagram" label="Instagram">
                  <InstagramIcon />
                </SocialLink>
                <SocialLink href="#facebook" label="Facebook">
                  <FacebookIcon />
                </SocialLink>
              </div>
            </div>

            <div>
              <FooterTitle>Useful Links</FooterTitle>
              <ul className="mt-10 space-y-5">
                {usefulLinks.map((link) => (
                  <li key={link.label}>
                    <FooterLink
                      href={link.href}
                      className="text-[1.08rem] text-stone-300 transition duration-300 hover:text-[#c79358]"
                    >
                      {link.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <FooterTitle>Working Hours</FooterTitle>
              <ul className="mt-10 space-y-6">
                {siteWorkingHours.map((item) => (
                  <li key={item.label} className="text-[1.08rem] text-stone-300">
                    <span className="text-stone-300">{item.label}</span>
                    <span className="text-stone-500"> : </span>
                    <span className={item.value === 'Closed' ? 'text-stone-400' : 'text-stone-300'}>
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <FooterTitle>Contact Us</FooterTitle>
              <ul className="mt-10 space-y-7">
                {footerContactInfo.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <ContactIcon type={item.icon} />
                    <div className="space-y-1 pt-0.5 text-[1.08rem] leading-8 text-stone-300">
                      {item.value.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8">
          <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-4 px-4 py-6 text-[1rem] text-stone-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <p>
              Copyright &copy; <span className="text-[#c79358]">ARLUXTHEME</span>
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {policyLinks.map((item) => (
                <FooterLink
                  key={item.label}
                  href={item.href}
                  className="transition duration-300 hover:text-[#d4a46d]"
                >
                  {item.label}
                </FooterLink>
              ))}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#home"
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-[0.45rem] bg-[#b8844e] text-white shadow-[0_18px_30px_rgba(0,0,0,0.22)] transition duration-300 hover:bg-[#9f6e3d]"
      >
        <ChevronUpIcon />
      </a>
    </footer>
  );
}
