import { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { siteContact, siteWorkingHours } from '../../siteContact.js';

const SCROLL_ENTER_THRESHOLD = 120;
const SCROLL_EXIT_THRESHOLD = 32;

const TEAM_MENU_ITEMS = [
  { label: 'Our Team', to: '/our-team' },
  { label: 'Team Details', to: '/team-details' },
];

const PAGE_MENU_ITEMS = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Our Team', children: TEAM_MENU_ITEMS },
  { label: 'Restaurant', to: '/restaurant' },
  { label: 'Our Testimonial', to: '/our-testimonial' },
];

const SERVICE_MENU_ITEMS = [
  { label: 'Service Page', to: '/service-page' },
  { label: 'Service Details', to: '/service-details' },
];

const ROOM_MENU_ITEMS = [
  { label: 'Room 01', to: '/room-01' },
  { label: 'Room 02', to: '/room-02' },
  { label: 'Room 03', to: '/room-03' },
];

const HOME_MENU_ITEMS = [
  { label: 'Luxury Hotel', to: '/#home' },
  { label: 'Beach Hotel', to: '/#rooms' },
  { label: 'City Hotel', to: '/#offers' },
];

const BLOG_MENU_ITEMS = [
  { label: 'Blog Grid', to: '/blog-grid' },
  { label: 'Blog Standard', to: '/blog-standard' },
  { label: 'Blog Details', to: '/blog-details' },
];

const DEFAULT_MENU_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Pages', children: PAGE_MENU_ITEMS },
  { label: 'Services', children: SERVICE_MENU_ITEMS },
  { label: 'Room', children: ROOM_MENU_ITEMS },
  { label: 'Blog', children: BLOG_MENU_ITEMS },
  { label: 'Contact Us', to: '/contact-us' },
];

const loadLuxuryNavbarMobileDrawer = () => import('./LuxuryNavbarMobileDrawer.jsx');
const LuxuryNavbarMobileDrawer = lazy(loadLuxuryNavbarMobileDrawer);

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

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2.75A6.75 6.75 0 0 0 5.25 9.5c0 5.17 6.02 11.13 6.28 11.38a.67.67 0 0 0 .94 0c.26-.25 6.28-6.2 6.28-11.38A6.75 6.75 0 0 0 12 2.75Zm0 9.25a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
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
      <path d="M18.9 4H21l-4.59 5.25L21.8 20h-4.22l-3.3-4.32L10.5 20H8.4l4.9-5.6L2.8 4H7.1l2.98 3.92L13.52 4h5.38Zm-1.47 14h1.17L6.47 5.9H5.21L17.43 18Z" />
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
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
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

