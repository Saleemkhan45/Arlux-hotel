import OptimizedImage from '../ui/OptimizedImage.jsx';

const MENU_CATEGORIES = [
  { label: 'Fast Food', icon: FastFoodIcon, active: true },
  { label: 'Fresh Pasta', icon: PastaIcon },
  { label: 'Chicken Pizza', icon: PizzaIcon },
  { label: 'Drink & Juice', icon: DrinkIcon },
];

const MENU_ITEMS = [
  {
    title: 'Chinese Pasta',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Egg And Cucumber',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Chicken Pizza',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Spatial Barger',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Chicken White Rice',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Chicken Noodles',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Chicken White Rice',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Grilled Chicken',
    description: "It's a Hotel Testament to our.",
    price: '$15.99',
    image:
      'https://images.unsplash.com/photo-1529692236671-f1de6e43e532?auto=format&fit=crop&w=400&q=80',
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

function BaseCategoryIcon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function FastFoodIcon() {
  return (
    <BaseCategoryIcon>
      <path d="M4.5 9h6.5v9H6a1.5 1.5 0 0 1-1.5-1.5V9Z" />
      <path d="M11 10.5h5.5a2 2 0 0 1 2 2V18H11" />
      <path d="M7 6h1" />
      <path d="M9 4.8h1" />
      <path d="M11 6h1" />
    </BaseCategoryIcon>
  );
}

function PastaIcon() {
  return (
    <BaseCategoryIcon>
      <path d="M5 15.5h14" />
      <path d="M7 15.5c0-2.8 2.2-5 5-5s5 2.2 5 5" />
      <path d="M10 9V6.5" />
      <path d="M12 8V5.5" />
      <path d="M14 9V6.5" />
    </BaseCategoryIcon>
  );
}

function PizzaIcon() {
  return (
    <BaseCategoryIcon>
      <path d="m5 6 14 6-7 8Z" />
      <circle cx="11" cy="11" r=".8" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12.8" r=".8" fill="currentColor" stroke="none" />
      <circle cx="12.3" cy="15.5" r=".8" fill="currentColor" stroke="none" />
    </BaseCategoryIcon>
  );
}

function DrinkIcon() {
  return (
    <BaseCategoryIcon>
      <path d="M4.5 7.5h8l-1 11h-6Z" />
      <path d="M8.5 7.5V5.5" />
      <path d="m11.5 5.5 2-2" />
      <path d="M16 9h3.5v9H16z" />
      <path d="M16 12.5h3.5" />
      <path d="M17.8 9V6.5" />
    </BaseCategoryIcon>
  );
}

function CategoryButton({ label, icon: Icon, active = false }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 text-[1rem] transition duration-300 ${
        active ? 'text-[#bc8750]' : 'text-stone-700 hover:text-[#bc8750]'
      }`}
    >
      <span className="text-current">
        <Icon />
      </span>
      <span>{label}</span>
    </button>
  );
}

function MenuItemCard({ title, description, price, image }) {
  return (
    <article className="flex items-center gap-4 rounded-[0.45rem] border border-[#f1e8de] bg-white px-3 py-3 shadow-[0_10px_22px_rgba(15,23,42,0.03)]">
      <OptimizedImage
        alt={title}
        className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
        responsiveWidths={[96, 192, 400]}
        sizes="(min-width: 640px) 3.5rem, 3rem"
        src={image}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[1.15rem] leading-none text-stone-950 sm:text-[1.35rem]">{title}</h3>
            <p className="mt-2 text-[0.78rem] leading-5 text-stone-500">{description}</p>
          </div>
          <span className="shrink-0 text-[0.9rem] text-stone-700">{price}</span>
        </div>
      </div>
    </article>
  );
}

export default function RestaurantMenuSection({
  items = MENU_ITEMS,
  categories = MENU_CATEGORIES,
}) {
  return (
    <section className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute right-[6%] top-1/2 hidden h-8 w-8 -translate-y-1/2 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionEyebrow>Foods</SectionEyebrow>
          <h2 className="mt-4 text-[2.9rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.35rem]">
            Arlux Foods Menu
          </h2>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {categories.map((category) => (
            <CategoryButton key={category.label} {...category} />
          ))}
        </div>

        <div className="mx-auto mt-8 h-px max-w-[820px] bg-[#e8dfd4]" />

        <div className="mx-auto mt-7 grid max-w-[820px] gap-4 lg:grid-cols-2">
          {items.map((item, index) => (
            <MenuItemCard key={`${item.title}-${index}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
