import OptimizedImage from '../ui/OptimizedImage.jsx';
import { formatCurrency, formatDateLabel } from '../../utils/bookingUi.js';

function InfoChip({ label, value }) {
  return (
    <div className="rounded-full border border-white/14 bg-white/8 px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-white/78">
      <span className="text-[#d4b07d]">{label}</span> {value}
    </div>
  );
}

export default function SelectedRoomCard({
  room,
  totalGuests,
  nightCount,
  preview,
  estimatedTotal,
  availabilityStatus,
  capacityError,
  checkInDate,
  checkOutDate,
  isCheckingAvailability,
  needsAvailabilityRefresh,
}) {
  if (!room) {
    return (
      <div className="overflow-hidden rounded-[0.9rem] border border-white/12 bg-white/5 text-left text-white/70">
        <div className="flex h-full min-h-[18rem] items-center justify-center px-6 py-8 text-center">
          Choose a room to see its rate, guest limit, and preview details here.
        </div>
      </div>
    );
  }

  const coverImage = room.images?.[0] || '';
  const totalAmount = preview?.totalPrice || estimatedTotal || 0;
  const availabilityTone =
    capacityError
      ? 'border-rose-300/50 bg-rose-500/12 text-rose-100 shadow-[0_18px_32px_rgba(127,29,29,0.16)]'
      : availabilityStatus === 'available'
        ? 'border-emerald-300/25 bg-emerald-500/10 text-emerald-100'
        : availabilityStatus === 'unavailable'
          ? 'border-rose-300/25 bg-rose-500/10 text-rose-100'
          : 'border-white/14 bg-white/8 text-white/78';
  const availabilityMessage =
    capacityError ||
    (isCheckingAvailability
      ? 'Checking room availability and pricing...'
      : availabilityStatus === 'available'
        ? 'Room is available for your selected stay.'
        : availabilityStatus === 'unavailable'
          ? 'This room is not available for the selected dates.'
          : needsAvailabilityRefresh
            ? 'Search availability again to continue.'
            : 'Search availability to unlock reservation.');

  return (
    <div className="overflow-hidden rounded-[0.9rem] border border-white/12 bg-white/5 text-left text-white">
      <div className="relative h-40 overflow-hidden">
        {coverImage ? (
          <OptimizedImage
            src={coverImage}
            alt={room.name}
            className="h-full w-full object-cover"
            responsiveWidths={[480, 720, 960]}
            sizes="(min-width: 1024px) 320px, 100vw"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_top_left,rgba(216,183,124,0.35),rgba(31,31,29,0.95)_55%)]" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.58))]" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#d6af79]">Selected Room</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{room.name}</h3>
          </div>
          <div className="rounded-[0.45rem] bg-[#b8844e] px-3 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
            {formatCurrency(room.pricePerNight)}/night
          </div>
        </div>
      </div>

      <div className="space-y-4 px-4 py-5 sm:px-5">
        <div className="flex flex-wrap gap-2">
          <InfoChip label="Guests" value={`${totalGuests}`} />
          <InfoChip label="Max" value={`${room.maxGuests}`} />
          <InfoChip label="Nights" value={`${nightCount || 0}`} />
        </div>

        <div className={`rounded-[0.75rem] border px-4 py-3 text-sm ${availabilityTone}`}>
          {availabilityMessage}
        </div>

        <div className="rounded-[0.8rem] bg-black/12 px-4 py-3 text-sm text-white/76">
          <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Stay Dates</p>
          <p className="mt-2 text-white">
            {checkInDate && checkOutDate
              ? `${formatDateLabel(checkInDate)} to ${formatDateLabel(checkOutDate)}`
              : 'Choose dates to preview your stay'}
          </p>
        </div>

        <div className="grid gap-3 text-sm text-white/76 sm:grid-cols-2">
          <div className="rounded-[0.8rem] bg-black/12 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Rate</p>
            <p className="mt-2 font-medium text-white">{formatCurrency(room.pricePerNight)} per night</p>
          </div>
          <div className="rounded-[0.8rem] bg-black/12 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Stay Total</p>
            <p className="mt-2 font-medium text-white">
              {checkInDate && checkOutDate ? formatCurrency(totalAmount) : 'Search to preview'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
