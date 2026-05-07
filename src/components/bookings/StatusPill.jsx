import { formatStatusLabel } from '../../utils/bookingUi.js';

const bookingToneMap = {
  pending: 'bg-amber-100 text-amber-900 ring-amber-200',
  confirmed: 'bg-emerald-100 text-emerald-900 ring-emerald-200',
  cancelled: 'bg-rose-100 text-rose-900 ring-rose-200',
  completed: 'bg-slate-200 text-slate-900 ring-slate-300',
};

const paymentToneMap = {
  unpaid: 'bg-stone-200 text-stone-900 ring-stone-300',
  paid: 'bg-emerald-100 text-emerald-900 ring-emerald-200',
  failed: 'bg-rose-100 text-rose-900 ring-rose-200',
  refunded: 'bg-sky-100 text-sky-900 ring-sky-200',
};

function Pill({ children, className }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ring-1 ${className}`}
    >
      {children}
    </span>
  );
}

export function BookingStatusPill({ status }) {
  return (
    <Pill className={bookingToneMap[status] || 'bg-stone-200 text-stone-900 ring-stone-300'}>
      {formatStatusLabel(status)}
    </Pill>
  );
}

export function PaymentStatusPill({ status }) {
  return (
    <Pill className={paymentToneMap[status] || 'bg-stone-200 text-stone-900 ring-stone-300'}>
      {formatStatusLabel(status)}
    </Pill>
  );
}
