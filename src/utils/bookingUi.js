export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

export const formatDateLabel = (value) => {
  if (!value) {
    return 'Not set';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid date';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
};

export const formatStatusLabel = (value) =>
  String(value || '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (match) => match.toUpperCase());

export const canCancelBooking = (booking) =>
  ['pending', 'confirmed'].includes(booking?.status);

export const canPayForBooking = (booking) =>
  ['pending', 'confirmed'].includes(booking?.status) &&
  !['paid', 'refunded'].includes(booking?.paymentStatus);

export const getPricingAdjustmentSummary = (pricingBreakdown) => ({
  weekendNights: pricingBreakdown?.weekendNights || 0,
  seasonalAdjustments: pricingBreakdown?.seasonalAdjustments || [],
  totalAdjustments: pricingBreakdown?.totalAdjustments || 0,
});
