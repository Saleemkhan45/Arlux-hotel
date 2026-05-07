import { Link } from 'react-router-dom';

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

function Breadcrumbs({ items = [], centered = false, light = false }) {
  if (!items.length) {
    return null;
  }

  const wrapperClassName = centered
    ? 'mt-8 flex flex-wrap items-center justify-center gap-3'
    : 'mt-8 flex flex-wrap items-center gap-3';
  const activeClassName = light ? 'text-white' : 'text-stone-900';
  const mutedClassName = light ? 'text-white/65' : 'text-stone-500';
  const linkClassName = light ? 'text-white/92 hover:text-[#f0c68b]' : 'text-stone-700 hover:text-[#b8844e]';

  return (
    <nav aria-label="Breadcrumb" className={wrapperClassName}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={`${item.label}-${index}`} className="inline-flex items-center gap-3 text-[0.98rem] font-medium">
            {item.to && !isLast ? (
              <Link to={item.to} className={linkClassName}>
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? activeClassName : mutedClassName}>{item.label}</span>
            )}

            {!isLast ? <span className="text-[#c79358]">/</span> : null}
          </div>
        );
      })}
    </nav>
  );
}

export default function PageHeroSection({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = 'center',
  breadcrumbs = [],
  variant = 'split',
}) {
  if (variant === 'immersive') {
    return (
      <section className="relative overflow-hidden bg-[#1d1c1a]">
        <div className="absolute inset-0">
          <OptimizedImage
            alt={imageAlt}
            className="h-full w-full object-cover"
            priority
            responsiveWidths={[640, 960, 1280, 1600]}
            sizes="100vw"
            src={image}
            style={{ objectPosition: imagePosition }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.62),rgba(17,17,17,0.76))]" />
        </div>

        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-[320px] items-center justify-center py-20 sm:min-h-[380px] sm:py-24 lg:min-h-[450px] lg:py-28">
            <div className="max-w-[44rem] text-center">
              {eyebrow ? (
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d3a56e]">
                  {eyebrow}
                </p>
              ) : null}

              <h1 className="mt-4 text-[3.3rem] leading-[1.02] tracking-[-0.04em] text-white sm:text-[4.4rem] lg:text-[5.15rem]">
                {title}
              </h1>

              {description ? (
                <p className="mx-auto mt-6 max-w-[34rem] text-[1.05rem] leading-8 text-stone-200">
                  {description}
                </p>
              ) : null}

              <Breadcrumbs items={breadcrumbs} centered light />
            </div>
          </div>
        </div>

        <div className="absolute bottom-[-4.3rem] left-1/2 h-[8.5rem] w-[122%] -translate-x-1/2 rounded-[50%] bg-[#f7f3ed]" />
        <div className="absolute bottom-[-6.2rem] left-1/2 h-[8rem] w-[114%] -translate-x-1/2 rounded-[50%] bg-[#f7f3ed]" />
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute left-0 top-0 h-[18rem] w-[26rem] opacity-40">
        <div className="absolute left-6 top-8 h-28 w-28 rotate-[24deg] border border-stone-200" />
        <div className="absolute left-16 top-16 h-20 w-20 rotate-[24deg] border border-stone-200" />
      </div>

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-16">
          <div className="max-w-[38rem]">
            {eyebrow ? <SectionEyebrow>{eyebrow}</SectionEyebrow> : null}
            <h1 className="mt-6 text-[3.05rem] leading-[1.04] tracking-[-0.04em] text-stone-950 sm:text-[3.8rem] lg:text-[4.6rem]">
              {title}
            </h1>
            {description ? (
              <p className="mt-7 max-w-[34rem] text-[1.05rem] leading-9 text-stone-600">
                {description}
              </p>
            ) : null}
            <Breadcrumbs items={breadcrumbs} />
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[1rem] border border-[#eadfce] bg-[#efe6da] shadow-[0_30px_60px_rgba(15,23,42,0.08)]">
              <OptimizedImage
                alt={imageAlt}
                className="h-[22rem] w-full object-cover sm:h-[26rem] lg:h-[31rem]"
                priority
                responsiveWidths={[640, 960, 1280, 1600]}
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={image}
                style={{ objectPosition: imagePosition }}
              />
            </div>

            <div className="absolute -bottom-6 left-6 rounded-[0.75rem] border border-white/60 bg-white/86 px-5 py-4 shadow-[0_16px_28px_rgba(15,23,42,0.08)] backdrop-blur-md">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#b8844e]">
                Arlux Signature
              </p>
              <p className="mt-1 text-base text-stone-700">Luxury crafted with warmth and detail</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
