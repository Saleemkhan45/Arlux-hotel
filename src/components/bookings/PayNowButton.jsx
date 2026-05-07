import { useState } from 'react';

import { getErrorMessage, paymentApi } from '../../services/api.js';
import { canPayForBooking } from '../../utils/bookingUi.js';
import { rememberPendingPayment } from '../../utils/paymentSession.js';

export default function PayNowButton({
  booking,
  className = '',
  label = 'Pay Now',
  onError,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!canPayForBooking(booking)) {
    return null;
  }

  const handleClick = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await paymentApi.createCheckoutSession(booking.id, {
        guestEmail: booking.guestEmail,
      });
      const checkoutSession = response.checkoutSession;

      if (!checkoutSession?.checkoutUrl) {
        throw new Error('Secure checkout URL is missing from the payment response.');
      }

      rememberPendingPayment({
        bookingId: booking.id,
        stripeCheckoutSessionId: checkoutSession.stripeCheckoutSessionId,
        guestEmail: booking.guestEmail,
      });

      window.location.assign(checkoutSession.checkoutUrl);
    } catch (error) {
      const message = getErrorMessage(error, 'Unable to start the demo payment flow right now.');
      setErrorMessage(message);
      onError?.(message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={isSubmitting}
        className={`inline-flex items-center justify-center rounded-[0.3rem] bg-[#8d5a2b] px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#a06a34] disabled:cursor-not-allowed disabled:bg-[#7a6753] ${className}`}
      >
        {isSubmitting ? 'Opening demo checkout...' : label}
      </button>
      {errorMessage ? <p className="text-sm text-rose-600">{errorMessage}</p> : null}
    </div>
  );
}
