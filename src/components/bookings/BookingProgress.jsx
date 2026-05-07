const BOOKING_STEPS = [
  {
    id: 1,
    title: 'Stay Details',
    subtitle: 'Room, guests, and dates',
  },
  {
    id: 2,
    title: 'Availability',
    subtitle: 'Confirm your stay',
  },
  {
    id: 3,
    title: 'Payment',
    subtitle: 'Secure demo checkout',
  },
  {
    id: 4,
    title: 'Confirmed',
    subtitle: 'Reservation complete',
  },
];

export default function BookingProgress({ currentStep = 1 }) {
  return (
    <div className="rounded-[1.1rem] border border-white/10 bg-white/[0.045] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c89a66]">
            Booking Journey
          </p>
          <p className="mt-2 text-sm text-white/64">
            Move from stay details to payment and confirmation with one smooth flow.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/62">
          Step {currentStep} of {BOOKING_STEPS.length}
        </div>
      </div>

      <ol className="mt-5 grid gap-3 lg:grid-cols-4">
        {BOOKING_STEPS.map((step) => {
          const isCurrent = currentStep === step.id;
          const isComplete = currentStep > step.id;
          const toneClassName = isComplete
            ? 'border-emerald-300/25 bg-emerald-500/10 text-emerald-100'
            : isCurrent
              ? 'border-[#d8b483]/45 bg-[#8d5a2b]/18 text-white shadow-[0_18px_34px_rgba(184,132,78,0.16)]'
              : 'border-white/10 bg-white/[0.03] text-white/60';

          return (
            <li
              key={step.id}
              className={`rounded-[1rem] border px-4 py-4 transition duration-300 ${toneClassName}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold ${
                    isComplete
                      ? 'border-emerald-300/30 bg-emerald-400/15 text-emerald-50'
                      : isCurrent
                        ? 'border-[#d9b27f]/55 bg-[#b8844e] text-white'
                        : 'border-white/10 bg-black/18 text-white/60'
                  }`}
                >
                  {step.id}
                </span>
                <div>
                  <p className="text-sm font-semibold">{step.title}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] opacity-80">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
