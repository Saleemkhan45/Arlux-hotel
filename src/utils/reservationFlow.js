const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+().\-\s]{7,25}$/;
const CARD_NUMBER_GROUP_PATTERN = /(\d{1,4})/g;
const DIGITS_ONLY_PATTERN = /\D+/g;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const toUtcDate = (value) => {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      return null;
    }

    return new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()));
  }

  if (typeof value === 'string') {
    const isoMatch = value.match(ISO_DATE_PATTERN);

    if (isoMatch) {
      const [, year, month, day] = isoMatch;
      return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    }
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return new Date(
    Date.UTC(
      parsedDate.getUTCFullYear(),
      parsedDate.getUTCMonth(),
      parsedDate.getUTCDate(),
    ),
  );
};

export const formatDateValue = (value) => {
  const date = toUtcDate(value);

  if (!date) {
    return '';
  }

  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const addUtcDays = (value, dayOffset) => {
  const baseDate = toUtcDate(value);

  if (!baseDate) {
    return '';
  }

  return formatDateValue(new Date(baseDate.getTime() + Number(dayOffset || 0) * DAY_IN_MS));
};

export const calculateStayNights = (checkInDate, checkOutDate) => {
  const checkIn = toUtcDate(checkInDate);
  const checkOut = toUtcDate(checkOutDate);

  if (!checkIn || !checkOut) {
    return 0;
  }

  return Math.max(0, Math.round((checkOut.getTime() - checkIn.getTime()) / DAY_IN_MS));
};

export const calculateStayTotalPrice = ({ preview, room, checkInDate, checkOutDate }) => {
  if (preview?.totalPrice) {
    return Number(preview.totalPrice) || 0;
  }

  const pricePerNight = Number(room?.pricePerNight) || 0;
  return calculateStayNights(checkInDate, checkOutDate) * pricePerNight;
};

export const getTodayInputValue = () => formatDateValue(new Date());

export const buildReservationNotes = (bookingForm = {}) => {
  const notes = [];
  const specialRequests = String(bookingForm.specialRequests || '').trim();
  const promoCode = String(bookingForm.promoCode || '').trim();

  if (specialRequests) {
    notes.push(specialRequests);
  }

  if (bookingForm.airportPickup) {
    notes.push('Airport pickup requested');
  }

  if (bookingForm.lateCheckIn) {
    notes.push('Late check-in requested');
  }

  if (promoCode) {
    notes.push(`Promo code: ${promoCode}`);
  }

  return notes.join(' | ');
};

export const validateBookingForm = ({ bookingForm, selectedRoom }) => {
  const errors = {};
  const guestName = bookingForm.guestName.trim();
  const guestEmail = bookingForm.guestEmail.trim().toLowerCase();
  const guestPhone = bookingForm.guestPhone.trim();
  const adults = Number(bookingForm.adults) || 0;
  const children = Number(bookingForm.children) || 0;
  const totalGuests = adults + children;
  const checkInDate = toUtcDate(bookingForm.checkInDate);
  const checkOutDate = toUtcDate(bookingForm.checkOutDate);
  const today = toUtcDate(new Date());

  if (!bookingForm.roomId) {
    errors.roomId = 'Please choose a room.';
  }

  if (!selectedRoom) {
    errors.roomId = 'Selected room could not be found.';
  }

  if (guestName.length < 2) {
    errors.guestName = 'Guest name is required.';
  }

  if (!EMAIL_PATTERN.test(guestEmail)) {
    errors.guestEmail = 'Enter a valid email address.';
  }

  if (!PHONE_PATTERN.test(guestPhone)) {
    errors.guestPhone = 'Enter a valid phone number.';
  }

  if (!checkInDate) {
    errors.checkInDate = 'Select a valid check-in date.';
  } else if (today && checkInDate.getTime() < today.getTime()) {
    errors.checkInDate = `Check-in must be on or after ${getTodayInputValue()}.`;
  }

  if (!checkOutDate) {
    errors.checkOutDate = 'Select a valid check-out date.';
  } else if (checkInDate && checkOutDate.getTime() <= checkInDate.getTime()) {
    errors.checkOutDate = 'Check-out must be after check-in.';
  }

  if (adults < 1) {
    errors.adults = 'At least one adult is required.';
  }

  if (children < 0) {
    errors.children = 'Children cannot be negative.';
  }

  if (selectedRoom && totalGuests > Number(selectedRoom.maxGuests || 0)) {
    errors.capacity = `This room can host up to ${selectedRoom.maxGuests} guest(s).`;
  }

  return errors;
};

export const formatCardNumber = (value) =>
  String(value || '')
    .replace(DIGITS_ONLY_PATTERN, '')
    .slice(0, 16)
    .match(CARD_NUMBER_GROUP_PATTERN)
    ?.join(' ') || '';

export const sanitizeCardNumber = (value) =>
  String(value || '')
    .replace(DIGITS_ONLY_PATTERN, '')
    .slice(0, 16);

export const sanitizeCvv = (value) =>
  String(value || '')
    .replace(DIGITS_ONLY_PATTERN, '')
    .slice(0, 4);

export const detectCardBrand = (value) => {
  const cardNumber = sanitizeCardNumber(value);

  if (cardNumber.startsWith('4')) {
    return 'Visa';
  }

  if (/^5[1-5]/.test(cardNumber) || /^2(2[2-9]|[3-6]|7[01])/.test(cardNumber)) {
    return 'Mastercard';
  }

  if (/^3[47]/.test(cardNumber)) {
    return 'Amex';
  }

  if (/^6(?:011|5)/.test(cardNumber)) {
    return 'Discover';
  }

  return 'Card';
};

export const validatePaymentForm = (paymentForm) => {
  const errors = {};
  const holderName = paymentForm.cardHolderName.trim();
  const cardNumber = sanitizeCardNumber(paymentForm.cardNumber);
  const cvv = sanitizeCvv(paymentForm.cvv);
  const expiryMonth = String(paymentForm.expiryMonth || '').trim();
  const expiryYear = String(paymentForm.expiryYear || '').trim();

  if (holderName.length < 2) {
    errors.cardHolderName = 'Card holder name is required.';
  }

  if (cardNumber.length !== 16) {
    errors.cardNumber = 'Card number must be 16 digits.';
  }

  const monthNumber = Number(expiryMonth);
  const yearNumber = Number(expiryYear);

  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
    errors.expiryMonth = 'Enter a valid expiry month.';
  }

  if (!Number.isInteger(yearNumber) || expiryYear.length !== 4) {
    errors.expiryYear = 'Enter a valid expiry year.';
  } else if (!errors.expiryMonth) {
    const expiryDate = new Date(Date.UTC(yearNumber, monthNumber, 0, 23, 59, 59, 999));

    if (expiryDate.getTime() < Date.now()) {
      errors.expiryYear = 'Card expiry must be in the future.';
    }
  }

  if (cvv.length < 3 || cvv.length > 4) {
    errors.cvv = 'CVV must be 3 or 4 digits.';
  }

  return errors;
};

