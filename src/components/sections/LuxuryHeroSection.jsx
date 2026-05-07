import OptimizedImage from '../ui/OptimizedImage.jsx';

const DEFAULT_HERO_IMAGE_MOBILE = '/images/hero-01-mobile.jpg';
const DEFAULT_HERO_IMAGE_TABLET = '/images/hero-01-optimized.jpg';
const DEFAULT_HERO_IMAGE_DESKTOP = '/images/hero-01.png';
const DEFAULT_HERO_IMAGE_SRC_SET = `${DEFAULT_HERO_IMAGE_MOBILE} 768w, ${DEFAULT_HERO_IMAGE_TABLET} 1536w`;
const DEFAULT_HERO_IMAGE_SIZES =
  '(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 50vw';
const HERO_MOBILE_FRAME_CLIP_PATH = 'polygon(0 100%, 76% 13%, 100% 24%, 100% 100%)';
const HERO_MOBILE_IMAGE_CLIP_PATH = 'polygon(5% 100%, 76% 18%, 100% 29%, 100% 100%)';
const HERO_FRAME_CLIP_PATH = 'polygon(0 104%, 82% 0, 104% 8%, 104% 104%)';
const HERO_IMAGE_CLIP_PATH = 'polygon(6% 104%, 82% 7%, 104% 16%, 104% 104%)';
const DEFAULT_HERO_TITLE = 'Experience A Luxurious Hotel Stay Comfort And Style';
const DEFAULT_HERO_TITLE_LINES = ['Experience A Luxurious', 'Hotel Stay Comfort And Style'];
const HERO_MOBILE_IMAGE_CLASSNAME =
  'absolute inset-[-2%] h-[104%] w-[104%] max-w-none object-cover object-[72%_center] transition duration-[1600ms] ease-out group-hover:scale-[1.04]';
const HERO_DESKTOP_IMAGE_CLASSNAME =
  'absolute inset-[-2%] h-[104%] w-[104%] max-w-none object-cover object-[78%_center] transition duration-[1600ms] ease-out group-hover:scale-[1.04]';

function HeroButton({ href, children, primary = false }) {
  return (
    <a
      href={href}
      className={`inline-flex h-[3.35rem] min-w-[10rem] items-center justify-center rounded-[0.18rem] border px-6 text-[0.9rem] font-semibold uppercase tracking-[0.03em] transition duration-300 sm:h-[3.6rem] sm:min-w-[12.1rem] sm:px-9 sm:text-[0.94rem] sm:tracking-[0.04em] ${
        primary
          ? 'border-[#b8844e] bg-[#b8844e] text-white hover:border-[#c89560] hover:bg-[#c89560]'
          : 'border-[#4a3a28] bg-transparent text-white hover:border-[#b8844e] hover:bg-[#b8844e]/10'
      }`}
    >
      {children}
    </a>
  );
}

function SubtitleMark() {
  return (
    <span className="inline-flex items-center gap-4 text-[#b8844e]">
      <svg
        viewBox="0 0 34 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-11"
        aria-hidden="true"
      >
        <path d="M2 7h30" />
        <path d="m2 7 3-3" />
        <path d="m2 7 3 3" />
        <path d="M12 4.6 9.5 7 12 9.4" />
      </svg>
    </span>
  );
}

