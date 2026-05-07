import { Link } from 'react-router-dom';

import { FALLBACK_BLOG_IMAGE, featuredBlogPosts } from '../../blogPosts.js';
import OptimizedImage from '../ui/OptimizedImage.jsx';

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#b8844e]">
      <svg
        viewBox="0 0 34 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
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
      <span className="font-display text-[1.02rem] uppercase tracking-[0.08em]">{children}</span>
    </div>
  );
}

function MetaIcon() {
  return (
    <span className="inline-flex items-center justify-center text-[#8d6540]">
      <svg
        viewBox="0 0 34 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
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

function BlueprintDecoration() {
  return (
    <svg
      viewBox="0 0 420 240"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M24 194h266" />
      <path d="M56 190V102l98-28 91 25v91" />
      <path d="M44 190v-56l12-4v60" />
      <path d="M244 190v-68l28 9v59" />
      <path d="M92 188v-48h42v48" />
      <path d="M146 188v-36h32v36" />
      <path d="m56 102 98 27 91-25" />
      <path d="M82 84 159 56l68 19" />
      <path d="m106 70 64-28 54 14" />
      <path d="M186 54V28l18 5v22" />
      <path d="M18 192c12-43 51-88 132-131" />
      <path d="M78 190c8-35 34-69 86-100" />
      <path d="M264 190c3-32 18-64 44-91" />
    </svg>
  );
}

function BlogCard({ slug, title, date, category, image }) {
  return (
    <article className="offer-card-enter group flex h-full flex-col overflow-hidden rounded-[0.95rem] border border-[#ece1d4] bg-white shadow-[0_20px_40px_rgba(15,23,42,0.05)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_52px_rgba(184,132,78,0.14)]">
      <div className="overflow-hidden rounded-t-[1.05rem]">
        <OptimizedImage
          alt={title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_BLOG_IMAGE;
          }}
          className="h-[16.2rem] w-full object-cover transition duration-[1600ms] ease-out group-hover:scale-[1.07] sm:h-[20rem] xl:h-[21rem]"
          responsiveWidths={[480, 720, 960, 1200]}
          sizes="(min-width: 1280px) 26rem, (min-width: 768px) 48vw, 100vw"
          src={image}
        />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute -top-3 left-2 z-0 h-9 w-1.5 rounded-b-full bg-[#1f1d1a] sm:hidden" />
        <div className="pointer-events-none absolute -top-3 right-2 z-0 h-9 w-1.5 rounded-b-full bg-[#1f1d1a] sm:hidden" />

        <div className="relative z-10 mx-3 -mt-6 rounded-[0.8rem] border border-[#efe5d9] bg-white px-4 py-3 shadow-[0_16px_28px_rgba(15,23,42,0.05)] sm:mx-5 sm:-mt-7 sm:rounded-[0.95rem]">
          <div className="flex flex-wrap items-center gap-2.5 text-[0.95rem] text-stone-500 sm:gap-3 sm:text-sm">
            <MetaIcon />
            <span>{date}</span>
            <span className="h-1 w-1 rounded-full bg-[#c79a66]" />
            <span className="text-[#8b633a]">{category}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-6 pt-4 sm:px-7 sm:pb-7 sm:pt-5">
        <h3 className="text-[1.08rem] leading-[1.45] text-stone-950 sm:text-[1.9rem] sm:leading-[1.2] xl:text-[2rem]">
          {title}
        </h3>

        <Link
          to="/blog-details"
          state={{ slug }}
          className="mt-5 inline-flex w-fit items-center justify-center rounded-[0.3rem] border border-[#d7b38c] px-6 py-3.5 text-[0.92rem] font-semibold uppercase tracking-[0.04em] text-[#9e6b36] transition duration-300 hover:bg-[#b8844e] hover:text-white sm:mt-7 sm:rounded-[0.45rem] sm:px-5 sm:py-3 sm:text-sm sm:tracking-[0.08em]"
        >
          View More
        </Link>
      </div>
    </article>
  );
}

export default function BlogSection({ posts = featuredBlogPosts, sectionId = 'blog' }) {
  return (
    <section
      id={sectionId}
      className="relative overflow-hidden bg-white py-16 sm:bg-[linear-gradient(180deg,#fdfbf7_0%,#fbf8f3_100%)] sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute bottom-0 right-0 h-[15rem] w-full text-[#f2ece3] opacity-90 sm:hidden">
        <BlueprintDecoration />
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[16rem] w-[26rem] opacity-70 xl:block">
        <div className="absolute bottom-2 right-6 h-28 w-44 border border-[#ece2d7]" />
        <div className="absolute bottom-7 right-14 h-24 w-56 border border-[#efe5db]" />
        <div className="absolute bottom-12 right-24 h-20 w-44 border border-[#eadfd2]" />
        <div className="absolute bottom-0 right-0 h-36 w-32 border border-[#f0e8de]" />
      </div>

      <div className="mx-auto max-w-[1320px] px-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[14.8rem] sm:max-w-[42rem]">
            <SectionEyebrow>News & Blog</SectionEyebrow>
            <h2 className="mt-5 text-[2.95rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.45rem]">
              Our Latest News Feed
            </h2>
          </div>

          <Link
            to="/blog-grid"
            className="inline-flex w-fit items-center justify-center rounded-[0.3rem] bg-[#8d5a2b] px-8 py-4 text-sm font-semibold uppercase tracking-[0.04em] text-white transition duration-300 hover:bg-[#a06a34] sm:rounded-[0.45rem] sm:px-7 sm:tracking-[0.08em]"
          >
            View Details
          </Link>
        </div>

        <div className="mt-11 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={`${post.date}-${post.title}`} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
