const RESTAURANT_GALLERY_ITEMS = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    alt: 'Artfully plated gourmet dish viewed from above',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    alt: 'Refined seafood plate being served in a restaurant',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Chef preparing food over an open flame',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Couple dining together in a luxury restaurant',
  },
  {
    id: 5,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
    alt: 'Premium plated entree on a white table setting',
  },
  {
    id: 6,
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Signature plated shrimp dish on a white plate',
  },
];

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center justify-center gap-3 text-[#c0915e]">
      <span className="h-px w-10 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="text-[0.9rem] font-medium uppercase tracking-[0.4em] text-[#c0915e]">
        {children}
      </span>
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="h-px w-10 bg-[#d2b08a]" />
    </div>
  );
}

function RestaurantGalleryCard({ image, alt }) {
  return (
    <a
      href="#restaurant-gallery"
      aria-label={`Open gallery preview for ${alt}`}
      className="group relative block overflow-hidden rounded-[0.35rem] bg-stone-950"
    >
      <img
        src={image}
        alt={alt}
        className="h-[11rem] w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.06] sm:h-[12rem] lg:h-[13rem]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.16)_55%,rgba(0,0,0,0.3))] opacity-0 transition duration-300 group-hover:opacity-100" />
    </a>
  );
}

export default function RestaurantGallerySection({ items = RESTAURANT_GALLERY_ITEMS }) {
  return (
    <section
      id="restaurant-gallery"
      className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute right-[6%] top-1/2 hidden h-8 w-8 -translate-y-1/2 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionEyebrow>Gallery</SectionEyebrow>
          <h2 className="mt-4 text-[2.9rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.35rem]">
            Our Restaurant Gallery
          </h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-[820px] gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {items.map((item) => (
            <RestaurantGalleryCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
