import {
  buildBookingReference,
  calculateStayNights,
  formatDateValue,
  toUtcDate,
} from '../utils/reservationFlow.js';

const BOOKING_STORAGE_KEY = 'arlux.frontend-bookings.v1';
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const WEEKEND_MULTIPLIER = 1.14;
const SEASONAL_RULES = [
  {
    label: 'Summer Escape',
    startMonthDay: '06-01',
    endMonthDay: '08-31',
    priceMultiplier: 1.08,
  },
  {
    label: 'Holiday Retreat',
    startMonthDay: '12-20',
    endMonthDay: '12-31',
    priceMultiplier: 1.12,
  },
  {
    label: 'New Year Arrival',
    startMonthDay: '01-01',
    endMonthDay: '01-05',
    priceMultiplier: 1.1,
  },
];

const FRONTEND_ROOMS = [
  {
    id: 'room-01',
    name: 'Oceanview Deluxe Room',
    pricePerNight: 269,
    maxGuests: 2,
    sizeSqFt: 1500,
    status: 'available',
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    id: 'room-02',
    name: 'Industry Experience Suite',
    pricePerNight: 289,
    maxGuests: 2,
    sizeSqFt: 1540,
    status: 'available',
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80&sat=-15&hue=12',
    ],
  },
  {
    id: 'room-03',
    name: 'Royal Family Room',
    pricePerNight: 329,
    maxGuests: 4,
    sizeSqFt: 1820,
    status: 'available',
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80',
    ],
  },
];

const hasWindow = () => typeof window !== 'undefined';
const cloneValue = (value) =>
  value === null || value === undefined ? value : JSON.parse(JSON.stringify(value));
const normalizeEmail = (value) => String(value || '').trim().toLowerCase();
const toMonthDay = (value) => {
  const date = toUtcDate(value);

  if (!date) {
    return '';
  }

  return `${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(
    date.getUTCDate(),
  ).padStart(2, '0')}`;
};

const isWithinMonthDayRange = (monthDay, startMonthDay, endMonthDay) =>
  startMonthDay <= endMonthDay
    ? monthDay >= startMonthDay && monthDay <= endMonthDay
    : monthDay >= startMonthDay || monthDay <= endMonthDay;

const getSeasonalRule = (date) => {
  const monthDay = toMonthDay(date);

  return (
    SEASONAL_RULES.find((rule) =>
      isWithinMonthDayRange(monthDay, rule.startMonthDay, rule.endMonthDay),
    ) || null
  );
};

