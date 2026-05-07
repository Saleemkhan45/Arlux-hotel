import { useEffect, useMemo, useRef, useState } from 'react';

import BookingSuccessModal from '../bookings/BookingSuccessModal.jsx';
import DateField from '../bookings/DateField.jsx';
import PaymentModal from '../bookings/PaymentModal.jsx';
import PricingBreakdownCard from '../bookings/PricingBreakdownCard.jsx';
import ReservationConfirmationCard from '../bookings/ReservationConfirmationCard.jsx';
import SelectedRoomCard from '../bookings/SelectedRoomCard.jsx';
import {
  checkRoomAvailability,
  processDemoPayment,
  saveReservationBooking,
} from '../../services/bookingFlowService.js';
import { getErrorMessage, roomApi } from '../../services/api.js';
import {
  addUtcDays,
  calculateStayNights,
  calculateStayTotalPrice,
  detectCardBrand,
  formatCardNumber,
  getTodayInputValue,
  sanitizeCvv,
  validateBookingForm,
  validatePaymentForm,
} from '../../utils/reservationFlow.js';
import OptimizedImage from '../ui/OptimizedImage.jsx';

const BACKGROUND_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80';
const VIDEO_URL = 'https://youtu.be/cr2Rrl3vz9I?si=NVL93B8YsT46URDO';
const ADULT_GUEST_OPTION_COUNT = 7;
const CHILD_GUEST_OPTION_COUNT = 4;

const INITIAL_BOOKING_FORM = {
  roomId: '',
  guestName: '',
  guestEmail: '',
  guestPhone: '',
  checkInDate: '',
  checkOutDate: '',
  adults: '1',
  children: '2',
  specialRequests: '',
};

const INITIAL_AVAILABILITY_STATUS = {
  state: 'idle',
  message: '',
  result: null,
  preview: null,
  source: 'frontend',
};

const INITIAL_PAYMENT_FORM = {
  cardHolderName: '',
  cardNumber: '',
  expiryMonth: '',
  expiryYear: '',
  cvv: '',
};

const INITIAL_SECTION_FEEDBACK = {
  tone: '',
  message: '',
};

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#b8844e]">
      <span className="text-[#c89a66]">
        <svg
          viewBox="0 0 34 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-11"
          aria-hidden="true"
        >
          <path d="M2 7h30" />
          <path d="m2 7 3-3" />
          <path d="m2 7 3 3" />
          <path d="M12 4.6 9.5 7 12 9.4" />
        </svg>
      </span>
      <span className="text-[0.95rem] font-medium uppercase tracking-[0.08em]">{children}</span>
      <span className="scale-x-[-1] text-[#c89a66]">
        <svg
          viewBox="0 0 34 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-11"
          aria-hidden="true"
        >
          <path d="M2 7h30" />
          <path d="m2 7 3-3" />
          <path d="m2 7 3 3" />
          <path d="M12 4.6 9.5 7 12 9.4" />
        </svg>
      </span>
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="4" y="5" width="16" height="15" rx="1.5" />
      <path d="M8 3.5v3" />
      <path d="M16 3.5v3" />
      <path d="M4 9.5h16" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
      <path d="M8.5 6.8c0-.8.86-1.3 1.56-.88l8.3 5.2c.66.42.66 1.37 0 1.79l-8.3 5.2A1.03 1.03 0 0 1 8.5 17.2V6.8Z" />
    </svg>
  );
}

function BookingField({ label, icon, children, errorMessage, fieldRef }) {
  return (
    <label className="block" ref={fieldRef}>
      <span className="mb-4 block text-[1rem] text-white">{label}</span>
      <div className="relative pb-3 text-white/95">
        {children}
        {icon ? (
          <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-white/90">
            {icon}
          </span>
        ) : null}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/28" />
        <span className="pointer-events-none absolute bottom-0 left-0 h-px w-20 bg-[#b8844e]" />
      </div>
      {errorMessage ? <p className="mt-3 text-sm text-rose-200">{errorMessage}</p> : null}
    </label>
  );
}

function TextInput(props) {
  return (
    <input
      {...props}
      className="w-full bg-transparent pr-8 text-[1rem] text-white outline-none placeholder:text-white/70 disabled:cursor-not-allowed disabled:text-white/60"
    />
  );
}

function SelectField({ options, ...props }) {
  return (
    <select
      {...props}
      className="w-full appearance-none bg-transparent pr-8 text-[1rem] text-white outline-none disabled:cursor-not-allowed disabled:text-white/60"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} className="bg-[#1f1f1d] text-white">
          {option.label}
        </option>
      ))}
    </select>
  );
}

