import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import BookingSummaryPanel from '../components/bookings/BookingSummaryPanel.jsx';
import PayNowButton from '../components/bookings/PayNowButton.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import { bookingApi, getErrorMessage } from '../services/api.js';
import { readPendingPayment } from '../utils/paymentSession.js';

export default function PaymentCancelledPage() {
  const [booking, setBooking] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const pendingPayment = readPendingPayment();
  const isGuestPaymentFlow = Boolean(pendingPayment.guestEmail);

  useEffect(() => {
    let ignore = false;

    const loadBooking = async () => {
      if (!pendingPayment.bookingId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = pendingPayment.guestEmail
          ? await bookingApi.getPublicBookingById(
              pendingPayment.bookingId,
              pendingPayment.guestEmail,
            )
          : await bookingApi.getMyBookingById(pendingPayment.bookingId);

        if (!ignore) {
          setBooking(response.booking || null);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(getErrorMessage(error, 'Unable to load your pending booking right now.'));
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
  }, []);

  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Demo Return"
        title="Payment Was Not Completed"
        description="Your booking may still be pending and unpaid. The browser-saved booking state below is the source of truth."
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Hotel suite bedroom"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Payment Cancelled' },
        ]}
      />

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-[1120px] space-y-6">
          <div className="rounded-[1rem] border border-amber-200 bg-amber-50 p-6 text-amber-900 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <h2 className="text-2xl font-semibold">Payment was cancelled or left incomplete</h2>
            <p className="mt-3">
              We do not assume payment success from the redirect alone. Please review your booking
              below and continue payment only if it still shows as payable.
            </p>
          </div>

          {isLoading ? <div className="rounded-[1rem] bg-white p-6 text-stone-700">Loading booking state...</div> : null}

          {!isLoading && errorMessage ? (
            <div className="rounded-[1rem] border border-rose-200 bg-rose-50 p-6 text-rose-700">
              {errorMessage}
            </div>
          ) : null}

          {!isLoading && !errorMessage && booking ? (
            <div className="space-y-4">
              <BookingSummaryPanel booking={booking} />
              <div className="flex flex-wrap gap-3">
                <PayNowButton booking={booking} label="Try Payment Again" />
                {!isGuestPaymentFlow ? (
                  <Link
                    to={`/my-bookings/${booking.id}`}
                    className="inline-flex items-center justify-center rounded-[0.3rem] border border-stone-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-stone-700 transition hover:bg-stone-50"
                  >
                    View Booking
                  </Link>
                ) : null}
              </div>
            </div>
          ) : null}

          {!isLoading && !errorMessage && !booking ? (
            <div className="rounded-[1rem] bg-white p-6 text-stone-700 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
              No pending booking is linked to this payment return right now. Start a new reservation
              from one of the room pages if you want to test the payment flow again.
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