export const buildBookingReference = (bookingId) => {
  const seed = String(bookingId || Math.random().toString(36).slice(2, 10))
    .replace(/[^a-z0-9]/gi, '')
    .toUpperCase();

  return `RES-${seed.slice(-8).padStart(8, '0')}`;
};

export const buildBookingSummary = ({
  booking,
  bookingForm,
  selectedRoom,
  preview,
  paymentResult,
  source = 'api',
}) => {
  const bookingId = booking?.id || `demo_${Math.random().toString(36).slice(2, 10)}`;
  const totalGuests =
    (Number(booking?.adults) || Number(bookingForm.adults) || 0) +
    (Number(booking?.children) || Number(bookingForm.children) || 0);
  const totalPrice =
    Number(booking?.totalPrice) ||
    calculateStayTotalPrice({
      preview,
      room: selectedRoom,
      checkInDate: booking?.checkInDate || bookingForm.checkInDate,
      checkOutDate: booking?.checkOutDate || bookingForm.checkOutDate,
    });
  const nightCount =
    Number(booking?.nightCount) ||
    calculateStayNights(
      booking?.checkInDate || bookingForm.checkInDate,
      booking?.checkOutDate || bookingForm.checkOutDate,
    );

  return {
    bookingId,
    bookingReference: buildBookingReference(bookingId),
    id: buildBookingReference(bookingId),
    roomId: booking?.room?.id || selectedRoom?.id || bookingForm.roomId,
    room: {
      id: booking?.room?.id || selectedRoom?.id || bookingForm.roomId,
      name: booking?.room?.name || selectedRoom?.name || 'Selected Room',
      pricePerNight:
        Number(booking?.room?.pricePerNight) || Number(selectedRoom?.pricePerNight) || 0,
      maxGuests: Number(booking?.room?.maxGuests) || Number(selectedRoom?.maxGuests) || 0,
      image:
        booking?.room?.image ||
        booking?.room?.images?.[0] ||
        selectedRoom?.images?.[0] ||
        '',
    },
    guestName: booking?.guestName || bookingForm.guestName.trim(),
    guestEmail: booking?.guestEmail || bookingForm.guestEmail.trim().toLowerCase(),
    guestPhone: booking?.guestPhone || bookingForm.guestPhone.trim(),
    checkInDate: booking?.checkInDate || bookingForm.checkInDate,
    checkOutDate: booking?.checkOutDate || bookingForm.checkOutDate,
    adults: Number(booking?.adults) || Number(bookingForm.adults) || 0,
    children: Number(booking?.children) || Number(bookingForm.children) || 0,
    specialRequests: booking?.specialRequests || buildReservationNotes(bookingForm),
    promoCode: String(bookingForm.promoCode || '').trim(),
    airportPickup: Boolean(bookingForm.airportPickup),
    lateCheckIn: Boolean(bookingForm.lateCheckIn),
    totalGuests,
    nightCount,
    totalPrice,
    basePrice: Number(booking?.basePrice) || Number(preview?.basePrice) || totalPrice,
    pricingBreakdown: booking?.pricingBreakdown || preview?.pricingBreakdown || null,
    paymentStatus: booking?.paymentStatus || paymentResult?.status || 'paid',
    bookingStatus: booking?.status || 'confirmed',
    status: booking?.status || 'confirmed',
    paymentMethod: booking?.paymentMethod || 'demo-card',
    paymentId: booking?.paymentId || paymentResult?.paymentId || '',
    createdAt: booking?.createdAt || new Date().toISOString(),
    source,
  };
};
