import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import BookingSummaryPanel from '../components/bookings/BookingSummaryPanel.jsx';
import CancelBookingButton from '../components/bookings/CancelBookingButton.jsx';
import PayNowButton from '../components/bookings/PayNowButton.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import { bookingApi, getErrorMessage } from '../services/api.js';
import { formatCurrency, getPricingAdjustmentSummary } from '../utils/bookingUi.js';

function BookingListItem({ booking, onBookingUpdated }) {
  const adjustmentSummary = getPricingAdjustmentSummary(booking.pricingBreakdown);

  return (
    <div className="space-y-4 rounded-[1.1rem] border border-stone-200 bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:p-6">
      <BookingSummaryPanel booking={booking} />

      {(adjustmentSummary.weekendNights > 0 || adjustmentSummary.seasonalAdjustments.length > 0) ? (
        <div className="rounded-[0.9rem] bg-stone-50 px-4 py-4 text-sm text-stone-700">
          <p className="font-semibold text-stone-900">Pricing summary</p>
          <p className="mt-2">
            Weekend nights: {adjustmentSummary.weekendNights}
            {' • '}
            Seasonal adjustments: {adjustmentSummary.seasonalAdjustments.length}
            {' • '}
            Total adjustments:{' '}
            {formatCurrency(
              booking.pricingBreakdown ? booking.pricingBreakdown.totalAdjustments : 0,
            )}
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <PayNowButton booking={booking} />
        <CancelBookingButton booking={booking} onCancelled={onBookingUpdated} />
        <Link
          to={`/my-bookings/${booking.id}`}
          className="inline-flex items-center justify-center rounded-[0.3rem] border border-stone-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-stone-700 transition hover:bg-stone-50"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let ignore = false;

    const loadBookings = async () => {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = await bookingApi.getMyBookings({
          page: 1,
          limit: 20,
        });

        if (ignore) {
          return;
        }

        setBookings(response.bookings || []);
        setPagination(response.pagination || null);
      } catch (error) {
        if (!ignore) {
          setErrorMessage(getErrorMessage(error, 'Unable to load your bookings right now.'));
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    void loadBookings();

    return () => {
      ignore = true;
    };
  }, []);

  const handleBookingUpdated = (updatedBooking) => {
    if (!updatedBooking?.id) {
      return;
    }

    setBookings((current) =>
      current.map((booking) => (booking.id === updatedBooking.id ? updatedBooking : booking)),
    );
  };

  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Guest Account"
        title="My Bookings"
        description="Review the reservation and payment details saved in this browser from one place."
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Hotel concierge desk"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'My Bookings' },
        ]}
      />

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-[1120px] space-y-6">
          {isLoading ? <div className="rounded-[1rem] bg-white p-6 text-stone-700">Loading your bookings...</div> : null}
          {!isLoading && errorMessage ? (
            <div className="rounded-[1rem] border border-rose-200 bg-rose-50 p-6 text-rose-700">
              {errorMessage}
            </div>
          ) : null}

          {!isLoading && !errorMessage && pagination ? (
            <div className="rounded-[1rem] bg-white px-5 py-4 text-sm text-stone-600 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
              Page {pagination.page} of {pagination.totalPages} • {pagination.totalItems} booking
              {pagination.totalItems === 1 ? '' : 's'}
            </div>
          ) : null}

          {!isLoading && !errorMessage && bookings.length === 0 ? (
            <div className="rounded-[1rem] border border-stone-200 bg-white p-8 text-center">
              <h2 className="text-2xl font-semibold text-stone-900">No bookings found yet</h2>
              <p className="mt-3 text-stone-600">
                Your confirmed or pending reservations will appear here after you book a stay in this browser.
              </p>
              <Link
                to="/#booking"
                className="mt-6 inline-flex items-center justify-center rounded-[0.3rem] bg-[#8d5a2b] px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#a06a34]"
              >
                Book a Stay
              </Link>
            </div>
          ) : null}

          {!isLoading && !errorMessage
            ? bookings.map((booking) => (
                <BookingListItem
                  key={booking.id}
                  booking={booking}
                  onBookingUpdated={handleBookingUpdated}
                />
              ))
            : null}
        </div>
      </section>
    </div>
  );
}
