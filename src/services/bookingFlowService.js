import { bookingApi, roomApi } from './api.js';
import {
  buildBookingSummary,
  buildReservationNotes,
} from '../utils/reservationFlow.js';

const wait = (durationMs) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, durationMs);
  });

export const checkRoomAvailability = async ({
  roomId,
  checkInDate,
  checkOutDate,
}) => {
  const response = await roomApi.getRoomAvailability(roomId, {
    checkInDate,
    checkOutDate,
  });

  return {
    available: Boolean(response.available),
    message: response.available
      ? 'Room is available. You can continue to reservation.'
      : 'Selected room is not available for these dates.',
    preview: response.pricingPreview || null,
    result: response,
    source: 'frontend',
  };
};

export const processDemoPayment = async ({ amount, cardBrand }) => {
  await wait(1400);

  return {
    success: true,
    paymentId: `pay_${Math.random().toString(36).slice(2, 10)}`,
    status: 'paid',
    amount,
    cardBrand,
    processedAt: new Date().toISOString(),
  };
};

export const saveReservationBooking = async ({
  bookingForm,
  selectedRoom,
  preview,
  paymentResult,
}) => {
  const specialRequests = buildReservationNotes(bookingForm);
  const payload = {
    roomId: bookingForm.roomId,
    guestName: bookingForm.guestName.trim(),
    guestEmail: bookingForm.guestEmail.trim(),
    guestPhone: bookingForm.guestPhone.trim(),
    checkInDate: bookingForm.checkInDate,
    checkOutDate: bookingForm.checkOutDate,
    adults: Number(bookingForm.adults),
    children: Number(bookingForm.children),
    specialRequests,
  };

  await wait(350);

  const response = await bookingApi.createBooking(payload, {
    preview,
    paymentResult,
  });
  const bookingSummary = buildBookingSummary({
    booking: response.booking,
    bookingForm,
    selectedRoom,
    preview,
    paymentResult,
    source: 'frontend',
  });

  return {
    booking: response.booking,
    bookingSummary,
    source: 'frontend',
  };
};