const sortBookings = (bookings) =>
  [...bookings].sort(
    (left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
  );

const readBookings = () => {
  if (!hasWindow()) {
    return [];
  }

  try {
    const rawValue = window.localStorage.getItem(BOOKING_STORAGE_KEY);

    if (!rawValue) {
      return [];
    }

    const parsedValue = JSON.parse(rawValue);

    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
};

const writeBookings = (bookings) => {
  const sortedBookings = sortBookings(bookings);

  if (hasWindow()) {
    window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(sortedBookings));
  }

  return sortedBookings;
};

const getRoomById = (roomId) => FRONTEND_ROOMS.find((room) => room.id === roomId) || null;

const buildRoomSnapshot = (room) => ({
  id: room.id,
  name: room.name,
  pricePerNight: Number(room.pricePerNight) || 0,
  maxGuests: Number(room.maxGuests) || 0,
  image: room.images?.[0] || '',
});

const getBlockingBookings = (roomId, excludeBookingId = '') =>
  readBookings().filter(
    (booking) =>
      booking.roomId === roomId &&
      booking.id !== excludeBookingId &&
      booking.status !== 'cancelled',
  );

const datesOverlap = ({ startDate, endDate, otherStartDate, otherEndDate }) =>
  startDate.getTime() < otherEndDate.getTime() && endDate.getTime() > otherStartDate.getTime();

const createBookingId = () => `booking_${Math.random().toString(36).slice(2, 10)}`;
const createPaymentId = () => `pay_${Math.random().toString(36).slice(2, 10)}`;
const createSessionId = () => `demo_${Math.random().toString(36).slice(2, 10)}`;

export const getFrontendRooms = () => cloneValue(FRONTEND_ROOMS);

export const buildPricingPreview = ({ room, checkInDate, checkOutDate }) => {
  if (!room) {
    throw new Error('Selected room could not be found.');
  }

  const checkIn = toUtcDate(checkInDate);
  const checkOut = toUtcDate(checkOutDate);

  if (!checkIn || !checkOut) {
    throw new Error('Select valid stay dates before previewing pricing.');
  }

  const nightCount = calculateStayNights(checkInDate, checkOutDate);

  if (nightCount < 1) {
    throw new Error('Check-out must be after check-in.');
  }

  const basePricePerNight = Number(room.pricePerNight) || 0;
  const basePrice = basePricePerNight * nightCount;
  const seasonalSummaryMap = new Map();
  let weekendNights = 0;
  let totalPrice = 0;
  let totalAdjustments = 0;

  const nights = Array.from({ length: nightCount }, (_, index) => {
    const nightDate = new Date(checkIn.getTime() + index * DAY_IN_MS);
    const date = formatDateValue(nightDate);
    const seasonalRule = getSeasonalRule(nightDate);
    const tags = [];
    let appliedMultiplier = 1;

    if ([5, 6].includes(nightDate.getUTCDay())) {
      appliedMultiplier *= WEEKEND_MULTIPLIER;
      weekendNights += 1;
      tags.push('Weekend rate');
    }

    if (seasonalRule) {
      appliedMultiplier *= seasonalRule.priceMultiplier;
      tags.push(seasonalRule.label);
    }

    const finalPrice = Math.round(basePricePerNight * appliedMultiplier);
    const adjustmentAmount = finalPrice - basePricePerNight;
    totalPrice += finalPrice;
    totalAdjustments += adjustmentAmount;

    if (seasonalRule) {
      const summaryKey = `${seasonalRule.label}:${seasonalRule.startMonthDay}:${seasonalRule.endMonthDay}`;
      const currentSummary = seasonalSummaryMap.get(summaryKey) || {
        label: seasonalRule.label,
        startDate: date,
        endDate: date,
        nights: 0,
        subtotal: 0,
        priceMultiplier: seasonalRule.priceMultiplier,
      };

      currentSummary.endDate = date;
      currentSummary.nights += 1;
      currentSummary.subtotal += finalPrice;

      seasonalSummaryMap.set(summaryKey, currentSummary);
    }

    return {
      date,
      basePrice: basePricePerNight,
      appliedMultiplier: Number(appliedMultiplier.toFixed(2)),
      finalPrice,
      tags,
    };
  });

  return {
    roomId: room.id,
    checkInDate,
    checkOutDate,
    nightCount,
    basePricePerNight,
    basePrice,
    totalPrice,
    pricingBreakdown: {
      nights,
      weekendMultiplier: WEEKEND_MULTIPLIER,
      weekendNights,
      seasonalAdjustments: Array.from(seasonalSummaryMap.values()).map((item) => ({
        ...item,
        subtotal: Math.round(item.subtotal),
      })),
      totalAdjustments: Math.round(totalAdjustments),
    },
  };
};

export const listRoomsLocal = (params = {}) => {
  const statusFilter = params.status ? String(params.status) : '';
  const limitValue = Number(params.limit);
  const filteredRooms = getFrontendRooms().filter(
    (room) => !statusFilter || room.status === statusFilter,
  );
  const rooms =
    Number.isFinite(limitValue) && limitValue > 0
      ? filteredRooms.slice(0, limitValue)
      : filteredRooms;

  return {
    rooms,
    filters: {
      status: statusFilter || 'all',
    },
    pagination: {
      page: 1,
      limit: rooms.length,
      totalItems: rooms.length,
      totalPages: rooms.length > 0 ? 1 : 0,
    },
  };
};

export const getRoomAvailabilityLocal = (roomId, params = {}) => {
  const room = getRoomById(roomId);

  if (!room) {
    throw new Error('Selected room could not be found.');
  }

  const preview = buildPricingPreview({
    room,
    checkInDate: params.checkInDate,
    checkOutDate: params.checkOutDate,
  });
  const checkIn = toUtcDate(params.checkInDate);
  const checkOut = toUtcDate(params.checkOutDate);
  const conflicts = getBlockingBookings(roomId).filter((booking) =>
    datesOverlap({
      startDate: checkIn,
      endDate: checkOut,
      otherStartDate: toUtcDate(booking.checkInDate),
      otherEndDate: toUtcDate(booking.checkOutDate),
    }),
  );

  return {
    room: buildRoomSnapshot(room),
    available: conflicts.length === 0,
    conflicts: cloneValue(conflicts),
    pricingPreview: preview,
    checkInDate: params.checkInDate,
    checkOutDate: params.checkOutDate,
  };
};

export const getRoomPricingPreviewLocal = (roomId, params = {}) => {
  const room = getRoomById(roomId);

  if (!room) {
    throw new Error('Selected room could not be found.');
  }

  return {
    preview: buildPricingPreview({
      room,
      checkInDate: params.checkInDate,
      checkOutDate: params.checkOutDate,
    }),
  };
};

export const createBookingLocal = (payload, options = {}) => {
  const room = getRoomById(payload.roomId);

  if (!room) {
    throw new Error('Selected room could not be found.');
  }

  const preview =
    options.preview ||
    buildPricingPreview({
      room,
      checkInDate: payload.checkInDate,
      checkOutDate: payload.checkOutDate,
    });
  const existingConflicts = getBlockingBookings(room.id).filter((booking) =>
    datesOverlap({
      startDate: toUtcDate(payload.checkInDate),
      endDate: toUtcDate(payload.checkOutDate),
      otherStartDate: toUtcDate(booking.checkInDate),
      otherEndDate: toUtcDate(booking.checkOutDate),
    }),
  );

  if (existingConflicts.length > 0) {
    throw new Error('Selected room is no longer available for these dates.');
  }

  const bookingId = createBookingId();
  const paymentStatus = options.paymentResult?.status || 'unpaid';
  const bookingStatus = paymentStatus === 'paid' ? 'confirmed' : 'pending';
  const createdAt = new Date().toISOString();
  const booking = {
    id: bookingId,
    bookingId,
    bookingReference: buildBookingReference(bookingId),
    roomId: room.id,
    room: buildRoomSnapshot(room),
    guestName: String(payload.guestName || '').trim(),
    guestEmail: normalizeEmail(payload.guestEmail),
    guestPhone: String(payload.guestPhone || '').trim(),
    checkInDate: payload.checkInDate,
    checkOutDate: payload.checkOutDate,
    adults: Number(payload.adults) || 1,
    children: Number(payload.children) || 0,
    totalGuests: (Number(payload.adults) || 1) + (Number(payload.children) || 0),
    nightCount: preview.nightCount,
    basePrice: preview.basePrice,
    totalPrice: preview.totalPrice,
    pricingBreakdown: preview.pricingBreakdown,
    specialRequests: String(payload.specialRequests || '').trim(),
    status: bookingStatus,
    paymentStatus,
    paymentMethod: paymentStatus === 'paid' ? 'demo-card' : '',
    paymentId: options.paymentResult?.paymentId || '',
    createdAt,
    updatedAt: createdAt,
    source: 'frontend',
  };

  writeBookings([booking, ...readBookings()]);

  return {
    message:
      paymentStatus === 'paid'
        ? 'Reservation confirmed and saved locally.'
        : 'Reservation saved locally.',
    booking: cloneValue(booking),
    meta: {
      storage: 'local',
    },
  };
};

const paginateItems = (items, params = {}) => {
  const requestedPage = Math.max(1, Number(params.page) || 1);
  const requestedLimit = Math.max(1, Number(params.limit) || 20);
  const totalItems = items.length;
  const totalPages = totalItems > 0 ? Math.ceil(totalItems / requestedLimit) : 1;
  const page = Math.min(requestedPage, totalPages);
  const startIndex = (page - 1) * requestedLimit;

  return {
    items: items.slice(startIndex, startIndex + requestedLimit),
    pagination: {
      page,
      limit: requestedLimit,
      totalItems,
      totalPages,
    },
  };
};

export const listBookingsLocal = (params = {}) => {
  const bookings = sortBookings(readBookings());
  const { items, pagination } = paginateItems(bookings, params);

  return {
    bookings: cloneValue(items),
    filters: {
      storage: 'local',
    },
    pagination,
  };
};

export const getBookingByIdLocal = (bookingId) => {
  const booking = readBookings().find((item) => item.id === bookingId);

  if (!booking) {
    throw new Error('Booking could not be found in this browser.');
  }

  return {
    booking: cloneValue(booking),
  };
};

export const getPublicBookingByIdLocal = (bookingId, guestEmail) => {
  const booking = readBookings().find((item) => item.id === bookingId);

  if (!booking) {
    throw new Error('Booking could not be found in this browser.');
  }

  if (normalizeEmail(booking.guestEmail) !== normalizeEmail(guestEmail)) {
    throw new Error('Guest email does not match this booking.');
  }

  return {
    booking: cloneValue(booking),
  };
};

const updateBookingById = (bookingId, updateHandler) => {
  const bookings = readBookings();
  const bookingIndex = bookings.findIndex((item) => item.id === bookingId);

  if (bookingIndex === -1) {
    throw new Error('Booking could not be found in this browser.');
  }

  const nextBooking = updateHandler(bookings[bookingIndex]);
  const nextBookings = [...bookings];
  nextBookings[bookingIndex] = nextBooking;
  writeBookings(nextBookings);

  return cloneValue(nextBooking);
};

export const updateBookingStatusLocal = (bookingId, payload = {}) => {
  const updatedBooking = updateBookingById(bookingId, (booking) => ({
    ...booking,
    status: payload.status || booking.status,
    paymentStatus: payload.paymentStatus || booking.paymentStatus,
    updatedAt: new Date().toISOString(),
  }));

  return {
    message: 'Booking updated successfully.',
    booking: updatedBooking,
  };
};

export const cancelBookingLocal = (bookingId) => {
  const updatedBooking = updateBookingById(bookingId, (booking) => ({
    ...booking,
    status: 'cancelled',
    paymentStatus: booking.paymentStatus === 'paid' ? 'refunded' : booking.paymentStatus,
    updatedAt: new Date().toISOString(),
  }));

  return {
    message: 'Booking cancelled successfully.',
    booking: updatedBooking,
  };
};

export const createCheckoutSessionLocal = (bookingId, payload = {}) => {
  const updatedBooking = updateBookingById(bookingId, (booking) => {
    const providedGuestEmail = normalizeEmail(payload.guestEmail);

    if (providedGuestEmail && normalizeEmail(booking.guestEmail) !== providedGuestEmail) {
      throw new Error('Guest email does not match this booking.');
    }

    if (booking.status === 'cancelled') {
      throw new Error('Cancelled bookings cannot continue to payment.');
    }

    if (booking.paymentStatus === 'paid') {
      return booking;
    }

    return {
      ...booking,
      status: 'confirmed',
      paymentStatus: 'paid',
      paymentMethod: 'demo-card',
      paymentId: createPaymentId(),
      updatedAt: new Date().toISOString(),
    };
  });
  const sessionId = createSessionId();

  return {
    checkoutSession: {
      stripeCheckoutSessionId: sessionId,
      checkoutUrl: `/payments/success?session_id=${sessionId}`,
    },
    booking: updatedBooking,
  };
};
