const PENDING_PAYMENT_BOOKING_KEY = 'hotel.pendingPaymentBookingId';
const PENDING_PAYMENT_SESSION_KEY = 'hotel.pendingPaymentSessionId';
const PENDING_PAYMENT_GUEST_EMAIL_KEY = 'hotel.pendingPaymentGuestEmail';

const hasWindow = () => typeof window !== 'undefined';

export const rememberPendingPayment = ({
  bookingId,
  stripeCheckoutSessionId,
  guestEmail,
}) => {
  if (!hasWindow()) {
    return;
  }

  if (bookingId) {
    window.sessionStorage.setItem(PENDING_PAYMENT_BOOKING_KEY, bookingId);
  }

  if (stripeCheckoutSessionId) {
    window.sessionStorage.setItem(PENDING_PAYMENT_SESSION_KEY, stripeCheckoutSessionId);
  }

  if (guestEmail) {
    window.sessionStorage.setItem(PENDING_PAYMENT_GUEST_EMAIL_KEY, guestEmail);
  } else {
    window.sessionStorage.removeItem(PENDING_PAYMENT_GUEST_EMAIL_KEY);
  }
};

export const readPendingPayment = () => {
  if (!hasWindow()) {
    return {
      bookingId: '',
      stripeCheckoutSessionId: '',
      guestEmail: '',
    };
  }

  return {
    bookingId: window.sessionStorage.getItem(PENDING_PAYMENT_BOOKING_KEY) || '',
    stripeCheckoutSessionId:
      window.sessionStorage.getItem(PENDING_PAYMENT_SESSION_KEY) || '',
    guestEmail: window.sessionStorage.getItem(PENDING_PAYMENT_GUEST_EMAIL_KEY) || '',
  };
};

export const clearPendingPayment = () => {
  if (!hasWindow()) {
    return;
  }

  window.sessionStorage.removeItem(PENDING_PAYMENT_BOOKING_KEY);
  window.sessionStorage.removeItem(PENDING_PAYMENT_SESSION_KEY);
  window.sessionStorage.removeItem(PENDING_PAYMENT_GUEST_EMAIL_KEY);
};
