import OptimizedImage from '../ui/OptimizedImage.jsx';

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#b8844e]">
      <span className="h-px w-12 bg-[#c7a073]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b18d] text-[0.5rem] leading-none">
        o
      </span>
      <span className="text-[0.95rem] font-medium uppercase tracking-[0.18em]">{children}</span>
    </div>
  );
}

function ServiceCard({ title, description, image }) {
  return (
    <article className="overflow-hidden rounded-[1rem] border border-[#eadfce] bg-white shadow-[0_20px_42px_rgba(15,23,42,0.05)]">
      <OptimizedImage
        alt={title}
        className="h-[16rem] w-full object-cover"
        responsiveWidths={[480, 720, 960, 1200]}
        sizes="(min-width: 1024px) 33vw, 100vw"
        src={image}
      />
      <div className="px-6 py-7">
        <h3 className="text-[2rem] leading-[1.08] text-stone-950">{title}</h3>
        <p className="mt-4 text-[1rem] leading-8 text-stone-600">{description}</p>
      </div>
    </article>
  );
}

export default function ServiceHighlightsSection({
  eyebrow = 'Hotel Services',
  title = 'Thoughtful Experiences For Every Stay',
  items = [],
}) {
  return (
    <section className="bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[42rem]">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2 className="mt-6 text-[3rem] leading-[1.08] tracking-[-0.03em] text-stone-950 sm:text-[3.6rem]">
            {title}
          </h2>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {items.map((item) => (
            <ServiceCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
