import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { BookingStatusPill, PaymentStatusPill } from './StatusPill.jsx';
import { formatCurrency, formatDateLabel } from '../../utils/bookingUi.js';

function CloseIcon() {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

export default function BookingSuccessModal({
  isOpen,
  bookingSummary,
  onClose,
  onViewBooking,
  onBookAnother,
  autoRedirectDelayMs = 4000,
}) {
  const navigate = useNavigate();
  const [secondsRemaining, setSecondsRemaining] = useState(
    Math.ceil(autoRedirectDelayMs / 1000),
  );

  useEffect(() => {
    if (!isOpen || !bookingSummary) {
      return undefined;
    }

    setSecondsRemaining(Math.ceil(autoRedirectDelayMs / 1000));

    const countdownTimer = window.setInterval(() => {
      setSecondsRemaining((current) => (current > 1 ? current - 1 : 1));
    }, 1000);

    const redirectTimer = window.setTimeout(() => {
      onClose?.();
      navigate('/');
    }, autoRedirectDelayMs);

    return () => {
      window.clearInterval(countdownTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [autoRedirectDelayMs, bookingSummary, isOpen, navigate, onClose]);

  if (!isOpen || !bookingSummary) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 px-4 py-8 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Reservation confirmed"
        className="offer-card-enter relative w-full max-w-[800px] overflow-hidden rounded-[1.35rem] border border-white/12 bg-[#161513] shadow-[0_32px_80px_rgba(0,0,0,0.5)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/72 transition hover:bg-white/[0.1] hover:text-white"
          aria-label="Close success modal"
        >
          <CloseIcon />
        </button>

        <div className="bg-[radial-gradient(circle_at_top_left,rgba(201,154,101,0.28),rgba(22,21,19,0.95)_60%)] px-6 pb-8 pt-10 sm:px-8">
          <div className="mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-[#d3b07d] bg-[#b8844e]/16 text-[#e4c292] shadow-[0_16px_36px_rgba(184,132,78,0.2)]">
            <CheckIcon />
          </div>
          <p className="mt-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#d3af7d]">
            Reservation Confirmed
          </p>
          <h3 className="mt-3 text-center text-[2.4rem] leading-tight text-white sm:text-[2.9rem]">
            Your Room is Reserved
          </h3>
          <p className="mx-auto mt-4 max-w-[34rem] text-center text-sm leading-7 text-white/72">
            Demo payment completed successfully. No real card charge was made, and your premium
            stay details are ready below for presentation.
          </p>
          <p className="mx-auto mt-3 max-w-[28rem] text-center text-sm leading-7 text-[#e1be8d]">
            Returning to the home page automatically in {secondsRemaining} second
            {secondsRemaining === 1 ? '' : 's'}.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <BookingStatusPill status={bookingSummary.bookingStatus || bookingSummary.status} />
            <PaymentStatusPill status={bookingSummary.paymentStatus} />
          </div>
        </div>

        <div className="px-6 py-7 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.05] px-4 py-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Booking Reference</p>
              <p className="mt-2 text-xl font-semibold text-white">{bookingSummary.bookingReference}</p>
            </div>
            <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.05] px-4 py-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Payment Status</p>
              <p className="mt-2 text-xl font-semibold text-white">Paid</p>
            </div>
            <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.05] px-4 py-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Guest Name</p>
              <p className="mt-2 text-white">{bookingSummary.guestName}</p>
            </div>
            <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.05] px-4 py-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Room Name</p>
              <p className="mt-2 text-white">{bookingSummary.room?.name}</p>
            </div>
            <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.05] px-4 py-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Check-in / Check-out</p>
              <p className="mt-2 text-white">
                {formatDateLabel(bookingSummary.checkInDate)} to{' '}
                {formatDateLabel(bookingSummary.checkOutDate)}
              </p>
            </div>
            <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.05] px-4 py-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Stay Summary</p>
              <p className="mt-2 text-white">
                {bookingSummary.nightCount} night{bookingSummary.nightCount === 1 ? '' : 's'} |{' '}
                {bookingSummary.totalGuests} guest(s) |{' '}
                {formatCurrency(bookingSummary.totalPrice)}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onViewBooking}
              className="inline-flex h-[3.5rem] w-full items-center justify-center rounded-[0.35rem] bg-[#8d5a2b] px-5 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#a06a34]"
            >
              View Booking
            </button>
            <button
              type="button"
              onClick={onBookAnother}
              className="inline-flex h-[3.5rem] w-full items-center justify-center rounded-[0.35rem] border border-[#b8844e] px-5 text-sm font-semibold uppercase tracking-[0.08em] text-[#e1be8d] transition hover:bg-[#8d5a2b]/10"
            >
              Book Another Room
            </button>
            <Link
              to="/"
              onClick={onClose}
              className="inline-flex h-[3.5rem] w-full items-center justify-center rounded-[0.35rem] border border-white/12 px-5 text-sm font-semibold uppercase tracking-[0.08em] text-white/84 transition hover:bg-white/[0.06]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
