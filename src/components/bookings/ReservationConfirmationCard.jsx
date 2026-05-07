import { BookingStatusPill, PaymentStatusPill } from './StatusPill.jsx';
import { formatCurrency, formatDateLabel } from '../../utils/bookingUi.js';

export default function ReservationConfirmationCard({ bookingSummary, cardRef }) {
  if (!bookingSummary) {
    return null;
  }

  return (
    <div
      ref={cardRef}
      className="mt-8 rounded-[1.1rem] border border-emerald-200/20 bg-[linear-gradient(180deg,rgba(16,185,129,0.12),rgba(16,185,129,0.06))] p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c89a66]">
            Reservation Confirmed
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {bookingSummary.bookingReference}
          </h3>
          <p className="mt-2 text-sm text-white/76">
            {bookingSummary.room?.name} | {formatDateLabel(bookingSummary.checkInDate)} to{' '}
            {formatDateLabel(bookingSummary.checkOutDate)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <BookingStatusPill status={bookingSummary.bookingStatus || bookingSummary.status} />
          <PaymentStatusPill status={bookingSummary.paymentStatus} />
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[0.85rem] bg-black/12 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.12em] text-white/56">Guest</p>
          <p className="mt-2 text-white">{bookingSummary.guestName}</p>
        </div>
        <div className="rounded-[0.85rem] bg-black/12 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.12em] text-white/56">Total Guests</p>
          <p className="mt-2 text-white">{bookingSummary.totalGuests}</p>
        </div>
        <div className="rounded-[0.85rem] bg-black/12 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.12em] text-white/56">Nights</p>
          <p className="mt-2 text-white">{bookingSummary.nightCount}</p>
        </div>
        <div className="rounded-[0.85rem] bg-black/12 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.12em] text-white/56">Total Paid</p>
          <p className="mt-2 text-white">{formatCurrency(bookingSummary.totalPrice)}</p>
        </div>
      </div>

      <div className="mt-5 rounded-[0.95rem] border border-white/10 bg-black/12 px-4 py-4 text-sm leading-7 text-white/72">
        Your reservation is confirmed and payment is marked as paid. Use the booking reference
        above whenever you need to review or update your stay.
      </div>
    </div>
  );
}
