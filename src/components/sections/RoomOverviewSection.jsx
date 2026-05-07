import OptimizedImage from '../ui/OptimizedImage.jsx';

function AmenityBadge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#e4d3bf] bg-[#f8f3ed] px-4 py-2 text-sm font-medium text-stone-700">
      {children}
    </span>
  );
}

export default function RoomOverviewSection({
  category,
  title,
  description,
  image,
  pricePerNight,
  size,
  guests,
  amenities = [],
}) {
  return (
    <section className="bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="overflow-hidden rounded-[1rem] border border-[#eadfce] bg-white shadow-[0_26px_52px_rgba(15,23,42,0.06)]">
            <OptimizedImage
              alt={title}
              className="h-[24rem] w-full object-cover sm:h-[30rem]"
              responsiveWidths={[640, 960, 1280, 1600]}
              sizes="(min-width: 1024px) 50vw, 100vw"
              src={image}
            />
          </div>

          <div className="rounded-[1rem] border border-[#eadfce] bg-white px-7 py-8 shadow-[0_20px_42px_rgba(15,23,42,0.05)] sm:px-9 sm:py-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b8844e]">{category}</p>
            <h2 className="mt-4 text-[3rem] leading-[1.04] tracking-[-0.03em] text-stone-950">
              {title}
            </h2>
            <p className="mt-6 text-[1.02rem] leading-9 text-stone-600">{description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[0.8rem] bg-[#f7f1e8] px-4 py-4">
                <p className="text-sm uppercase tracking-[0.12em] text-[#b8844e]">Rate</p>
                <p className="mt-2 text-[1.2rem] text-stone-900">{pricePerNight}</p>
              </div>
              <div className="rounded-[0.8rem] bg-[#f7f1e8] px-4 py-4">
                <p className="text-sm uppercase tracking-[0.12em] text-[#b8844e]">Size</p>
                <p className="mt-2 text-[1.2rem] text-stone-900">{size}</p>
              </div>
              <div className="rounded-[0.8rem] bg-[#f7f1e8] px-4 py-4">
                <p className="text-sm uppercase tracking-[0.12em] text-[#b8844e]">Guests</p>
                <p className="mt-2 text-[1.2rem] text-stone-900">{guests}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {amenities.map((amenity) => (
                <AmenityBadge key={amenity}>{amenity}</AmenityBadge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
