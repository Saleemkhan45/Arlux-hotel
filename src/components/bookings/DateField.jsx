import { useEffect, useMemo, useRef, useState } from 'react';

import { formatDateLabel } from '../../utils/bookingUi.js';
import { formatDateValue, toUtcDate } from '../../utils/reservationFlow.js';

const WEEKDAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function DefaultCalendarIcon() {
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

function ArrowIcon({ direction = 'left' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 ${direction === 'right' ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const dayFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const addDays = (date, dayOffset) => new Date(date.getTime() + dayOffset * 24 * 60 * 60 * 1000);
const addMonths = (date, monthOffset) =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + monthOffset, 1));
const startOfMonth = (date) => new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
const isSameDay = (left, right) =>
  Boolean(left && right) && formatDateValue(left) === formatDateValue(right);

const buildCalendarGrid = (viewDate) => {
  const monthStart = startOfMonth(viewDate);
  const leadingDays = monthStart.getUTCDay();
  const gridStart = addDays(monthStart, -leadingDays);

  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(gridStart, index);

    return {
      date,
      key: formatDateValue(date),
      inCurrentMonth: date.getUTCMonth() === viewDate.getUTCMonth(),
    };
  });
};

export default function DateField({
  label,
  value,
  onChange,
  minDateValue,
  maxDateValue,
  blockedDates = [],
  errorMessage,
  placeholder,
  disabled = false,
  fieldRef,
  icon,
}) {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const selectedDate = useMemo(() => toUtcDate(value), [value]);
  const minDate = useMemo(() => toUtcDate(minDateValue), [minDateValue]);
  const maxDate = useMemo(() => toUtcDate(maxDateValue), [maxDateValue]);
  const blockedDateSet = useMemo(
    () => new Set(blockedDates.map((dateValue) => formatDateValue(dateValue)).filter(Boolean)),
    [blockedDates],
  );
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(selectedDate || minDate || toUtcDate(new Date()) || new Date());

  useEffect(() => {
    if (selectedDate) {
      setViewDate(selectedDate);
    }
  }, [selectedDate]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const isDateDisabled = (date) => {
    const formattedDate = formatDateValue(date);

    if (!formattedDate) {
      return true;
    }

    if (minDate && date.getTime() < minDate.getTime()) {
      return true;
    }

    if (maxDate && date.getTime() > maxDate.getTime()) {
      return true;
    }

    return blockedDateSet.has(formattedDate);
  };

  const canNavigateToMonth = (monthDate) =>
    buildCalendarGrid(monthDate).some((entry) => entry.inCurrentMonth && !isDateDisabled(entry.date));

  const handleSelectDate = (date) => {
    if (disabled || isDateDisabled(date)) {
      return;
    }

    onChange(formatDateValue(date));
    setIsOpen(false);
  };

  const displayValue = selectedDate ? dayFormatter.format(selectedDate) : placeholder;
  const calendarGrid = buildCalendarGrid(viewDate);
  const previousMonth = addMonths(viewDate, -1);
  const nextMonth = addMonths(viewDate, 1);
  const canGoPrevious = canNavigateToMonth(previousMonth);
  const canGoNext = canNavigateToMonth(nextMonth);

  return (
    <div ref={containerRef} className="relative" data-booking-field={label}>
      <div ref={fieldRef}>
        <span className="mb-4 block text-[1rem] text-white">{label}</span>
        <div className="relative pb-3 text-white/95">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => {
              if (!disabled) {
                setIsOpen((current) => !current);
              }
            }}
            disabled={disabled}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            className="w-full bg-transparent pr-8 text-left text-[1rem] text-white outline-none disabled:cursor-not-allowed disabled:text-white/60"
          >
            <span className={selectedDate ? 'text-white' : 'text-white/70'}>{displayValue}</span>
          </button>
          <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-white/90">
            {icon || <DefaultCalendarIcon />}
          </span>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/28" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-px w-20 bg-[#b8844e]" />
        </div>
      </div>

      {errorMessage ? <p className="mt-3 text-sm text-rose-200">{errorMessage}</p> : null}

      {isOpen ? (
        <div
          role="dialog"
          aria-label={`${label} calendar`}
          className="booking-calendar-popover offer-card-enter absolute left-0 right-0 top-[calc(100%+0.85rem)] z-30 rounded-[1rem] border border-white/12 bg-[#161513] p-4 shadow-[0_28px_60px_rgba(0,0,0,0.42)]"
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setViewDate(previousMonth)}
              disabled={!canGoPrevious}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition hover:border-[#c89a66]/50 hover:text-[#f2d8b4] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Show previous month"
            >
              <ArrowIcon />
            </button>
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.16em] text-[#c89a66]">Calendar</p>
              <p className="mt-1 text-base font-medium text-white">{monthFormatter.format(viewDate)}</p>
            </div>
            <button
              type="button"
              onClick={() => setViewDate(nextMonth)}
              disabled={!canGoNext}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition hover:border-[#c89a66]/50 hover:text-[#f2d8b4] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Show next month"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.72rem] font-medium uppercase tracking-[0.14em] text-white/44">
            {WEEKDAY_LABELS.map((weekdayLabel) => (
              <span key={weekdayLabel} className="py-2">
                {weekdayLabel}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarGrid.map((entry) => {
              const disabledDate = isDateDisabled(entry.date);
              const selected = isSameDay(entry.date, selectedDate);

              return (
                <button
                  key={entry.key}
                  type="button"
                  onClick={() => handleSelectDate(entry.date)}
                  disabled={disabledDate}
                  className={`inline-flex h-11 items-center justify-center rounded-[0.85rem] text-sm transition ${
                    selected
                      ? 'border border-[#d7b27f] bg-[#b8844e] text-white shadow-[0_12px_28px_rgba(184,132,78,0.34)]'
                      : entry.inCurrentMonth
                        ? 'border border-transparent bg-white/[0.03] text-white hover:border-[#c89a66]/45 hover:bg-white/[0.07]'
                        : 'border border-transparent bg-transparent text-white/28'
                  } disabled:cursor-not-allowed disabled:text-white/18 disabled:hover:border-transparent disabled:hover:bg-transparent`}
                  aria-pressed={selected}
                  aria-label={formatDateLabel(entry.date)}
                >
                  {entry.date.getUTCDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[0.95rem] border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-white/62">
            <span>{selectedDate ? formatDateLabel(selectedDate) : 'No date selected yet'}</span>
            <span>Past dates are unavailable.</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
