import {
  cancelBookingLocal,
  createBookingLocal,
  createCheckoutSessionLocal,
  getBookingByIdLocal,
  getPublicBookingByIdLocal,
  getRoomAvailabilityLocal,
  getRoomPricingPreviewLocal,
  listBookingsLocal,
  listRoomsLocal,
  updateBookingStatusLocal,
} from './localHotelStore.js';

export const API_BASE_URL = 'frontend-only';

export const apiPaths = {
  rooms: '/rooms',
  bookings: '/bookings',
  payments: '/payments',
  health: '/health',
};

export const getErrorMessage = (error, fallbackMessage = 'Something went wrong.') => {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  return fallbackMessage;
};

const wait = (durationMs) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, durationMs);
  });

const runLocalAction = async (action, durationMs = 180) => {
  await wait(durationMs);

  return action();
};

export const roomApi = {
  getRooms(params = {}) {
    return runLocalAction(() => listRoomsLocal(params));
  },

  createRoom(payload) {
    return runLocalAction(() => payload, 120);
  },

  getRoomAvailability(roomId, params = {}) {
    return runLocalAction(() => getRoomAvailabilityLocal(roomId, params), 260);
  },

  getRoomPricingPreview(roomId, params = {}) {
    return runLocalAction(() => getRoomPricingPreviewLocal(roomId, params), 220);
  },
};

export const bookingApi = {
  createBooking(payload, options = {}) {
    return runLocalAction(() => createBookingLocal(payload, options), 260);
  },

  getPublicBookingById(bookingId, guestEmail) {
    return runLocalAction(() => getPublicBookingByIdLocal(bookingId, guestEmail), 180);
  },

  updateBookingStatus(bookingId, payload) {
    return runLocalAction(() => updateBookingStatusLocal(bookingId, payload), 180);
  },

  getMyBookings(params = {}) {
    return runLocalAction(() => listBookingsLocal(params), 180);
  },

  getMyBookingById(bookingId) {
    return runLocalAction(() => getBookingByIdLocal(bookingId), 140);
  },

  cancelMyBooking(bookingId) {
    return runLocalAction(() => cancelBookingLocal(bookingId), 220);
  },
};

export const paymentApi = {
  createCheckoutSession(bookingId, payload = {}) {
    return runLocalAction(() => createCheckoutSessionLocal(bookingId, payload), 320);
  },
};
