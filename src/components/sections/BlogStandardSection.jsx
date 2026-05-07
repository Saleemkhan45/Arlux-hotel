import { useState } from 'react';
import { Link } from 'react-router-dom';

import { FALLBACK_BLOG_IMAGE } from '../../blogPosts.js';

const PAGE_SIZE = 3;

const CATEGORY_GROUPS = [
  {
    label: 'Luxury Travel',
    categories: ['Tips & Tricks', 'Hospitality', 'Lifestyle'],
  },
  {
    label: 'Fine Dining',
    categories: ['Food & Enjoy', 'Fine Dining', 'Room Service'],
  },
  {
    label: 'Wellness Retreats',
    categories: ['Wellness', 'Resort Life'],
  },
  {
    label: 'Interior Design',
    categories: ['Interior'],
  },
  {
    label: 'Concierge Stories',
    categories: ['Concierge'],
  },
];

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

function BlogStandardCard({ post }) {
  return (
    <article className="rounded-[0.55rem] border border-[#ece2d4] bg-white p-5 shadow-[0_16px_30px_rgba(15,23,42,0.04)]">
      <div className="overflow-hidden rounded-[0.35rem]">
        <img
          src={post.image}
          alt={post.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_BLOG_IMAGE;
          }}
          className="h-[15rem] w-full object-cover sm:h-[18rem]"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[0.72rem] text-stone-500">
        <span className="text-[#b8844e]">
          <MetaArrow />
        </span>
        <span>{post.date}</span>
        <span className="text-[#c79a66]">*</span>
        <span>{post.category}</span>
      </div>

      <h3 className="mt-4 text-[2rem] leading-[1.16] text-stone-950 sm:text-[2.2rem]">
        {post.title}
      </h3>
      <p className="mt-4 text-[0.98rem] leading-7 text-stone-600">
        {post.excerpt}
      </p>

      <Link
        to="/blog-details"
        state={{ slug: post.slug }}
        className="mt-5 inline-flex items-center justify-center rounded-[0.2rem] bg-[#b8844e] px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-[#9f6e3d]"
      >
        View More
      </Link>
    </article>
  );
}

function SidebarSection({ title, children }) {
  return (
    <article className="rounded-[0.45rem] bg-[#f7f5f1] px-6 py-6 shadow-[0_14px_28px_rgba(15,23,42,0.03)]">
      <h3 className="text-[1.18rem] leading-none text-stone-950">{title}</h3>
      <div className="mt-5">{children}</div>
    </article>
  );
}

function CategoryItem({ label, count }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#e6ddd1] py-3 text-[0.82rem] text-stone-600 last:border-b-0 last:pb-0 first:pt-0">
      <span>{label}</span>
      <span>{String(count).padStart(2, '0')}</span>
    </div>
  );
}

function RecentPostItem({ post }) {
  return (
    <Link
      to="/blog-details"
      state={{ slug: post.slug }}
      className="flex items-center gap-3 rounded-[0.35rem] transition duration-300 hover:bg-white/70"
    >
      <div className="overflow-hidden rounded-[0.25rem]">
        <img
          src={post.image}
          alt={post.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_BLOG_IMAGE;
          }}
          className="h-16 w-20 object-cover"
        />
      </div>

      <div className="min-w-0">
        <h4 className="line-clamp-2 text-[0.82rem] leading-5 text-stone-900">
          {post.title}
        </h4>
        <p className="mt-1 text-[0.72rem] text-stone-500">{post.date}</p>
      </div>
    </Link>
  );
}

function TagChip({ label }) {
  return (
    <span className="inline-flex rounded-[0.2rem] border border-[#e4d7c7] bg-white px-3 py-2 text-[0.72rem] text-stone-500 transition duration-300 hover:border-[#d8bc98] hover:text-[#9e6b36]">
      {label}
    </span>
  );
}

function PaginationButton({ active = false, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-9 min-w-9 items-center justify-center rounded-[0.2rem] border px-3 text-[0.76rem] font-semibold transition duration-300 ${
        active
          ? 'border-[#b8844e] bg-[#b8844e] text-white'
          : 'border-[#ebdfd0] bg-white text-stone-500 hover:border-[#d3b08a] hover:text-[#9e6b36]'
      }`}
    >
      {children}
    </button>
  );
}

export default function BlogStandardSection({ posts = [] }) {
  const [activePage, setActivePage] = useState(1);

  const totalPages = Math.ceil(posts.length / PAGE_SIZE);
  const visiblePosts = posts.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE);
  const categorySummary = CATEGORY_GROUPS.map((group) => ({
    label: group.label,
    count: posts.filter((post) => group.categories.includes(post.category)).length,
  })).filter((item) => item.count > 0);
  const recentPosts = posts.slice(0, 3);
  const popularTags = Array.from(
    new Set(posts.flatMap((post) => post.tags))
  ).slice(0, 8);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.38fr)] lg:gap-8">
          <div>
            <div className="space-y-8">
              {visiblePosts.map((post) => (
                <BlogStandardCard key={post.slug} post={post} />
              ))}
            </div>

            {totalPages > 1 ? (
              <div className="mt-10 flex items-center justify-center gap-2">
                <PaginationButton
                  onClick={() => setActivePage((currentPage) => Math.max(1, currentPage - 1))}
                >
                  {'<'}
                </PaginationButton>

                {Array.from({ length: totalPages }, (_, index) => (
                  <PaginationButton
                    key={index + 1}
                    active={activePage === index + 1}
                    onClick={() => setActivePage(index + 1)}
                  >
                    {index + 1}
                  </PaginationButton>
                ))}

                <PaginationButton
                  onClick={() =>
                    setActivePage((currentPage) => Math.min(totalPages, currentPage + 1))
                  }
                >
                  {'>'}
                </PaginationButton>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32">
            <SidebarSection title="All Categories">
              <div className="space-y-0">
                {categorySummary.map((item) => (
                  <CategoryItem key={item.label} {...item} />
                ))}
              </div>
            </SidebarSection>

            <SidebarSection title="Recent Post">
              <div className="space-y-4">
                {recentPosts.map((post) => (
                  <RecentPostItem key={post.slug} post={post} />
                ))}
              </div>
            </SidebarSection>

            <SidebarSection title="Popular Tag">
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <TagChip key={tag} label={tag} />
                ))}
              </div>
            </SidebarSection>
          </aside>
        </div>
      </div>
    </section>
  );
}