function TextAreaField(props) {
  return (
    <textarea
      {...props}
      className="min-h-[7rem] w-full resize-none bg-transparent pr-8 text-[1rem] text-white outline-none placeholder:text-white/70 disabled:cursor-not-allowed disabled:text-white/60"
    />
  );
}

function PlayButton({ href = VIDEO_URL }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Play video on YouTube"
      className="inline-flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full border border-white/95 bg-[#8d5a2b]/92 text-white shadow-[0_18px_36px_rgba(0,0,0,0.22)] transition duration-300 hover:scale-[1.03] hover:bg-[#a06a34] sm:h-20 sm:w-20"
    >
      <PlayIcon />
    </a>
  );
}

function StatusMessage({ message, tone }) {
  if (!message) {
    return null;
  }

  const toneClassName =
    tone === 'error'
      ? 'border border-rose-300/70 bg-rose-500/10 text-rose-100'
      : 'border border-emerald-300/40 bg-emerald-500/10 text-emerald-50';

  return <div className={`rounded-[0.45rem] px-4 py-3 text-sm ${toneClassName}`}>{message}</div>;
}

function ButtonHelperText({ message, tone = 'muted' }) {
  if (!message) {
    return null;
  }

  const toneClassName =
    tone === 'error' ? 'text-rose-200' : tone === 'success' ? 'text-emerald-100' : 'text-white/55';

  return <p className={`text-sm leading-6 ${toneClassName}`}>{message}</p>;
}

const toOptions = (count, formatter, startAtZero = false) =>
  Array.from({ length: count + (startAtZero ? 1 : 0) }, (_, index) => {
    const numericValue = startAtZero ? index : index + 1;

    return {
      value: String(numericValue),
      label: formatter(numericValue),
    };
  });