export default function LuxuryHeroSection({
  eyebrow = 'Welcome To Our Hotel',
  title = DEFAULT_HERO_TITLE,
  titleLines = DEFAULT_HERO_TITLE_LINES,
  description = 'Indulge in a luxurious hotel stay where comfort meets style, offering world-class amenities, elegant design, and exceptional personalized service.',
  primaryAction = { label: 'Discover Room', href: '#rooms' },
  secondaryAction = { label: 'Book Now', href: '#booking' },
  desktopImageUrl = DEFAULT_HERO_IMAGE_DESKTOP,
  mobileImageUrl = DEFAULT_HERO_IMAGE_MOBILE,
  mobileImageSrcSet = DEFAULT_HERO_IMAGE_SRC_SET,
  mobileImageSizes = DEFAULT_HERO_IMAGE_SIZES,
  imageAlt = 'Luxury hotel room with elegant interior design',
}) {
  return (
    <section id="home" className="relative overflow-hidden border-y border-white/10 bg-[#141414]">
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[28rem] opacity-[0.18] lg:block">
        <div className="h-full w-full bg-[repeating-linear-gradient(150deg,transparent_0,transparent_13px,rgba(184,132,78,0.18)_13px,rgba(184,132,78,0.18)_15px)]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(184,132,78,0.08),transparent_26%)]" />

      <div className="mx-auto max-w-[1360px]">
        <div className="flex min-h-[calc(100vh-72px)] flex-col lg:grid lg:min-h-[calc(100vh-138px)] lg:grid-cols-[60%_40%]">
          <div className="relative z-10 flex items-start px-7 pb-6 pt-[3.35rem] sm:items-center sm:px-6 sm:py-20 lg:px-9 lg:py-20">
            <div className="max-w-[47rem]">
              <div className="inline-flex items-center gap-3 sm:gap-4">
                <SubtitleMark />
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.06em] text-[#b8844e] sm:text-[0.92rem] sm:tracking-[0.08em]">
                  {eyebrow}
                </p>
              </div>

              <h1 className="mt-5 max-w-[19rem] text-[2.45rem] font-normal leading-[0.96] tracking-[-0.03em] text-white sm:mt-6 sm:max-w-[31rem] sm:text-[4rem] lg:max-w-[47rem] lg:text-[3.45rem] xl:text-[3.6rem]">
                {titleLines?.length
                  ? titleLines.map((line) => (
                      <span key={line} className="block lg:whitespace-nowrap">
                        {line}
                      </span>
                    ))
                  : title}
              </h1>

              <p className="mt-7 max-w-[18rem] text-[0.98rem] leading-[1.95rem] text-[#b4b4b4] sm:mt-8 sm:max-w-[38rem] sm:text-[1.04rem] sm:leading-8 lg:text-[1.08rem] lg:leading-[2.15rem]">
                {description}
              </p>

              <div className="mt-7 flex flex-col gap-[0.95rem] sm:mt-10 sm:flex-row sm:flex-wrap lg:mt-12">
                <HeroButton href={primaryAction.href} primary>
                  {primaryAction.label}
                </HeroButton>
                <HeroButton href={secondaryAction.href}>{secondaryAction.label}</HeroButton>
              </div>
            </div>
          </div>

          <div className="relative px-0 pb-0 sm:px-6 sm:pb-12 lg:px-0 lg:pb-0">
            <div className="group relative ml-auto mt-4 h-[11rem] w-[20.8rem] max-w-full overflow-hidden sm:mx-auto sm:h-[14.5rem] sm:max-w-[27rem] lg:hidden">
              <div
                className="absolute inset-0 bg-[#1b1b1a]"
                style={{
                  clipPath: HERO_MOBILE_FRAME_CLIP_PATH,
                }}
              />
              <div
                className="absolute inset-0 overflow-hidden bg-[#090909]"
                style={{
                  clipPath: HERO_MOBILE_IMAGE_CLIP_PATH,
                }}
              >
                <OptimizedImage
                  alt={imageAlt}
                  className={HERO_MOBILE_IMAGE_CLASSNAME}
                  priority
                  sizes="(max-width: 639px) 100vw, 27rem"
                  src={mobileImageUrl}
                  srcSet={mobileImageSrcSet}
                  width="1536"
                  height="830"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.14),rgba(0,0,0,0.03)_42%,rgba(0,0,0,0.22)_100%)]"
                style={{
                  clipPath: HERO_MOBILE_IMAGE_CLIP_PATH,
                }}
              />
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polyline
                  points="0,100 76,13 100,24"
                  fill="none"
                  stroke="#b8844e"
                  strokeWidth="1.1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            <div className="group relative mx-auto hidden h-[21rem] w-full max-w-[42rem] overflow-hidden sm:h-[26rem] lg:absolute lg:inset-y-0 lg:-left-[13rem] lg:right-0 lg:block lg:h-full lg:w-auto lg:max-w-none xl:-left-[14.5rem]">
              <div
                className="absolute inset-[-1px] bg-[#1b1b1a]"
                style={{
                  clipPath: HERO_FRAME_CLIP_PATH,
                }}
              />
              <div
                className="absolute inset-[-1px] overflow-hidden bg-[#090909]"
                style={{
                  clipPath: HERO_IMAGE_CLIP_PATH,
                }}
              >
                <OptimizedImage
                  alt={imageAlt}
                  className={HERO_DESKTOP_IMAGE_CLASSNAME}
                  priority
                  sizes={mobileImageSizes}
                  src={desktopImageUrl}
                  width="1536"
                  height="791"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-[-1px] bg-[linear-gradient(90deg,rgba(0,0,0,0.12),rgba(0,0,0,0.02)_40%,rgba(0,0,0,0.2)_100%)]"
                style={{
                  clipPath: HERO_IMAGE_CLIP_PATH,
                }}
              />
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polyline
                  points="0,101 82,0 101,8"
                  fill="none"
                  stroke="#b8844e"
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
