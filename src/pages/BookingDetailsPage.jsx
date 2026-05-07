import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import BookingSummaryPanel from '../components/bookings/BookingSummaryPanel.jsx';
import CancelBookingButton from '../components/bookings/CancelBookingButton.jsx';
import PayNowButton from '../components/bookings/PayNowButton.jsx';
import PricingBreakdownCard from '../components/bookings/PricingBreakdownCard.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import { bookingApi, getErrorMessage } from '../services/api.js';
import { formatDateLabel } from '../utils/bookingUi.js';

export default function BookingDetailsPage() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let ignore = false;

    const loadBooking = async () => {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = await bookingApi.getMyBookingById(bookingId);

        if (!ignore) {
          setBooking(response.booking || null);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(getErrorMessage(error, 'Unable to load this booking right now.'));
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    void loadBooking();

    return () => {
      ignore = true;
    };
  }, [bookingId]);

  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Reservation Details"
        title="Booking Details"
        description="Review the reservation and payment state saved in this browser for your booking."
        image="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury hotel room suite"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'My Bookings', to: '/my-bookings' },
          { label: 'Booking Details' },
        ]}
      />

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-[1120px] space-y-6">
          {isLoading ? <div className="rounded-[1rem] bg-white p-6 text-stone-700">Loading booking details...</div> : null}

          {!isLoading && errorMessage ? (
            <div className="rounded-[1rem] border border-rose-200 bg-rose-50 p-6 text-rose-700">
              {errorMessage}
            </div>
          ) : null}

          {!isLoading && !errorMessage && booking ? (
            <>
              <BookingSummaryPanel booking={booking} showViewLink={false} />

              <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                <div className="rounded-[1rem] border border-stone-200 bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:p-6">
                  <h2 className="text-xl font-semibold text-stone-900">Guest and stay details</h2>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Guest</p>
                      <p className="mt-2 text-base font-medium text-stone-900">{booking.guestName}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Email</p>
                      <p className="mt-2 text-base font-medium text-stone-900">{booking.guestEmail}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Phone</p>
                      <p className="mt-2 text-base font-medium text-stone-900">{booking.guestPhone}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Room</p>
                      <p className="mt-2 text-base font-medium text-stone-900">{booking.room?.name || 'Room'}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Check-in</p>
                      <p className="mt-2 text-base font-medium text-stone-900">{formatDateLabel(booking.checkInDate)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">Check-out</p>
                      <p className="mt-2 text-base font-medium text-stone-900">{formatDateLabel(booking.checkOutDate)}</p>
                    </div>
                  </div>

                  {booking.specialRequests ? (
                    <div className="mt-5 rounded-[0.85rem] bg-stone-50 px-4 py-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">
                        Special requests
                      </p>
                      <p className="mt-2 text-sm leading-7 text-stone-700">{booking.specialRequests}</p>
                    </div>
                  ) : null}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <PayNowButton booking={booking} />
                    <CancelBookingButton booking={booking} onCancelled={setBooking} />
                    <Link
                      to="/my-bookings"
                      className="inline-flex items-center justify-center rounded-[0.3rem] border border-stone-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-stone-700 transition hover:bg-stone-50"
                    >
                      Back to My Bookings
                    </Link>
                  </div>
                </div>

                <PricingBreakdownCard
                  title="Stay Pricing Snapshot"
                  nightCount={booking.nightCount}
                  basePricePerNight={
                    booking.pricingBreakdown?.nights?.[0]?.basePrice ?? booking.room?.pricePerNight ?? 0
                  }
                  basePrice={booking.basePrice}
                  totalPrice={booking.totalPrice}
                  pricingBreakdown={booking.pricingBreakdown}
                />
              </div>
            </>
          ) : null}
        </div>
      </section>
    </div>
  );
}
