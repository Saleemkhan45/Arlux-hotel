import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import BookingSummaryPanel from '../components/bookings/BookingSummaryPanel.jsx';
import PricingBreakdownCard from '../components/bookings/PricingBreakdownCard.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import { bookingApi, getErrorMessage } from '../services/api.js';
import { clearPendingPayment, readPendingPayment } from '../utils/paymentSession.js';

const STATUS_POLL_INTERVAL_MS = 2000;
const STATUS_POLL_MAX_ATTEMPTS = 6;
const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
const isFinalPaymentState = (booking) =>
  ['paid', 'failed', 'refunded'].includes(booking?.paymentStatus) ||
  ['cancelled', 'completed'].includes(booking?.status);

export default function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const [booking, setBooking] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const sessionId = searchParams.get('session_id') || '';
  const pendingPayment = readPendingPayment();
  const isGuestPaymentFlow = Boolean(pendingPayment.guestEmail);

  useEffect(() => {
    let ignore = false;

    const loadPaymentState = async () => {
      setIsLoading(true);
      setErrorMessage('');

      try {
        if (pendingPayment.bookingId) {
          let resolvedBooking = null;

          for (let attempt = 0; attempt < STATUS_POLL_MAX_ATTEMPTS; attempt += 1) {
            const bookingResponse = pendingPayment.guestEmail
              ? await bookingApi.getPublicBookingById(
                  pendingPayment.bookingId,
                  pendingPayment.guestEmail,
                )
              : await bookingApi.getMyBookingById(pendingPayment.bookingId);
            resolvedBooking = bookingResponse.booking || null;

            if (ignore) {
              return;
            }

            setBooking(resolvedBooking);

            if (!resolvedBooking || isFinalPaymentState(resolvedBooking)) {
              break;
            }

            await delay(STATUS_POLL_INTERVAL_MS);
          }

          if (resolvedBooking?.paymentStatus === 'paid') {
            clearPendingPayment();
          }

          return;
        }

        if (!pendingPayment.guestEmail) {
          const listResponse = await bookingApi.getMyBookings({
            page: 1,
            limit: 5,
          });

          if (!ignore) {
            setRecentBookings(listResponse.bookings || []);
          }
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(getErrorMessage(error, 'Unable to verify payment status right now.'));
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    void loadPaymentState();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Demo Return"
        title="Payment Return"
        description="This page checks the booking state saved in your browser before showing payment success."
        image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Hotel lobby lounge"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Payment Return' },
        ]}
      />

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-[1120px] space-y-6">
          <div className="rounded-[1rem] border border-stone-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#b8844e]">
              Local verification
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-stone-900">
              {booking?.paymentStatus === 'paid'
                ? 'Payment confirmed'
                : 'Payment is still being verified'}
            </h2>
            <p className="mt-3 text-stone-600">
              This front-end demo checks the reservation saved in your browser and confirms
              whether the payment has been marked complete.
            </p>
            {sessionId ? (
              <p className="mt-3 text-xs uppercase tracking-[0.12em] text-stone-500">
                Demo session: {sessionId}
              </p>
            ) : null}
          </div>

          {isLoading ? <div className="rounded-[1rem] bg-white p-6 text-stone-700">Checking your booking status...</div> : null}

          {!isLoading && errorMessage ? (
            <div className="rounded-[1rem] border border-rose-200 bg-rose-50 p-6 text-rose-700">
              {errorMessage}
            </div>
          ) : null}

          {!isLoading && !errorMessage && booking ? (
            <>
              <BookingSummaryPanel booking={booking} />
              <PricingBreakdownCard
                title="Booking Pricing"
                nightCount={booking.nightCount}
                basePricePerNight={
                  booking.pricingBreakdown?.nights?.[0]?.basePrice ?? booking.room?.pricePerNight ?? 0
                }
                basePrice={booking.basePrice}
                totalPrice={booking.totalPrice}
                pricingBreakdown={booking.pricingBreakdown}
              />
            </>
          ) : null}

          {!isLoading && !errorMessage && !booking && recentBookings.length > 0 ? (
            <div className="space-y-4">
              <div className="rounded-[1rem] bg-white p-6 text-stone-700 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
                We could not link this return directly to a stored booking, so here are your most
                recent bookings saved in this browser.
              </div>
              {recentBookings.map((item) => (
                <BookingSummaryPanel key={item.id} booking={item} />
              ))}
            </div>
          ) : null}

          {!isLoading && !errorMessage && !booking && isGuestPaymentFlow ? (
            <div className="rounded-[1rem] bg-white p-6 text-stone-700 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
              We could not confirm the guest booking state yet. Please keep your booking reference
              and try the payment return link again shortly.
            </div>
          ) : null}

          {!isLoading && !errorMessage && !booking && !isGuestPaymentFlow && recentBookings.length === 0 ? (
            <div className="rounded-[1rem] bg-white p-6 text-stone-700 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
              No recent booking was linked to this payment return. Reserve a room first to see a
              payment summary here.
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3">
            {!isGuestPaymentFlow ? (
              <Link
                to="/my-bookings"
                className="inline-flex items-center justify-center rounded-[0.3rem] bg-[#8d5a2b] px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#a06a34]"
              >
                Go to My Bookings
              </Link>
            ) : null}
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-[0.3rem] border border-stone-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-stone-700 transition hover:bg-stone-50"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
