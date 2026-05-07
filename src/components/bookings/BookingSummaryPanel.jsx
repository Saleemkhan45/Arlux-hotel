import { Link } from 'react-router-dom';

import { formatCurrency, formatDateLabel } from '../../utils/bookingUi.js';
import { BookingStatusPill, PaymentStatusPill } from './StatusPill.jsx';

export default function BookingSummaryPanel({
  booking,
  showViewLink = true,
}) {
  if (!booking) {
    return null;
  }

  const reference = booking.bookingReference || booking.id;
  const bookingId = booking.bookingId || booking.id;

  return (
    <div className="rounded-[1rem] border border-stone-200 bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#b8844e]">
            Booking Reference
          </p>
          <h2 className="mt-2 text-xl font-semibold text-stone-900">{reference}</h2>
          <p className="mt-2 text-sm text-stone-600">
            {booking.room?.name || 'Room'} | {formatDateLabel(booking.checkInDate)} to{' '}
            {formatDateLabel(booking.checkOutDate)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <BookingStatusPill status={booking.status} />
          <PaymentStatusPill status={booking.paymentStatus || 'unpaid'} />
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[0.85rem] bg-stone-50 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Guests</p>
          <p className="mt-2 text-base font-medium text-stone-900">
            {booking.adults} adult{booking.adults === 1 ? '' : 's'} | {booking.children} child
            {booking.children === 1 ? '' : 'ren'}
          </p>
        </div>
        <div className="rounded-[0.85rem] bg-stone-50 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Stay</p>
          <p className="mt-2 text-base font-medium text-stone-900">
            {booking.nightCount} night{booking.nightCount === 1 ? '' : 's'}
          </p>
        </div>
        <div className="rounded-[0.85rem] bg-stone-50 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Total</p>
          <p className="mt-2 text-base font-medium text-stone-900">
            {formatCurrency(booking.totalPrice)}
          </p>
        </div>
      </div>

      {showViewLink ? (
        <div className="mt-5">
          <Link
            to={`/my-bookings/${bookingId}`}
            className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.1em] text-[#8d5a2b] hover:text-[#a06a34]"
          >
            View booking details
          </Link>
        </div>
      ) : null}
    </div>
  );
}
