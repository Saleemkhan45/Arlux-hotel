import { useState } from 'react';
import { Link } from 'react-router-dom';

import { siteContact } from '../../siteContact.js';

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

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4H16V5.5c-.5-.1-1.3-.2-2.4-.2-2.3 0-3.8 1.4-3.8 4v1.9H7.5V14h2.3v7h3.7Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M21.1 8.2a2.9 2.9 0 0 0-2-2C17.35 5.7 12 5.7 12 5.7s-5.35 0-7.1.5a2.9 2.9 0 0 0-2 2A30.1 30.1 0 0 0 2.4 12a30.1 30.1 0 0 0 .5 3.8 2.9 2.9 0 0 0 2 2c1.75.5 7.1.5 7.1.5s5.35 0 7.1-.5a2.9 2.9 0 0 0 2-2 30.1 30.1 0 0 0 .5-3.8 30.1 30.1 0 0 0-.5-3.8ZM10.2 15.1V8.9l5.1 3.1-5.1 3.1Z" />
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

function CloseIcon() {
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
      <path d="m7 7 10 10" />
      <path d="M17 7 7 17" />
    </svg>
  );
}

function ClockIcon() {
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
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.8v4.7l3.2 1.9" />
    </svg>
  );
}

function MobileToggleButton({ isOpen, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={label}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
        isOpen ? 'bg-[#f5ede3] text-[#c28c57]' : 'text-[#1f1f1d] hover:bg-[#f8f2eb] hover:text-[#c28c57]'
      }`}
    >
      <span className={`relative block h-4 w-4 transition duration-300 ${isOpen ? 'rotate-45' : ''}`}>
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
      </span>
    </button>
  );
}

function MobileDrawerLink({ to, label, onClick, depth = 0 }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`block text-[#191714] transition duration-300 hover:text-[#b8844e] ${
        depth === 0
          ? 'font-display text-[1.1rem] uppercase leading-none'
          : 'font-display text-[1rem] uppercase leading-none'
      }`}
    >
      {label}
    </Link>
  );
}

function MobileDrawerItem({ item, onNavigate, depth = 0 }) {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const [isOpen, setIsOpen] = useState(false);
  const insetClassName = depth === 0 ? '' : depth === 1 ? 'pl-7' : 'pl-11';
  const rowPaddingClassName = depth === 0 ? 'py-4' : 'py-3';

  return (
    <div className={`border-b border-[#ede4d6] ${insetClassName}`}>
      <div className={`flex items-center justify-between gap-3 ${rowPaddingClassName}`}>
        {item.to ? (
          <MobileDrawerLink
            to={item.to}
            label={item.label}
            depth={depth}
            onClick={onNavigate}
          />
        ) : (
          <span
            className={`text-[#191714] ${
              depth === 0
                ? 'font-display text-[1.1rem] uppercase leading-none'
                : 'font-display text-[1rem] uppercase leading-none'
            }`}
          >
            {item.label}
          </span>
        )}

        {hasChildren ? (
          <MobileToggleButton
            isOpen={isOpen}
            onClick={() => setIsOpen((currentValue) => !currentValue)}
            label={`${isOpen ? 'Collapse' : 'Expand'} ${item.label} submenu`}
          />
        ) : null}
      </div>

      {hasChildren ? (
        <div
          className={`grid transition-all duration-300 ${
            isOpen ? 'grid-rows-[1fr] opacity-100 pb-1' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className={`${depth === 0 ? 'mr-1' : 'mr-0'} border-t border-[#f1e8db]`}>
              {item.children.map((child) => (
                <MobileDrawerItem
                  key={`${item.label}-${child.label}`}
                  item={child}
                  depth={depth + 1}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MobileContactRow({ icon, href, children }) {
  const content = (
    <>
      <span className="mt-0.5 text-[#c28c57]">{icon}</span>
      <span className="text-[1.22rem] leading-[1.85rem] text-[#2d2924]">{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="flex items-start gap-4 transition duration-300 hover:text-[#b8844e]">
        {content}
      </a>
    );
  }

  return <div className="flex items-start gap-4">{content}</div>;
}

function DrawerSocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-[0.35rem] bg-[#f6f2eb] text-[#1f1f1d] transition duration-300 hover:bg-[#b8844e] hover:text-white"
    >
      {children}
    </a>
  );
}

export default function LuxuryNavbarMobileDrawer({
  bookNowHref,
  closeMobileMenu,
  isMobileMenuOpen,
  logo,
  mobileMenuItems,
  primaryWorkingHours,
}) {
  return (
    <div
      className={`fixed inset-0 z-[80] transition duration-300 lg:hidden ${
        isMobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isMobileMenuOpen}
    >
      <button
        type="button"
        onClick={closeMobileMenu}
        aria-label="Close navigation drawer"
        className="absolute inset-0 bg-black/20"
      />

      <div
        className={`absolute bottom-1 right-1 top-1 flex w-[min(19.5rem,calc(100vw-2rem))] flex-col overflow-hidden border-l border-[#b8844e]/85 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.24)] transition duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#ebdfcf] px-5 pb-4 pt-5">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="inline-flex items-center gap-3 text-[#1f1f1d]"
          >
            <span className="text-[#b8844e] [&_svg]:h-10 [&_svg]:w-10">
              <CrownLogoIcon />
            </span>
            <span className="font-display text-[2.3rem] leading-none tracking-[0.04em]">
              {logo}
            </span>
          </Link>

          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close navigation menu"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#b8844e] text-white transition duration-300 hover:bg-[#c79358]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-5 pt-2">
          <nav className="border-t border-[#efe5d8]">
            {mobileMenuItems.map((item) => (
              <MobileDrawerItem key={item.label} item={item} onNavigate={closeMobileMenu} />
            ))}
          </nav>

          <div className="mt-7 border-t border-[#efe5d8] pt-6">
            <h3 className="font-display text-[1.85rem] leading-none text-[#1f1f1d]">
              Contact Info
            </h3>

            <div className="mt-5 space-y-5">
              <MobileContactRow icon={<MapPinIcon />}>
                <span className="block">{siteContact.addressLines[0]},</span>
                <span className="block">{siteContact.addressLines[1]}</span>
              </MobileContactRow>

              <MobileContactRow icon={<MailIcon />} href={siteContact.emailHref}>
                {siteContact.email}
              </MobileContactRow>

              <MobileContactRow icon={<ClockIcon />}>
                {primaryWorkingHours.label}, {primaryWorkingHours.value}
              </MobileContactRow>

              <MobileContactRow icon={<PhoneIcon />} href={siteContact.phoneHref}>
                {siteContact.phoneDisplay}
              </MobileContactRow>
            </div>

            <Link
              to={bookNowHref}
              onClick={closeMobileMenu}
              className="mt-7 inline-flex min-w-[11.2rem] items-center justify-center rounded-[0.3rem] bg-[#b8844e] px-7 py-4 text-sm font-semibold uppercase tracking-[0.04em] text-white transition duration-300 hover:bg-[#c79358]"
            >
              Book Now
            </Link>

            <div className="mt-6 flex items-center gap-3">
              <DrawerSocialLink href="#facebook" label="Facebook">
                <FacebookIcon />
              </DrawerSocialLink>
              <DrawerSocialLink href="#twitter" label="X">
                <TwitterIcon />
              </DrawerSocialLink>
              <DrawerSocialLink href="#youtube" label="YouTube">
                <YoutubeIcon />
              </DrawerSocialLink>
              <DrawerSocialLink href="#linkedin" label="LinkedIn">
                <LinkedinIcon />
              </DrawerSocialLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
