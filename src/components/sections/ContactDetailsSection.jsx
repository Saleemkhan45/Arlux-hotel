import { useState } from 'react';

import { footerContactInfo, siteContact, siteWorkingHours } from '../../siteContact.js';

const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#b8844e]">
      <span className="h-px w-12 bg-[#c7a073]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b18d] text-[0.5rem] leading-none">
        o
      </span>
      <span className="text-[0.95rem] font-medium uppercase tracking-[0.18em]">{children}</span>
    </div>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2.75A6.75 6.75 0 0 0 5.25 9.5c0 5.17 6.02 11.13 6.28 11.38a.67.67 0 0 0 .94 0c.26-.25 6.28-6.2 6.28-11.38A6.75 6.75 0 0 0 12 2.75Zm0 9.25a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M4 5h16a1 1 0 0 1 1 1v.38l-9 6.3-9-6.3V6a1 1 0 0 1 1-1Zm17 3.32v9.18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.32l8.43 5.9a1 1 0 0 0 1.14 0L21 8.32Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.54 3.56.54a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.18 2.46.54 3.56a1 1 0 0 1-.24 1l-2.2 2.24Z" />
    </svg>
  );
}

function ClockIcon() {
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
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.5v5l3.5 2" />
    </svg>
  );
}

function ContactIcon({ type }) {
  const iconMap = {
    location: <MapPinIcon />,
    mail: <MailIcon />,
    phone: <PhoneIcon />,
  };

  return (
    <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-[0.45rem] bg-[#b8844e] text-white shadow-[0_14px_30px_rgba(184,132,78,0.28)]">
      {iconMap[type]}
    </span>
  );
}

function ContactCard({ item }) {
  const Wrapper = item.href ? 'a' : 'div';

  return (
    <li>
      <Wrapper
        {...(item.href ? { href: item.href } : {})}
        className="flex gap-4 rounded-[0.55rem] border border-[#eadfce] bg-white px-5 py-5 shadow-[0_18px_35px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#d9c4aa]"
      >
        <ContactIcon type={item.icon} />

        <div className="min-w-0 pt-1">
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[#a66f3a]">
            {item.label}
          </p>

          <div className="mt-2 space-y-1">
            {item.value.map((line) => (
              <p key={line} className="text-[1rem] leading-7 text-stone-700">
                {line}
              </p>
            ))}
          </div>
        </div>
      </Wrapper>
    </li>
  );
}

function FormInput({ as = 'input', className = '', ...props }) {
  const sharedClassName =
    'w-full rounded-[0.45rem] border border-[#e5d8c9] bg-white px-4 py-3.5 text-[0.96rem] text-stone-800 outline-none transition duration-300 placeholder:text-stone-400 focus:border-[#c79761] focus:ring-2 focus:ring-[#c79761]/15';

  if (as === 'textarea') {
    return (
      <textarea
        className={`${sharedClassName} min-h-[11rem] resize-y py-4 ${className}`}
        {...props}
      />
    );
  }

  return <input className={`${sharedClassName} ${className}`} {...props} />;
}

export default function ContactDetailsSection() {
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormState((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitMessage('Thanks, your message has been captured for this demo contact page.');
    setFormState(INITIAL_FORM_STATE);
  };

  return (
    <section className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute left-[-8rem] top-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(184,132,78,0.14),rgba(184,132,78,0))]" />
      <div className="pointer-events-none absolute right-[-6rem] top-36 hidden h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(184,132,78,0.12),rgba(184,132,78,0))] lg:block" />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:gap-12">
          <div className="lg:pr-8">
            <SectionEyebrow>Contact Us</SectionEyebrow>

            <h2 className="mt-5 text-[2.75rem] leading-[1.05] tracking-[-0.04em] text-stone-950 sm:text-[3.15rem]">
              Ready To Contact Us
            </h2>

            <p className="mt-5 max-w-[30rem] text-[1rem] leading-8 text-stone-600">
              Reach our reservations team for tailored stays, group bookings, and concierge
              support. We will help you shape a smooth arrival from the very first message.
            </p>

            <ul className="mt-8 space-y-4">
              {footerContactInfo.map((item) => (
                <ContactCard key={item.label} item={item} />
              ))}
            </ul>

            <div className="mt-6 rounded-[0.55rem] border border-[#eadfce] bg-[#f6efe7] px-5 py-5 shadow-[0_18px_35px_rgba(15,23,42,0.04)]">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-[0.45rem] border border-[#d7bc9c] bg-white text-[#b8844e]">
                  <ClockIcon />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[#a66f3a]">
                    Working Hours
                  </p>

                  <div className="mt-3 space-y-2.5">
                    {siteWorkingHours.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 text-[0.95rem] text-stone-700"
                      >
                        <span>{item.label}</span>
                        <span className={item.value === 'Closed' ? 'text-stone-400' : 'text-stone-600'}>
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[0.75rem] border border-[#ece1d4] bg-[#f6f2ec] p-6 shadow-[0_24px_48px_rgba(15,23,42,0.06)] sm:p-8 lg:p-10">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-[#a66f3a]">
              Send Us Message
            </p>

            <h3 className="mt-3 text-[2rem] leading-[1.08] text-stone-950 sm:text-[2.35rem]">
              Let&apos;s plan your next stay.
            </h3>

            <p className="mt-3 max-w-[36rem] text-[0.97rem] leading-7 text-stone-600">
              This form is ready for front-end review and currently keeps submissions in the page
              for demo purposes.
            </p>

            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
                <FormInput
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formState.phone}
                  onChange={handleChange}
                />
                <FormInput
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formState.subject}
                  onChange={handleChange}
                />
              </div>

              <FormInput
                as="textarea"
                name="message"
                placeholder="Your Message"
                value={formState.message}
                onChange={handleChange}
                required
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex w-fit items-center justify-center rounded-[0.3rem] bg-[#b8844e] px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition duration-300 hover:bg-[#9f6e3d]"
                >
                  Send Message
                </button>

                {submitMessage ? (
                  <p className="text-[0.84rem] text-[#8b633a]">{submitMessage}</p>
                ) : null}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-[0.8rem] border border-[#eadfce] bg-white shadow-[0_28px_60px_rgba(15,23,42,0.08)]">
          <div className="relative">
            <iframe
              src={siteContact.mapEmbedUrl}
              title="Map showing Arlux Hotel in London"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[23rem] w-full border-0 sm:h-[27rem] lg:h-[31rem]"
            />

            <div className="absolute left-4 top-4 max-w-[15rem] rounded-[0.55rem] border border-white/70 bg-white/92 px-4 py-4 shadow-[0_18px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:left-6 sm:top-6 sm:max-w-[18rem] sm:px-5">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#a66f3a]">
                Visit Arlux
              </p>
              <h3 className="mt-2 text-[1.2rem] leading-6 text-stone-950">
                Meet us in the heart of London.
              </h3>
              <p className="mt-2 text-[0.9rem] leading-6 text-stone-600">
                {siteContact.addressLines.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
