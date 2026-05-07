import {
  formatCurrency,
  formatDateLabel,
  getPricingAdjustmentSummary,
} from '../../utils/bookingUi.js';

const variantClassMap = {
  light: 'border border-stone-200 bg-white text-stone-900',
  dark: 'border border-white/12 bg-white/[0.05] text-white',
};

const mutedClassMap = {
  light: 'text-stone-600',
  dark: 'text-white/72',
};

function DetailRow({ label, value, variant = 'light', emphasize = false }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className={mutedClassMap[variant]}>{label}</span>
      <span className={emphasize ? 'font-semibold' : ''}>{value}</span>
    </div>
  );
}

export default function PricingBreakdownCard({
  title = 'Pricing Breakdown',
  variant = 'light',
  nightCount,
  basePricePerNight,
  basePrice,
  totalPrice,
  pricingBreakdown,
}) {
  if (!nightCount || !pricingBreakdown) {
    return null;
  }

  const adjustments = getPricingAdjustmentSummary(pricingBreakdown);
  const cardClassName = variantClassMap[variant] || variantClassMap.light;
  const itemBorderClassName =
    variant === 'dark' ? 'border-white/10 bg-black/10' : 'border-stone-200 bg-stone-50';

  return (
    <div className={`rounded-[1rem] p-5 sm:p-6 ${cardClassName}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b8844e]">{title}</p>
          <p className={`mt-2 text-sm ${mutedClassMap[variant]}`}>
            {nightCount} night{nightCount === 1 ? '' : 's'} priced from the live front-end stay preview.
          </p>
        </div>
        <div className="text-right">
          <p className={`text-sm ${mutedClassMap[variant]}`}>Total</p>
          <p className="text-2xl font-semibold">{formatCurrency(totalPrice)}</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm">
        <DetailRow
          label="Base nightly rate"
          value={formatCurrency(basePricePerNight)}
          variant={variant}
        />
        <DetailRow
          label="Base stay subtotal"
          value={formatCurrency(basePrice)}
          variant={variant}
        />
        <DetailRow
          label="Weekend nights"
          value={String(adjustments.weekendNights)}
          variant={variant}
        />
        <DetailRow
          label="Total adjustments"
          value={formatCurrency(adjustments.totalAdjustments)}
          variant={variant}
          emphasize
        />
      </div>

      {adjustments.seasonalAdjustments.length ? (
        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c69a65]">
            Seasonal Adjustments
          </p>
          <div className="mt-3 space-y-2">
            {adjustments.seasonalAdjustments.map((adjustment) => (
              <div
                key={`${adjustment.label}-${adjustment.startDate}-${adjustment.endDate}`}
                className={`rounded-[0.85rem] border px-4 py-3 text-sm ${itemBorderClassName}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-medium">{adjustment.label}</span>
                  <span>{formatCurrency(adjustment.subtotal)}</span>
                </div>
                <p className={`mt-1 ${mutedClassMap[variant]}`}>
                  {formatDateLabel(adjustment.startDate)} to {formatDateLabel(adjustment.endDate)} |{' '}
                  {adjustment.nights} night{adjustment.nights === 1 ? '' : 's'} | multiplier{' '}
                  {adjustment.priceMultiplier}x
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {pricingBreakdown.nights?.length ? (
        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c69a65]">
            Nightly Breakdown
          </p>
          <div className="mt-3 space-y-2">
            {pricingBreakdown.nights.map((night) => (
              <div
                key={night.date}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-[0.85rem] border px-4 py-3 text-sm ${itemBorderClassName}`}
              >
                <div>
                  <p className="font-medium">{formatDateLabel(night.date)}</p>
                  <p className={mutedClassMap[variant]}>
                    {night.tags?.length ? night.tags.join(' | ') : 'Standard nightly rate'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(night.finalPrice)}</p>
                  <p className={mutedClassMap[variant]}>Base {formatCurrency(night.basePrice)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
