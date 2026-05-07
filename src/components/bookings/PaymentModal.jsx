import { formatCurrency } from '../../utils/bookingUi.js';
import { buildReservationNotes, sanitizeCardNumber } from '../../utils/reservationFlow.js';

function CloseIcon() {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function LockIcon() {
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
      <rect x="4.5" y="11" width="15" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" />
    </svg>
  );
}

function CardBrandPill({ label }) {
  return (
    <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-white/72">
      {label}
    </span>
  );
}

function FieldError({ message }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-rose-200">{message}</p>;
}

function PaymentField({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-3 block text-sm font-medium uppercase tracking-[0.12em] text-white/80">
        {label}
      </span>
      {children}
      {hint ? <p className="mt-2 text-xs text-white/48">{hint}</p> : null}
    </label>
  );
}

function SummaryStat({ label, value }) {
  return (
    <div className="rounded-[0.85rem] border border-white/10 bg-white/[0.04] px-4 py-3">
      <p className="text-[0.68rem] uppercase tracking-[0.14em] text-white/46">{label}</p>
      <p className="mt-2 text-white">{value}</p>
    </div>
  );
}

export default function PaymentModal({
  isOpen,
  bookingForm,
  selectedRoom,
  preview,
  paymentForm,
  paymentErrors,
  paymentLoading,
  paymentFeedback,
  cardBrand,
  isSubmitDisabled,
  onClose,
  onSubmit,
  onFieldChange,
}) {
  if (!isOpen) {
    return null;
  }

  const nightCount = preview?.nightCount || 0;
  const totalAmount = preview?.totalPrice || 0;
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 12 }, (_, index) => String(currentYear + index));
  const reservationNotes = buildReservationNotes(bookingForm);
  const cardDigits = sanitizeCardNumber(paymentForm.cardNumber);
  const hasDemoCardNumber = cardDigits.length === 16;
  const isDemoPaymentReady =
    hasDemoCardNumber &&
    paymentForm.cardHolderName.trim() &&
    paymentForm.expiryMonth &&
    paymentForm.expiryYear &&
    paymentForm.cvv.trim() &&
    !isSubmitDisabled;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 px-4 py-8 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Payment details"
        className="offer-card-enter relative max-h-[92vh] w-full max-w-[1180px] overflow-auto rounded-[1.35rem] border border-white/12 bg-[#161513] shadow-[0_32px_80px_rgba(0,0,0,0.52)]"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={paymentLoading}
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/72 transition hover:bg-white/[0.1] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          aria-label="Close payment modal"
        >
          <CloseIcon />
        </button>

        <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="border-b border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(201,154,101,0.24),rgba(22,21,19,0.96)_60%)] px-6 py-8 sm:px-8 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d1ab74]">
                  Step 3 of 4
                </p>
                <h3 className="mt-4 text-[2.1rem] leading-tight text-white sm:text-[2.5rem]">
                  Secure your stay
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-500/10 px-4 py-2 text-xs uppercase tracking-[0.14em] text-emerald-100">
                <LockIcon />
                Secure payment
              </div>
            </div>

            <p className="mt-4 max-w-[28rem] text-sm leading-7 text-white/72">
              This is a premium demo checkout flow with real validation, polished loading states,
              and booking confirmation after successful payment.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <CardBrandPill label="Visa" />
              <CardBrandPill label="Mastercard" />
              <CardBrandPill label="Amex" />
              <CardBrandPill label={cardBrand} />
            </div>

            <div className="mt-8 rounded-[1rem] border border-white/10 bg-black/18 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#c89a66]">Selected Room</p>
                  <h4 className="mt-2 text-xl font-semibold text-white">
                    {selectedRoom?.name || 'Room'}
                  </h4>
                </div>
                <div className="rounded-[0.55rem] bg-[#b8844e] px-3 py-2 text-sm font-semibold text-white">
                  {formatCurrency(selectedRoom?.pricePerNight || 0)}/night
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <SummaryStat label="Guest" value={bookingForm.guestName || 'Guest name pending'} />
                <SummaryStat
                  label="Stay Dates"
                  value={`${bookingForm.checkInDate || 'Check-in'} to ${bookingForm.checkOutDate || 'Check-out'}`}
                />
                <SummaryStat
                  label="Guests"
                  value={`${bookingForm.adults} adult${Number(bookingForm.adults) === 1 ? '' : 's'} and ${bookingForm.children} child${Number(bookingForm.children) === 1 ? '' : 'ren'}`}
                />
                <SummaryStat
                  label="Arrival Notes"
                  value={reservationNotes || 'No special requests added'}
                />
              </div>

              <div className="mt-5 space-y-3 rounded-[0.95rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/78">
                <div className="flex items-center justify-between gap-4">
                  <span>Price per night</span>
                  <span>{formatCurrency(selectedRoom?.pricePerNight || 0)}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Number of nights</span>
                  <span>{nightCount}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Total guests</span>
                  <span>{Number(bookingForm.adults) + Number(bookingForm.children)}</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-base font-semibold text-white">
                  <span>Total amount</span>
                  <span>{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-8 sm:px-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c89a66]">
                  Payment Method
                </p>
                <h4 className="mt-2 text-2xl font-semibold text-white">Enter card details</h4>
              </div>
              <div className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-xs uppercase tracking-[0.12em] text-white/78">
                {cardBrand}
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <PaymentField label="Card Holder Name" hint="Use the full name printed on the card.">
                <input
                  type="text"
                  value={paymentForm.cardHolderName}
                  onChange={(event) => onFieldChange('cardHolderName', event.target.value)}
                  placeholder="Name printed on card"
                  className="w-full rounded-[0.95rem] border border-white/12 bg-white/[0.06] px-4 py-3.5 text-white outline-none transition placeholder:text-white/36 focus:border-[#c89a66] focus:bg-white/[0.09]"
                />
                <FieldError message={paymentErrors.cardHolderName} />
              </PaymentField>

              <PaymentField
                label="Card Number"
                hint="Use any 16-digit demo card number. No real payment will be charged."
              >
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={paymentForm.cardNumber}
                    onChange={(event) => onFieldChange('cardNumber', event.target.value)}
                    placeholder="1234 5678 9012 3456"
                    className="w-full rounded-[0.95rem] border border-white/12 bg-white/[0.06] px-4 py-3.5 pr-24 text-white outline-none transition placeholder:text-white/36 focus:border-[#c89a66] focus:bg-white/[0.09]"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs uppercase tracking-[0.14em] text-white/50">
                    {cardBrand}
                  </span>
                </div>
                <FieldError message={paymentErrors.cardNumber} />
              </PaymentField>

              {hasDemoCardNumber ? (
                <div
                  className={`rounded-[0.95rem] border px-4 py-4 text-sm leading-7 ${
                    isDemoPaymentReady
                      ? 'border-emerald-300/30 bg-emerald-500/10 text-emerald-50'
                      : 'border-amber-200/25 bg-amber-500/10 text-amber-50'
                  }`}
                >
                  {isDemoPaymentReady
                    ? 'Demo card accepted. Click Pay & Reserve to show "Your Room is Reserved" for your presentation.'
                    : 'Demo card detected. Complete the remaining fields and then click Pay & Reserve to show the reservation success message.'}
                </div>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,0.95fr)_minmax(0,0.7fr)]">
                <PaymentField label="Expiry Month">
                  <select
                    value={paymentForm.expiryMonth}
                    onChange={(event) => onFieldChange('expiryMonth', event.target.value)}
                    className="w-full rounded-[0.95rem] border border-white/12 bg-white/[0.06] px-4 py-3.5 text-white outline-none transition focus:border-[#c89a66] focus:bg-white/[0.09]"
                  >
                    <option value="" className="bg-[#171715] text-white">
                      MM
                    </option>
                    {Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0')).map(
                      (month) => (
                        <option key={month} value={month} className="bg-[#171715] text-white">
                          {month}
                        </option>
                      ),
                    )}
                  </select>
                  <FieldError message={paymentErrors.expiryMonth} />
                </PaymentField>

                <PaymentField label="Expiry Year">
                  <select
                    value={paymentForm.expiryYear}
                    onChange={(event) => onFieldChange('expiryYear', event.target.value)}
                    className="w-full rounded-[0.95rem] border border-white/12 bg-white/[0.06] px-4 py-3.5 text-white outline-none transition focus:border-[#c89a66] focus:bg-white/[0.09]"
                  >
                    <option value="" className="bg-[#171715] text-white">
                      YYYY
                    </option>
                    {yearOptions.map((year) => (
                      <option key={year} value={year} className="bg-[#171715] text-white">
                        {year}
                      </option>
                    ))}
                  </select>
                  <FieldError message={paymentErrors.expiryYear} />
                </PaymentField>

                <PaymentField label="CVV" hint="3 or 4 digits.">
                  <input
                    type="password"
                    inputMode="numeric"
                    value={paymentForm.cvv}
                    onChange={(event) => onFieldChange('cvv', event.target.value)}
                    placeholder="123"
                    className="w-full rounded-[0.95rem] border border-white/12 bg-white/[0.06] px-4 py-3.5 text-white outline-none transition placeholder:text-white/36 focus:border-[#c89a66] focus:bg-white/[0.09]"
                  />
                  <FieldError message={paymentErrors.cvv} />
                </PaymentField>
              </div>

              <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-7 text-white/68">
                Demo payment mode is active. This screen is safe to show your teacher because no
                real card charge happens, but the full reservation experience still works end to end.
              </div>

              {paymentFeedback ? (
                <div className="rounded-[0.9rem] border border-rose-300/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                  {paymentFeedback}
                </div>
              ) : null}

              <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={paymentLoading}
                  className="inline-flex h-[3.6rem] w-full items-center justify-center rounded-[0.35rem] border border-white/12 px-5 text-sm font-semibold uppercase tracking-[0.08em] text-white/84 transition hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitDisabled}
                  className="inline-flex h-[3.6rem] w-full items-center justify-center rounded-[0.35rem] bg-[#8d5a2b] px-5 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#a06a34] disabled:cursor-not-allowed disabled:bg-[#6f5339] disabled:text-white/60"
                >
                  {paymentLoading
                    ? 'Processing Payment...'
                    : `Pay & Reserve ${formatCurrency(totalAmount)}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
