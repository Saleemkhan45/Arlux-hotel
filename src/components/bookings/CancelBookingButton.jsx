import { useState } from 'react';

import { bookingApi, getErrorMessage } from '../../services/api.js';
import { canCancelBooking } from '../../utils/bookingUi.js';

export default function CancelBookingButton({
  booking,
  className = '',
  onCancelled,
}) {
  const [isCancelling, setIsCancelling] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!canCancelBooking(booking)) {
    return null;
  }

  const handleClick = async () => {
    if (isCancelling) {
      return;
    }

    const confirmed = window.confirm(
      'Cancel this booking? This action will change its status to cancelled.',
    );

    if (!confirmed) {
      return;
    }

    setIsCancelling(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await bookingApi.cancelMyBooking(booking.id);
      const updatedBooking = response.booking;

      setSuccessMessage(response.message || 'Booking cancelled successfully.');
      onCancelled?.(updatedBooking || booking);
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'Unable to cancel this booking right now.'));
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={isCancelling}
        className={`inline-flex items-center justify-center rounded-[0.3rem] border border-rose-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:border-stone-300 disabled:text-stone-400 ${className}`}
      >
        {isCancelling ? 'Cancelling...' : 'Cancel Booking'}
      </button>
      {errorMessage ? <p className="text-sm text-rose-600">{errorMessage}</p> : null}
      {successMessage ? <p className="text-sm text-emerald-700">{successMessage}</p> : null}
    </div>
  );
}