function ChevronDownIcon() {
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function TopInfoItem({ icon, children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[0.98rem] text-white/95">
      <span className="text-white">{icon}</span>
      <span>{children}</span>
    </div>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center text-white transition duration-300 hover:text-[#f4d3ad]"
    >
      {children}
    </a>
  );
}

function DesktopNavLink({ to, label }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex items-center py-4 text-sm font-semibold transition duration-300"
    >
      <span className="text-current transition duration-300 group-hover:text-[#c79358]">{label}</span>
      <span className="absolute bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-[#c79358] transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}

function DesktopDropdown({ label, items, scrolled }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLockedClosed, setIsLockedClosed] = useState(false);

  const handleMouseEnter = () => {
    if (!isLockedClosed) {
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
    setIsLockedClosed(false);
  };

  const handleSelect = () => {
    setIsOpen(false);
    setIsLockedClosed(true);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative py-4 text-sm font-semibold transition duration-300 ${
        scrolled ? 'text-[#26231f]' : 'text-white'
      }`}
    >
      <button
        type="button"
        onFocus={() => setIsOpen(true)}
        className="inline-flex items-center"
      >
        <span className={`transition duration-300 ${isOpen ? 'text-[#c79358]' : 'group-hover:text-[#c79358]'}`}>
          {label}
        </span>
      </button>

      <span
        className={`absolute bottom-2 left-0 h-px w-full origin-left bg-[#c79358] transition-transform duration-300 ${
          isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />

      <div
        className={`absolute left-0 top-full z-40 pt-4 transition duration-300 ${
          isOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="min-w-[13.6rem] border-t-[3px] border-[#c79358] bg-white py-4 shadow-[0_22px_42px_rgba(15,23,42,0.16)]">
          {items.map((item) => (
            <DesktopDropdownItem key={item.label} item={item} onSelect={handleSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DesktopDropdownItem({ item, nested = false, onSelect }) {
  if (!item.children) {
    return (
      <Link
        to={item.to}
        onClick={onSelect}
        className={`flex items-center justify-between px-7 text-[1.02rem] font-semibold text-stone-800 transition duration-300 hover:text-[#c79358] ${
          nested ? 'py-2.5' : 'py-3'
        }`}
      >
        <span>{item.label}</span>
      </Link>
    );
  }

  return (
    <div className="group/submenu relative">
      <span
        className={`flex cursor-default items-center justify-between px-7 text-[1.02rem] font-semibold text-stone-800 transition duration-300 group-hover/submenu:text-[#c79358] ${
          nested ? 'py-2.5' : 'py-3'
        }`}
      >
        <span>{item.label}</span>
        <span className="text-[#c79358]">
          <ChevronRightIcon />
        </span>
      </span>

      <div className="pointer-events-none absolute left-full top-[-0.9rem] z-30 pl-4 opacity-0 transition duration-200 group-hover/submenu:pointer-events-auto group-hover/submenu:opacity-100">
        <div className="min-w-[13.6rem] border-t-[3px] border-[#c79358] bg-white py-4 shadow-[0_22px_42px_rgba(15,23,42,0.16)]">
          {item.children.map((child) => (
            <DesktopDropdownItem key={child.label} item={child} nested onSelect={onSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMenuButton({ isOpen, onClick, onPrepare, scrolled }) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      onClick={onClick}
      onFocus={onPrepare}
      onMouseEnter={onPrepare}
      onTouchStart={onPrepare}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-md transition lg:hidden ${
        scrolled
          ? 'bg-transparent text-[#1f1f1d] hover:text-[#b8844e]'
          : 'bg-transparent text-white hover:text-[#f2c894]'
      }`}
    >
      <span className="relative flex h-[1.05rem] w-[1.7rem] flex-col items-stretch justify-between">
        <span className="block h-px w-full bg-current" />
        <span className="block h-px w-full bg-current" />
        <span className="block h-px w-full bg-current" />
      </span>
    </button>
  );
}

function getIsDesktopViewport() {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.matchMedia('(min-width: 1024px)').matches;
}

export default function LuxuryNavbar({
  logo = 'Arlux',
  menuItems = DEFAULT_MENU_ITEMS,
  bookNowHref = '/#booking',
  topBar = {
    phone: siteContact.phoneDisplay,
    email: siteContact.email,
    location: siteContact.topBarLocation,
  },
}) {
  const location = useLocation();
  const usesLightRouteChrome = location.pathname === '/about-us';
  const [isDesktopViewport, setIsDesktopViewport] = useState(getIsDesktopViewport);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileMenuItems = !isDesktopViewport
    ? menuItems.map((item) =>
        item.label === 'Home' && !item.children ? { ...item, children: HOME_MENU_ITEMS } : item
      )
    : [];
  const primaryWorkingHours = siteWorkingHours[0];

  useEffect(() => {
    let animationFrameId = 0;

    const handleScroll = () => {
      if (animationFrameId) {
        return;
      }

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = 0;
        const currentScrollY = window.scrollY;

        setIsScrolled((previousValue) => {
          if (!previousValue && currentScrollY > SCROLL_ENTER_THRESHOLD) {
            return true;
          }

          if (previousValue && currentScrollY < SCROLL_EXIT_THRESHOLD) {
            return false;
          }

          return previousValue;
        });
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }

      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const syncViewport = () => setIsDesktopViewport(mediaQuery.matches);

    syncViewport();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncViewport);
      return () => mediaQuery.removeEventListener('change', syncViewport);
    }

    mediaQuery.addListener(syncViewport);
    return () => mediaQuery.removeListener(syncViewport);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [isDesktopViewport, location.pathname, location.hash]);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;

    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const useScrolledAppearance = usesLightRouteChrome || isScrolled;
  const mobileUsesScrolledAppearance = usesLightRouteChrome;
  const activeNavbarAppearance = isDesktopViewport
    ? useScrolledAppearance
    : mobileUsesScrolledAppearance;

  return (
    <header className="sticky top-0 z-50 translate-z-0">
      <div
        className={`transition-[background-color,box-shadow] duration-300 ${
          activeNavbarAppearance
            ? 'bg-white shadow-[0_14px_34px_rgba(15,23,42,0.12)]'
            : 'bg-[#1d1c1a] shadow-none'
        }`}
      >
        {isDesktopViewport ? (
          <div
            className={`overflow-hidden bg-[#b8844e] transition-[max-height,opacity] duration-300 ${
              useScrolledAppearance ? 'pointer-events-none max-h-0 opacity-0' : 'max-h-20 opacity-100'
            }`}
          >
            <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-9">
              <div className="flex flex-wrap items-center gap-6">
                <TopInfoItem icon={<PhoneIcon />}>{topBar.phone}</TopInfoItem>
                <TopInfoItem icon={<MailIcon />}>{topBar.email}</TopInfoItem>
                <TopInfoItem icon={<MapPinIcon />}>{topBar.location}</TopInfoItem>
              </div>

              <div className="ml-auto flex items-center gap-1">
                <SocialLink href="#linkedin" label="LinkedIn">
                  <LinkedinIcon />
                </SocialLink>
                <SocialLink href="#twitter" label="X">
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
          </div>
        ) : null}

        <div
          className={`border-b transition-colors duration-300 ${
            activeNavbarAppearance ? 'border-[#ece3d8]' : 'border-white/10'
          }`}
        >
          <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-9">
            {isDesktopViewport ? (
              <div className="min-h-[86px] items-center lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                <nav className="flex items-center gap-8 xl:gap-11 justify-self-start">
                  {menuItems.map((item) =>
                    item.children ? (
                      <DesktopDropdown
                        key={item.label}
                        label={item.label}
                        items={item.children}
                        scrolled={activeNavbarAppearance}
                      />
                    ) : (
                      <div
                        key={item.label}
                        className={`transition duration-300 ${
                          activeNavbarAppearance ? 'text-[#26231f]' : 'text-white'
                        }`}
                      >
                        <DesktopNavLink to={item.to} label={item.label} />
                      </div>
                    )
                  )}
                </nav>

                <Link
                  to="/"
                  className={`inline-flex items-center gap-3 justify-self-center transition duration-300 ${
                    activeNavbarAppearance
                      ? 'text-[#1f1f1d] hover:text-[#b8844e]'
                      : 'text-white hover:text-[#f1d3b0]'
                  }`}
                >
                  <span className="text-[#b8844e] [&_svg]:h-9 [&_svg]:w-9">
                    <CrownLogoIcon />
                  </span>
                  <span className="font-display text-[2.55rem] leading-none tracking-[0.04em] xl:text-[2.8rem]">
                    {logo}
                  </span>
                </Link>

                <div className="justify-self-end">
                  <Link
                    to={bookNowHref}
                    className="inline-flex min-w-[9.4rem] items-center justify-center rounded-[0.28rem] bg-[#b8844e] px-8 py-[1.18rem] text-[1.02rem] font-semibold uppercase tracking-[0.04em] text-white transition duration-300 hover:bg-[#c28e57]"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[72px] items-center justify-between gap-4">
                <Link
                  to="/"
                  className={`inline-flex items-center gap-3 transition duration-300 ${
                    activeNavbarAppearance ? 'text-[#1f1f1d]' : 'text-white'
                  }`}
                >
                  <span className="text-[#b8844e] [&_svg]:h-10 [&_svg]:w-10">
                    <CrownLogoIcon />
                  </span>
                  <span className="font-display text-[2.55rem] leading-none tracking-[0.05em]">
                    {logo}
                  </span>
                </Link>

                <MobileMenuButton
                  isOpen={isMobileMenuOpen}
                  onPrepare={loadLuxuryNavbarMobileDrawer}
                  scrolled={activeNavbarAppearance}
                  onClick={() => setIsMobileMenuOpen((currentValue) => !currentValue)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {!isDesktopViewport && isMobileMenuOpen ? (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-[80] lg:hidden" aria-hidden="true">
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-1 right-1 top-1 w-[min(19.5rem,calc(100vw-2rem))] overflow-hidden border-l border-[#b8844e]/85 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
                <div className="h-full animate-pulse bg-[linear-gradient(180deg,rgba(248,244,237,0.95),rgba(255,255,255,0.98))]" />
              </div>
            </div>
          }
        >
          <LuxuryNavbarMobileDrawer
            bookNowHref={bookNowHref}
            closeMobileMenu={closeMobileMenu}
            isMobileMenuOpen={isMobileMenuOpen}
            logo={logo}
            mobileMenuItems={mobileMenuItems}
            primaryWorkingHours={primaryWorkingHours}
          />
        </Suspense>
      ) : null}
    </header>
  );
}