export default function BookingSearchSection({
  eyebrow = 'Getting A Seat',
  title = 'Locate And Reserve Your Seats',
  backgroundImage = BACKGROUND_IMAGE,
  sectionId = 'booking',
  layout = 'full',
}) {
  const confirmationCardRef = useRef(null);
  const fieldRefs = useRef({});
  const [rooms, setRooms] = useState([]);
  const [isLoadingRooms, setIsLoadingRooms] = useState(true);
  const [roomsError, setRoomsError] = useState('');
  const [bookingForm, setBookingForm] = useState(INITIAL_BOOKING_FORM);
  const [touchedFields, setTouchedFields] = useState({});
  const [showValidationErrors, setShowValidationErrors] = useState(false);
  const [availabilityStatus, setAvailabilityStatus] = useState(INITIAL_AVAILABILITY_STATUS);
  const [searchLoading, setSearchLoading] = useState(false);
  const [reserveEnabled, setReserveEnabled] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentForm, setPaymentForm] = useState(INITIAL_PAYMENT_FORM);
  const [paymentErrors, setPaymentErrors] = useState({});
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentFeedback, setPaymentFeedback] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [bookingSummary, setBookingSummary] = useState(null);
  const [sectionFeedback, setSectionFeedback] = useState(INITIAL_SECTION_FEEDBACK);

  useEffect(() => {
    let isMounted = true;

    const loadRooms = async () => {
      try {
        const response = await roomApi.getRooms({
          status: 'available',
          limit: 50,
        });

        if (!isMounted) {
          return;
        }

        const nextRooms = response.rooms || [];
        setRooms(nextRooms);
        setRoomsError('');
        setBookingForm((current) => ({
          ...current,
          roomId: current.roomId || nextRooms[0]?.id || '',
        }));
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setRoomsError(getErrorMessage(error, 'Unable to load rooms for booking right now.'));
      } finally {
        if (isMounted) {
          setIsLoadingRooms(false);
        }
      }
    };

    void loadRooms();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!showPaymentModal && !showSuccessModal) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showPaymentModal, showSuccessModal]);

  const selectedRoom = useMemo(
    () => rooms.find((room) => room.id === bookingForm.roomId) || null,
    [rooms, bookingForm.roomId],
  );
  const liveBookingErrors = useMemo(
    () => validateBookingForm({ bookingForm, selectedRoom }),
    [bookingForm, selectedRoom],
  );
  const paymentValidationSnapshot = useMemo(
    () => validatePaymentForm(paymentForm),
    [paymentForm],
  );
  const cardBrand = useMemo(
    () => detectCardBrand(paymentForm.cardNumber),
    [paymentForm.cardNumber],
  );

  const totalGuests = Number(bookingForm.adults || 0) + Number(bookingForm.children || 0);
  const liveNightCount = calculateStayNights(bookingForm.checkInDate, bookingForm.checkOutDate);
  const activePreview = availabilityStatus.preview;
  const estimatedTotal = calculateStayTotalPrice({
    preview: activePreview,
    room: selectedRoom,
    checkInDate: bookingForm.checkInDate,
    checkOutDate: bookingForm.checkOutDate,
  });
  const nightCount = activePreview?.nightCount || liveNightCount;
  const exceedsCapacity = Boolean(selectedRoom) && totalGuests > Number(selectedRoom.maxGuests || 0);
  const hasSelectedRoom = Boolean(selectedRoom && bookingForm.roomId);
  const hasRequiredFields = Boolean(
    hasSelectedRoom &&
      bookingForm.guestName.trim() &&
      bookingForm.guestEmail.trim() &&
      bookingForm.guestPhone.trim() &&
      bookingForm.checkInDate &&
      bookingForm.checkOutDate,
  );
  const hasValidDates = Boolean(
    bookingForm.checkInDate &&
      bookingForm.checkOutDate &&
      !liveBookingErrors.checkInDate &&
      !liveBookingErrors.checkOutDate,
  );
  const hasValidGuestDetails =
    !liveBookingErrors.guestName &&
    !liveBookingErrors.guestEmail &&
    !liveBookingErrors.guestPhone;
  const isFormDisabled =
    isLoadingRooms || Boolean(roomsError) || rooms.length === 0 || searchLoading || paymentLoading;
  const canSearch =
    hasRequiredFields &&
    hasValidDates &&
    hasValidGuestDetails &&
    !exceedsCapacity &&
    !isFormDisabled;
  const canReserve =
    canSearch &&
    reserveEnabled &&
    availabilityStatus.state === 'available' &&
    Boolean(activePreview) &&
    !searchLoading &&
    !paymentLoading;
  const isPaymentSubmitDisabled =
    paymentLoading ||
    Object.keys(paymentValidationSnapshot).length > 0 ||
    !paymentForm.cardHolderName.trim() ||
    !paymentForm.cardNumber.trim() ||
    !paymentForm.expiryMonth ||
    !paymentForm.expiryYear ||
    !paymentForm.cvv.trim();

  const adultOptions = toOptions(ADULT_GUEST_OPTION_COUNT, (value) =>
    String(value).padStart(2, '0'),
  );
  const childOptions = toOptions(
    CHILD_GUEST_OPTION_COUNT,
    (value) => String(value).padStart(2, '0'),
    true,
  );
  const todayValue = getTodayInputValue();
  const checkOutMinDate = bookingForm.checkInDate
    ? addUtcDays(bookingForm.checkInDate, 1)
    : addUtcDays(todayValue, 1);

  const searchHelperText = !hasSelectedRoom
    ? 'Select a room first'
    : exceedsCapacity
      ? 'Guest count exceeds room capacity'
      : !hasRequiredFields || !hasValidDates || !hasValidGuestDetails
        ? 'Please fill all required fields'
        : 'Search availability to continue';

  const reserveHelperText = !hasSelectedRoom
    ? 'Select a room first'
    : exceedsCapacity
      ? 'Guest count exceeds room capacity'
      : !hasRequiredFields || !hasValidDates || !hasValidGuestDetails
        ? 'Please fill all required fields'
        : availabilityStatus.state !== 'available'
          ? 'Search availability first'
          : '';

  const setFieldRef = (fieldName) => (node) => {
    if (node) {
      fieldRefs.current[fieldName] = node;
    }
  };

  const scrollToField = (fieldName) => {
    const fieldNode = fieldRefs.current[fieldName];

    if (!fieldNode) {
      return;
    }

    fieldNode.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });

    const focusTarget = fieldNode.querySelector('input, select, textarea, button');
    focusTarget?.focus({ preventScroll: true });
  };

  const scrollToFirstInvalidField = (validationErrors) => {
    const fieldOrder = [
      'roomId',
      'guestName',
      'guestEmail',
      'guestPhone',
      'checkInDate',
      'checkOutDate',
      'adults',
      'children',
    ];
    const firstField = fieldOrder.find((fieldName) => validationErrors[fieldName]);

    if (firstField) {
      scrollToField(firstField);
      return;
    }

    if (validationErrors.capacity) {
      scrollToField('adults');
    }
  };

  const resetAvailabilityState = () => {
    setAvailabilityStatus(INITIAL_AVAILABILITY_STATUS);
    setReserveEnabled(false);
  };

  const resetPaymentState = () => {
    setShowPaymentModal(false);
    setPaymentForm(INITIAL_PAYMENT_FORM);
    setPaymentErrors({});
    setPaymentLoading(false);
    setPaymentFeedback('');
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setBookingForm((current) => {
      const nextForm = {
        ...current,
        [name]: value,
      };

      if (
        name === 'checkInDate' &&
        current.checkOutDate &&
        current.checkOutDate < addUtcDays(value, 1)
      ) {
        nextForm.checkOutDate = '';
      }

      return nextForm;
    });
    setTouchedFields((current) => ({
      ...current,
      [name]: true,
    }));
    setSectionFeedback(INITIAL_SECTION_FEEDBACK);

    if (['roomId', 'checkInDate', 'checkOutDate', 'adults', 'children'].includes(name)) {
      resetAvailabilityState();
    }
  };

  const handleDateChange = (fieldName, value) => {
    setBookingForm((current) => {
      const nextForm = {
        ...current,
        [fieldName]: value,
      };

      if (
        fieldName === 'checkInDate' &&
        current.checkOutDate &&
        current.checkOutDate < addUtcDays(value, 1)
      ) {
        nextForm.checkOutDate = '';
      }

      return nextForm;
    });
    setTouchedFields((current) => ({
      ...current,
      [fieldName]: true,
    }));
    setSectionFeedback(INITIAL_SECTION_FEEDBACK);

    if (['checkInDate', 'checkOutDate'].includes(fieldName)) {
      resetAvailabilityState();
    }
  };

  const handleSearchNow = async () => {
    const validationErrors = validateBookingForm({ bookingForm, selectedRoom });

    setShowValidationErrors(true);
    setTouchedFields((current) => ({
      ...current,
      roomId: true,
      guestName: true,
      guestEmail: true,
      guestPhone: true,
      checkInDate: true,
      checkOutDate: true,
      adults: true,
      children: true,
    }));
    setSectionFeedback(INITIAL_SECTION_FEEDBACK);

    if (!canSearch || Object.keys(validationErrors).length > 0) {
      const helperMessage =
        validationErrors.capacity ||
        searchHelperText ||
        'Please complete your booking details before searching.';

      setAvailabilityStatus({
        ...INITIAL_AVAILABILITY_STATUS,
        state: 'error',
        message: helperMessage,
      });
      setSectionFeedback({
        tone: 'error',
        message: helperMessage,
      });
      setReserveEnabled(false);
      scrollToFirstInvalidField(validationErrors);
      return;
    }

    setSearchLoading(true);
    setAvailabilityStatus({
      ...INITIAL_AVAILABILITY_STATUS,
      state: 'loading',
      message: '',
    });

    try {
      const response = await checkRoomAvailability({
        roomId: bookingForm.roomId,
        checkInDate: bookingForm.checkInDate,
        checkOutDate: bookingForm.checkOutDate,
        selectedRoom,
      });

      setAvailabilityStatus({
        state: response.available ? 'available' : 'unavailable',
        message: response.message,
        result: response.result,
        preview: response.preview,
        source: response.source,
      });
      setReserveEnabled(response.available);
      setSectionFeedback({
        tone: response.available ? 'success' : 'error',
        message: response.message,
      });
    } catch (error) {
      const errorMessage = getErrorMessage(error, 'Unable to check room availability right now.');

      setAvailabilityStatus({
        ...INITIAL_AVAILABILITY_STATUS,
        state: 'error',
        message: errorMessage,
      });
      setSectionFeedback({
        tone: 'error',
        message: errorMessage,
      });
      setReserveEnabled(false);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleReserveNow = () => {
    const validationErrors = validateBookingForm({ bookingForm, selectedRoom });

    setShowValidationErrors(true);

    if (!canReserve || Object.keys(validationErrors).length > 0) {
      const blockMessage =
        validationErrors.capacity ||
        reserveHelperText ||
        (validationErrors.checkOutDate === 'Check-out must be after check-in.'
          ? 'Check-out must be after check-in'
          : 'Please complete required booking details');

      setSectionFeedback({
        tone: 'error',
        message: blockMessage,
      });
      scrollToFirstInvalidField(validationErrors);
      return;
    }

    setPaymentFeedback('');
    setPaymentErrors({});
    setShowPaymentModal(true);
  };

  const handlePaymentFieldChange = (fieldName, value) => {
    let nextValue = value;

    if (fieldName === 'cardNumber') {
      nextValue = formatCardNumber(value);
    }

    if (fieldName === 'cvv') {
      nextValue = sanitizeCvv(value);
    }

    const nextPaymentForm = {
      ...paymentForm,
      [fieldName]: nextValue,
    };

    setPaymentForm(nextPaymentForm);
    setPaymentFeedback('');

    if (Object.keys(paymentErrors).length > 0) {
      setPaymentErrors(validatePaymentForm(nextPaymentForm));
    }
  };

  const handlePaymentSubmit = async (event) => {
    event.preventDefault();

    const nextPaymentErrors = validatePaymentForm(paymentForm);
    setPaymentErrors(nextPaymentErrors);

    if (Object.keys(nextPaymentErrors).length > 0) {
      return;
    }

    setPaymentLoading(true);
    setPaymentFeedback('');

    try {
      const paymentResult = await processDemoPayment({
        amount: activePreview?.totalPrice || estimatedTotal || 0,
        cardBrand,
      });
      const reservationResult = await saveReservationBooking({
        bookingForm,
        selectedRoom,
        preview: activePreview,
        paymentResult,
      });

      setBookingSummary(reservationResult.bookingSummary);
      setPaymentSuccess(true);
      setShowPaymentModal(false);
      setShowSuccessModal(true);
      setSectionFeedback({
        tone: 'success',
        message:
          reservationResult.source === 'frontend'
            ? 'Demo payment approved. Your room is reserved and saved in this browser.'
            : 'Payment succeeded and your room is reserved successfully.',
      });
      setShowValidationErrors(false);
      setTouchedFields({});
      resetAvailabilityState();
      setBookingForm((current) => ({
        ...INITIAL_BOOKING_FORM,
        roomId: current.roomId || rooms[0]?.id || '',
      }));
      setPaymentForm(INITIAL_PAYMENT_FORM);
      setPaymentErrors({});
      setPaymentFeedback('');
    } catch (error) {
      setPaymentFeedback(
        getErrorMessage(
          error,
          'Payment was approved in demo mode, but we could not save the reservation.',
        ),
      );
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleClosePaymentModal = () => {
    if (paymentLoading) {
      return;
    }

    resetPaymentState();
  };

  const handleViewBooking = () => {
    setShowSuccessModal(false);
    window.setTimeout(() => {
      confirmationCardRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 120);
  };

  const handleBookAnotherRoom = () => {
    setShowSuccessModal(false);
    setPaymentSuccess(false);
    setBookingSummary(null);
    setSectionFeedback(INITIAL_SECTION_FEEDBACK);
    setShowValidationErrors(false);
    setTouchedFields({});
    resetAvailabilityState();
    setBookingForm((current) => ({
      ...INITIAL_BOOKING_FORM,
      roomId: current.roomId || rooms[0]?.id || '',
    }));

    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 120);
  };

  const visibleErrorFor = (fieldName) =>
    showValidationErrors || touchedFields[fieldName] ? liveBookingErrors[fieldName] : '';

  if (layout === 'compact') {
    return (
      <section
        id={sectionId}
        className="relative overflow-hidden bg-white pb-0 pt-7 sm:pt-7 lg:pt-7"
      >
        <div className="pointer-events-none absolute left-0 top-[4.3rem] hidden h-60 w-44 opacity-[0.18] lg:block">
          <div className="absolute left-8 top-14 h-20 w-20 border border-stone-300" />
          <div className="absolute left-5 top-28 h-11 w-11 rounded-full border border-stone-300" />
          <div className="absolute left-14 top-4 h-28 w-24 border border-stone-300" />
          <div className="absolute left-0 top-36 h-px w-36 rotate-[-7deg] bg-stone-300" />
        </div>

        <div className="mx-auto max-w-[1360px] px-0 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="relative z-20 mx-auto w-[min(calc(100%-1.5rem),864px)] overflow-visible rounded-[0.45rem] bg-[#1b1b1a] px-8 py-11 shadow-[0_30px_70px_rgba(0,0,0,0.18)] sm:px-12 sm:py-12 lg:px-[3.3rem] lg:py-[3.05rem]">
              <div className="text-center">
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <h2 className="mx-auto mt-4 max-w-[42rem] text-[2.35rem] font-normal leading-[1.12] tracking-[-0.03em] text-white sm:text-[2.8rem] lg:text-[2.35rem] xl:text-[2.7rem]">
                  {title}
                </h2>
              </div>

              <div className="mx-auto mt-10 max-w-[756px]">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                  <DateField
                    label="Check In"
                    value={bookingForm.checkInDate}
                    onChange={(value) => handleDateChange('checkInDate', value)}
                    minDateValue={todayValue}
                    errorMessage=""
                    placeholder="mm/dd/yyyy"
                    disabled={false}
                    fieldRef={setFieldRef('checkInDate')}
                    icon={<CalendarIcon />}
                  />

                  <DateField
                    label="Check Out"
                    value={bookingForm.checkOutDate}
                    onChange={(value) => handleDateChange('checkOutDate', value)}
                    minDateValue={checkOutMinDate}
                    errorMessage=""
                    placeholder="mm/dd/yyyy"
                    disabled={false}
                    fieldRef={setFieldRef('checkOutDate')}
                    icon={<CalendarIcon />}
                  />

                  <BookingField label="Adults" icon={<ChevronDownIcon />} fieldRef={setFieldRef('adults')}>
                    <SelectField
                      name="adults"
                      value={bookingForm.adults}
                      onChange={handleInputChange}
                      disabled={false}
                      options={adultOptions}
                    />
                  </BookingField>

                  <BookingField
                    label="Children"
                    icon={<ChevronDownIcon />}
                    fieldRef={setFieldRef('children')}
                  >
                    <SelectField
                      name="children"
                      value={bookingForm.children}
                      onChange={handleInputChange}
                      disabled={false}
                      options={childOptions}
                    />
                  </BookingField>
                </div>

                <button
                  type="button"
                  onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-5 inline-flex h-[2.3rem] w-full items-center justify-center rounded-[0.12rem] bg-[#b8844e] px-6 text-[0.76rem] font-semibold uppercase tracking-[0.02em] text-white transition duration-300 hover:bg-[#c28e57]"
                >
                  Search Now
                </button>
              </div>
            </div>

            <div className="relative -mt-[8.45rem] overflow-hidden sm:-mt-[8.5rem] lg:-mt-[8.45rem]">
              <div className="h-[28rem] w-full sm:h-[29rem] lg:h-[29.2rem]">
                <OptimizedImage
                  src={backgroundImage}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-center"
                  responsiveWidths={[640, 960, 1280, 1600]}
                  sizes="100vw"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,9,0.02),rgba(12,10,9,0.08)_55%,rgba(12,10,9,0.18))]" />
              <div className="absolute inset-0 flex items-center justify-center pt-[7.2rem]">
                <PlayButton />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        id={sectionId}
        className="relative overflow-hidden bg-white py-14 sm:bg-[#fbf8f3] sm:py-20 lg:py-24"
      >
        <div className="pointer-events-none absolute left-0 top-24 hidden h-48 w-36 opacity-20 lg:block">
          <div className="absolute left-4 top-8 h-16 w-16 border border-stone-300" />
          <div className="absolute left-0 top-16 h-10 w-10 rounded-full border border-stone-300" />
          <div className="absolute left-8 top-0 h-24 w-20 border border-stone-300" />
        </div>

        <div className="mx-auto max-w-[1360px] px-0 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="relative z-20 mx-1.5 overflow-hidden rounded-[0.8rem] bg-[#1f1f1d] px-7 py-8 shadow-[0_28px_60px_rgba(0,0,0,0.22)] sm:mx-auto sm:max-w-[1168px] sm:rounded-[1rem] sm:px-10 sm:py-12 lg:px-16 lg:py-16">
              <div className="text-center">
                <SectionEyebrow>{eyebrow}</SectionEyebrow>
                <h2 className="mx-auto mt-6 max-w-[18rem] text-[2.6rem] leading-[1.15] tracking-[-0.03em] text-white sm:max-w-[36rem] sm:text-[3.4rem] lg:text-[4rem]">
                  {title}
                </h2>
              </div>

              <div className="mt-10 sm:mt-12">
                <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
                  <BookingField
                    label="Room"
                    icon={<ChevronDownIcon />}
                    errorMessage={visibleErrorFor('roomId')}
                    fieldRef={setFieldRef('roomId')}
                  >
                    <SelectField
                      name="roomId"
                      value={bookingForm.roomId}
                      onChange={handleInputChange}
                      disabled={isFormDisabled}
                      options={
                        rooms.length > 0
                          ? rooms.map((room) => ({
                              value: room.id,
                              label: room.name,
                            }))
                          : [
                              {
                                value: '',
                                label: isLoadingRooms ? 'Loading rooms...' : 'No rooms available',
                              },
                            ]
                      }
                    />
                  </BookingField>

                  <BookingField
                    label="Guest Name"
                    icon={null}
                    errorMessage={visibleErrorFor('guestName')}
                    fieldRef={setFieldRef('guestName')}
                  >
                    <TextInput
                      type="text"
                      name="guestName"
                      value={bookingForm.guestName}
                      onChange={handleInputChange}
                      placeholder="Full name"
                      autoComplete="name"
                      disabled={isFormDisabled}
                    />
                  </BookingField>

                  <BookingField
                    label="Guest Email"
                    icon={null}
                    errorMessage={visibleErrorFor('guestEmail')}
                    fieldRef={setFieldRef('guestEmail')}
                  >
                    <TextInput
                      type="email"
                      name="guestEmail"
                      value={bookingForm.guestEmail}
                      onChange={handleInputChange}
                      placeholder="name@example.com"
                      autoComplete="email"
                      disabled={isFormDisabled}
                    />
                  </BookingField>

                  <BookingField
                    label="Guest Phone"
                    icon={null}
                    errorMessage={visibleErrorFor('guestPhone')}
                    fieldRef={setFieldRef('guestPhone')}
                  >
                    <TextInput
                      type="tel"
                      name="guestPhone"
                      value={bookingForm.guestPhone}
                      onChange={handleInputChange}
                      placeholder="+1 555 123 4567"
                      autoComplete="tel"
                      disabled={isFormDisabled}
                    />
                  </BookingField>

                  <DateField
                    label="Check In"
                    value={bookingForm.checkInDate}
                    onChange={(value) => handleDateChange('checkInDate', value)}
                    minDateValue={todayValue}
                    errorMessage={visibleErrorFor('checkInDate')}
                    placeholder="Select check-in date"
                    disabled={isFormDisabled}
                    fieldRef={setFieldRef('checkInDate')}
                    icon={<CalendarIcon />}
                  />

                  <DateField
                    label="Check Out"
                    value={bookingForm.checkOutDate}
                    onChange={(value) => handleDateChange('checkOutDate', value)}
                    minDateValue={checkOutMinDate}
                    errorMessage={visibleErrorFor('checkOutDate')}
                    placeholder="Select check-out date"
                    disabled={isFormDisabled}
                    fieldRef={setFieldRef('checkOutDate')}
                    icon={<CalendarIcon />}
                  />

                  <BookingField
                    label="Adults"
                    icon={<ChevronDownIcon />}
                    errorMessage={visibleErrorFor('adults')}
                    fieldRef={setFieldRef('adults')}
                  >
                    <SelectField
                      name="adults"
                      value={bookingForm.adults}
                      onChange={handleInputChange}
                      disabled={isFormDisabled}
                      options={adultOptions}
                    />
                  </BookingField>

                  <BookingField
                    label="Children"
                    icon={<ChevronDownIcon />}
                    errorMessage={visibleErrorFor('children')}
                    fieldRef={setFieldRef('children')}
                  >
                    <SelectField
                      name="children"
                      value={bookingForm.children}
                      onChange={handleInputChange}
                      disabled={isFormDisabled}
                      options={childOptions}
                    />
                  </BookingField>

                  <SelectedRoomCard
                    room={selectedRoom}
                    totalGuests={totalGuests}
                    nightCount={nightCount}
                    preview={activePreview}
                    estimatedTotal={estimatedTotal}
                    availabilityStatus={
                      availabilityStatus.state === 'available'
                        ? 'available'
                        : availabilityStatus.state === 'unavailable'
                          ? 'unavailable'
                          : 'idle'
                    }
                    capacityError={liveBookingErrors.capacity}
                    checkInDate={bookingForm.checkInDate}
                    checkOutDate={bookingForm.checkOutDate}
                    isCheckingAvailability={searchLoading}
                    needsAvailabilityRefresh={reserveEnabled && availabilityStatus.state === 'idle'}
                  />
                </div>

                <div className="mt-8 space-y-4">
                  {searchLoading ? (
                    <div className="rounded-[0.9rem] border border-white/12 bg-white/5 px-5 py-4 text-sm text-white/80">
                      Searching room availability and pricing...
                    </div>
                  ) : null}

                  {availabilityStatus.message ? (
                    <StatusMessage
                      message={availabilityStatus.message}
                      tone={availabilityStatus.state === 'available' ? 'success' : 'error'}
                    />
                  ) : null}

                  {activePreview ? (
                    <PricingBreakdownCard
                      title="Stay Price Preview"
                      variant="dark"
                      nightCount={activePreview.nightCount}
                      basePricePerNight={activePreview.basePricePerNight}
                      basePrice={activePreview.basePrice}
                      totalPrice={activePreview.totalPrice}
                      pricingBreakdown={activePreview.pricingBreakdown}
                    />
                  ) : (
                    <div className="rounded-[0.9rem] border border-white/12 bg-white/5 px-5 py-4 text-sm text-white/72">
                      Choose stay dates and search availability to preview nights, pricing, and
                      total stay amount.
                    </div>
                  )}

                  {exceedsCapacity ? (
                    <div className="rounded-[0.9rem] border border-rose-300/55 bg-rose-500/12 px-5 py-4 text-sm text-rose-100 shadow-[0_18px_32px_rgba(127,29,29,0.16)]">
                      {liveBookingErrors.capacity}
                    </div>
                  ) : null}
                </div>

                <div className="mt-8">
                  <BookingField
                    label="Special Requests"
                    icon={null}
                    errorMessage={visibleErrorFor('specialRequests')}
                    fieldRef={setFieldRef('specialRequests')}
                  >
                    <TextAreaField
                      name="specialRequests"
                      value={bookingForm.specialRequests}
                      onChange={handleInputChange}
                      placeholder="Airport pickup, late check-in, dietary preferences, or anything else..."
                      disabled={isFormDisabled}
                    />
                  </BookingField>
                </div>

                <div className="mt-8 space-y-3">
                  {roomsError ? <StatusMessage message={roomsError} tone="error" /> : null}
                  {sectionFeedback.message ? (
                    <StatusMessage message={sectionFeedback.message} tone={sectionFeedback.tone} />
                  ) : null}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
                  <div className="flex-1 space-y-2">
                    <button
                      type="button"
                      onClick={handleSearchNow}
                      disabled={!canSearch}
                      className="inline-flex h-[3.8rem] w-full items-center justify-center rounded-[0.2rem] border border-[#b8844e] bg-transparent px-6 text-[1rem] font-semibold uppercase tracking-[0.03em] text-[#f1d2ab] transition duration-300 hover:bg-[#8d5a2b]/14 disabled:cursor-not-allowed disabled:border-[#6f5339] disabled:text-white/45 sm:py-4"
                    >
                      {searchLoading ? 'Searching...' : 'Search Now'}
                    </button>
                    {!canSearch ? (
                      <ButtonHelperText
                        message={searchHelperText}
                        tone={exceedsCapacity ? 'error' : 'muted'}
                      />
                    ) : (
                      <ButtonHelperText
                        message="Availability must be checked before reservation."
                        tone="success"
                      />
                    )}
                  </div>

                  <div className="flex-1 space-y-2">
                    <button
                      type="button"
                      onClick={handleReserveNow}
                      disabled={!canReserve}
                      className={`inline-flex h-[3.8rem] w-full items-center justify-center rounded-[0.2rem] px-6 text-[1rem] font-semibold uppercase tracking-[0.03em] text-white transition duration-300 sm:py-4 ${
                        exceedsCapacity
                          ? 'bg-rose-500/75 hover:bg-rose-500/75 disabled:cursor-not-allowed disabled:bg-rose-500/45 disabled:text-rose-100/80'
                          : 'bg-[#8d5a2b] hover:bg-[#a06a34] disabled:cursor-not-allowed disabled:bg-[#6f5339] disabled:text-white/70'
                      }`}
                    >
                      Reserve Now
                    </button>
                    {!canReserve ? (
                      <ButtonHelperText
                        message={reserveHelperText}
                        tone={exceedsCapacity ? 'error' : 'muted'}
                      />
                    ) : (
                      <ButtonHelperText
                        message="Availability confirmed. Continue to payment."
                        tone="success"
                      />
                    )}
                  </div>
                </div>

                {paymentSuccess && bookingSummary ? (
                  <ReservationConfirmationCard
                    bookingSummary={bookingSummary}
                    cardRef={confirmationCardRef}
                  />
                ) : null}
              </div>
            </div>

            <div className="relative -mt-5 overflow-hidden rounded-b-[0.5rem] sm:-mt-14 lg:-mt-20">
              <div className="h-[18.5rem] w-full sm:h-[22rem] lg:h-[26rem]">
                <OptimizedImage
                  src={backgroundImage}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  responsiveWidths={[640, 960, 1280, 1600]}
                  sizes="100vw"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,9,0.08),rgba(12,10,9,0.12)_45%,rgba(12,10,9,0.24))]" />
              <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
                <PlayButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PaymentModal
        isOpen={showPaymentModal}
        bookingForm={bookingForm}
        selectedRoom={selectedRoom}
        preview={activePreview || { totalPrice: estimatedTotal, nightCount }}
        paymentForm={paymentForm}
        paymentErrors={paymentErrors}
        paymentLoading={paymentLoading}
        paymentFeedback={paymentFeedback}
        cardBrand={cardBrand}
        isSubmitDisabled={isPaymentSubmitDisabled}
        onClose={handleClosePaymentModal}
        onSubmit={handlePaymentSubmit}
        onFieldChange={handlePaymentFieldChange}
      />

      <BookingSuccessModal
        isOpen={showSuccessModal}
        bookingSummary={bookingSummary}
        onClose={() => setShowSuccessModal(false)}
        onViewBooking={handleViewBooking}
        onBookAnother={handleBookAnotherRoom}
      />
    </>
  );
}
