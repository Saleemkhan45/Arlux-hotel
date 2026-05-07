import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { FALLBACK_BLOG_IMAGE } from '../../blogPosts.js';

const PAGE_SIZE = 9;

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

function BlogGridCard({ post }) {
  return (
    <article className="group flex h-full flex-col rounded-[0.55rem] border border-[#efe5d9] bg-white shadow-[0_16px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_42px_rgba(184,132,78,0.12)]">
      <div className="overflow-hidden rounded-t-[0.55rem]">
        <img
          src={post.image}
          alt={post.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_BLOG_IMAGE;
          }}
          className="h-[11rem] w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.05]"
        />
      </div>

      <div className="relative mx-4 -mt-4 rounded-[0.3rem] border border-[#efe5d9] bg-white px-4 py-2.5 shadow-[0_12px_22px_rgba(15,23,42,0.05)]">
        <div className="flex flex-wrap items-center gap-2 text-[0.72rem] text-stone-500">
          <span className="text-[#b8844e]">
            <MetaArrow />
          </span>
          <span>{post.date}</span>
          <span className="text-[#c79a66]">*</span>
          <span>{post.category}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="text-[1.3rem] leading-[1.42] text-stone-950">{post.title}</h3>

        <Link
          to="/blog-details"
          state={{ slug: post.slug }}
          className="mt-5 inline-flex w-fit items-center justify-center rounded-[0.2rem] border border-[#d7b38c] px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#9e6b36] transition duration-300 hover:bg-[#b8844e] hover:text-white"
        >
          View More
        </Link>
      </div>
    </article>
  );
}

function PaginationButton({ active = false, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-9 min-w-9 items-center justify-center rounded-[0.2rem] border px-3 text-[0.78rem] font-semibold transition duration-300 ${
        active
          ? 'border-[#b8844e] bg-[#b8844e] text-white'
          : 'border-[#ebdfd0] bg-white text-stone-500 hover:border-[#d3b08a] hover:text-[#9e6b36]'
      }`}
    >
      {children}
    </button>
  );
}

export default function BlogGridSection({ posts = [] }) {
  const [activePage, setActivePage] = useState(1);

  const totalPages = Math.ceil(posts.length / PAGE_SIZE);
  const paginatedPosts = useMemo(() => {
    const startIndex = (activePage - 1) * PAGE_SIZE;

    return posts.slice(startIndex, startIndex + PAGE_SIZE);
  }, [activePage, posts]);

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute bottom-8 right-[5%] hidden h-44 w-72 opacity-60 lg:block">
        <div className="absolute bottom-0 right-0 h-36 w-20 border border-[#efe4d8]" />
        <div className="absolute bottom-3 right-8 h-28 w-36 border border-[#f1e8dd]" />
        <div className="absolute bottom-7 right-16 h-20 w-32 border border-[#ebdfd3]" />
      </div>

      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {paginatedPosts.map((post) => (
            <BlogGridCard key={post.slug} post={post} />
          ))}
        </div>

        {totalPages > 1 ? (
          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <PaginationButton
                key={index + 1}
                active={activePage === index + 1}
                onClick={() => setActivePage(index + 1)}
              >
                {index + 1}
              </PaginationButton>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
