import { Link } from 'react-router-dom';

import { FALLBACK_BLOG_IMAGE, featuredBlogPosts } from '../../blogPosts.js';

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#c0915e]">
      <span className="h-px w-10 bg-[#d2b08a]" />
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#d2b08a] text-[0.5rem] leading-none">
        o
      </span>
      <span className="font-display text-[1.05rem]">{children}</span>
    </div>
  );
}

function MetaArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </svg>
  );
}

function BuildingSketch() {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full text-[#e5ddd1]"
      aria-hidden="true"
    >
      <path d="M40 186h286" />
      <path d="M81 181v-73l85-23 97 27v69" />
      <path d="M62 182v-51l20-10v61" />
      <path d="M262 182v-53l21 8v45" />
      <path d="M118 176v-50h31v50" />
      <path d="M170 176v-42h28v42" />
      <path d="M215 176v-34h22v34" />
      <path d="m81 108 85 23 97-19" />
      <path d="M100 100 181 71l81 22" />
      <path d="m127 90 57-29 53 14" />
      <path d="M200 78v-21l19 5v20" />
      <path d="M112 132h36" />
      <path d="M112 145h36" />
      <path d="M165 142h38" />
      <path d="M165 154h38" />
      <path d="M213 149h26" />
      <path d="M213 160h26" />
      <path d="M53 182h30" />
      <path d="M282 182h32" />
      <path d="M97 85 82 67l91-22 91 27-19 18" />
      <path d="M71 109 42 98" />
      <path d="M275 111 314 95" />
    </svg>
  );
}

function NewsCard({ slug, title, date, category, image }) {
  return (
    <article className="group flex h-full flex-col rounded-[0.9rem] border border-[#efe6db] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_rgba(184,132,78,0.12)]">
      <div className="overflow-hidden rounded-t-[0.9rem]">
        <img
          src={image}
          alt={title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_BLOG_IMAGE;
          }}
          className="h-[9.5rem] w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.06] sm:h-[10.5rem]"
        />
      </div>

      <div className="relative mx-4 -mt-6 rounded-[0.75rem] border border-[#efe5d9] bg-white px-4 py-3 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
        <div className="flex flex-wrap items-center gap-2 text-[0.76rem] text-stone-500">
          <span className="text-[#b8844e]">
            <MetaArrow />
          </span>
          <span>{date}</span>
          <span className="text-[#c79a66]">*</span>
          <span>{category}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
        <h3 className="text-[1.55rem] leading-[1.28] text-stone-950">{title}</h3>

        <Link
          to="/blog-details"
          state={{ slug }}
          className="mt-6 inline-flex w-fit items-center justify-center rounded-[0.3rem] border border-[#d6b38d] px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[#9e6b36] transition duration-300 hover:bg-[#b8844e] hover:text-white"
        >
          View More
        </Link>
      </div>
    </article>
  );
}

export default function AboutLatestNewsSection({ posts = featuredBlogPosts }) {
  return (
    <section
      id="about-news"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fdfbf7_0%,#fbf8f3_100%)] py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute right-0 bottom-3 hidden h-44 w-80 opacity-90 lg:block">
        <BuildingSketch />
      </div>
      <div className="pointer-events-none absolute right-[31%] bottom-10 hidden h-7 w-7 rounded-full bg-[#e6d8c7] lg:block">
        <div className="absolute inset-[0.38rem] rounded-full bg-[#bc8750]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[38rem]">
            <SectionEyebrow>News & Blog</SectionEyebrow>
            <h2 className="mt-4 text-[2.9rem] leading-[1.08] tracking-[-0.04em] text-stone-950 sm:text-[3.4rem]">
              Our Latest News Feed
            </h2>
          </div>

          <Link
            to="/blog-grid"
            className="inline-flex w-fit items-center justify-center rounded-[0.3rem] bg-[#b8844e] px-7 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-[#a67343]"
          >
            View Details
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <NewsCard key={post.slug} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}
