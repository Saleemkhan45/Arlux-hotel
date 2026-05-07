import { useState } from 'react';
import { Link } from 'react-router-dom';

import { FALLBACK_BLOG_IMAGE } from '../../blogPosts.js';

const HIGHLIGHT_TITLES = [
  'Personalized Stay Over Standard Luxury',
  'Wellness-Centered Travel',
  'Experience-Driven Journeys',
];

const COMMENT_TEMPLATES = [
  {
    name: 'Admin',
    label: 'Administrator',
    date: 'April 18, 2026',
    accent: '#ba8853',
  },
  {
    name: 'Maya Mitchell',
    label: 'Frequent Guest',
    date: 'April 21, 2026',
    accent: '#324841',
  },
];

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

function ReplyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="m9 14-5-5 5-5" />
      <path d="M4 9h9a7 7 0 0 1 7 7v1" />
    </svg>
  );
}

function SidebarSection({ title, children }) {
  return (
    <article className="rounded-[0.45rem] border border-[#ece4da] bg-[#f8f6f2] px-6 py-6 shadow-[0_16px_32px_rgba(15,23,42,0.04)]">
      <h3 className="text-[1.16rem] leading-none text-stone-950">{title}</h3>
      <div className="mt-5">{children}</div>
    </article>
  );
}

function CategoryItem({ label, count }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#e5ddd3] py-3 text-[0.82rem] text-stone-600 last:border-b-0 last:pb-0 first:pt-0">
      <span>{label}</span>
      <span className="font-medium text-stone-500">{String(count).padStart(2, '0')}</span>
    </div>
  );
}

function RecentPostItem({ post }) {
  return (
    <Link
      to="/blog-details"
      state={{ slug: post.slug }}
      className="group flex items-center gap-3 rounded-[0.35rem] p-1 transition duration-300 hover:bg-white"
    >
      <div className="overflow-hidden rounded-[0.25rem]">
        <img
          src={post.image}
          alt={post.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_BLOG_IMAGE;
          }}
          className="h-16 w-20 object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="min-w-0">
        <h4 className="line-clamp-2 text-[0.82rem] leading-5 text-stone-900">{post.title}</h4>
        <p className="mt-1 text-[0.72rem] text-stone-500">{post.date}</p>
      </div>
    </Link>
  );
}

function TagChip({ label }) {
  return (
    <span className="inline-flex rounded-[0.2rem] border border-[#e3d7c8] bg-white px-3 py-2 text-[0.72rem] text-stone-500 transition duration-300 hover:border-[#d8bc98] hover:text-[#9e6b36]">
      {label}
    </span>
  );
}

function NumberBadge({ value }) {
  return (
    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[#dfc6a8] bg-[#fff7ee] text-[0.82rem] font-semibold tracking-[0.1em] text-[#9d6d3a]">
      {String(value).padStart(2, '0')}
    </div>
  );
}

function StoryBlock({ index, title, body }) {
  return (
    <article className="flex gap-4 border-b border-[#e8dfd3] pb-6 last:border-b-0 last:pb-0">
      <NumberBadge value={index + 1} />

      <div className="min-w-0 pt-1">
        <h3 className="text-[1.12rem] leading-7 text-stone-950">{title}</h3>
        <p className="mt-2 text-[0.95rem] leading-7 text-stone-600">{body}</p>
      </div>
    </article>
  );
}

function StoryNavigationCard({ label, post, align = 'left' }) {
  if (!post) {
    return null;
  }

  return (
    <Link
      to="/blog-details"
      state={{ slug: post.slug }}
      className="group relative block overflow-hidden rounded-[0.45rem] bg-stone-950"
    >
      <img
        src={post.image}
        alt={post.title}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = FALLBACK_BLOG_IMAGE;
        }}
        className="h-[11rem] w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.05]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.12),rgba(10,10,10,0.72))]" />

      <div
        className={`absolute inset-0 flex flex-col justify-end p-5 text-white ${
          align === 'right' ? 'items-end text-right' : 'items-start text-left'
        }`}
      >
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#efc99f]">
          {label}
        </span>
        <h3 className="mt-2 max-w-[16rem] text-[1.08rem] leading-6 text-white">{post.title}</h3>
      </div>
    </Link>
  );
}

function CommentAvatar({ name, accent }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="flex h-12 w-12 flex-none items-center justify-center rounded-full text-sm font-semibold text-white shadow-[0_14px_24px_rgba(15,23,42,0.14)]"
      style={{ backgroundColor: accent }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

function CommentCard({ comment }) {
  return (
    <article className="flex gap-4 border-b border-[#ebe2d7] pb-6 last:border-b-0 last:pb-0">
      <CommentAvatar name={comment.name} accent={comment.accent} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-[1rem] leading-none text-stone-950">{comment.name}</h3>
            <p className="mt-2 text-[0.76rem] uppercase tracking-[0.12em] text-[#a17341]">
              {comment.label} | {comment.date}
            </p>
          </div>

          <button
            type="button"
            className="inline-flex w-fit items-center gap-2 rounded-[0.25rem] border border-[#dcc2a2] px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#9a6937] transition duration-300 hover:bg-[#b8844e] hover:text-white"
          >
            <ReplyIcon />
            Reply
          </button>
        </div>

        <p className="mt-4 text-[0.95rem] leading-7 text-stone-600">{comment.message}</p>
      </div>
    </article>
  );
}

function FormInput({ as = 'input', className = '', ...props }) {
  const sharedClassName =
    'w-full rounded-[0.3rem] border border-[#e4dbd0] bg-white px-4 py-3 text-[0.92rem] text-stone-700 outline-none transition duration-300 placeholder:text-stone-400 focus:border-[#c79761] focus:ring-2 focus:ring-[#c79761]/15';

  if (as === 'textarea') {
    return <textarea className={`${sharedClassName} min-h-[10rem] resize-y ${className}`} {...props} />;
  }

  return <input className={`${sharedClassName} ${className}`} {...props} />;
}

function getStoryBlocks(post) {
  const introductionBlock = {
    title: 'The New Luxury Lens',
    body: post.intro,
  };

  const insightBlocks = post.highlights.map((highlight, index) => ({
    title: HIGHLIGHT_TITLES[index] ?? `Key Insight ${index + 1}`,
    body: highlight,
  }));

  const detailBlocks = post.sections.map((section) => ({
    title: section.heading,
    body: section.paragraphs.join(' '),
  }));

  const closingBlocks = [
    {
      title: 'What Guests Remember Most',
      body: post.quote,
    },
    {
      title: 'Themes In This Story',
      body: `This article brings together ${post.tags.join(', ')} to show how contemporary luxury is becoming calmer, more personal, and more thoughtfully designed.`,
    },
  ];

  return [introductionBlock, ...insightBlocks, ...detailBlocks, ...closingBlocks].slice(0, 8);
}

function getCommentData(post) {
  return COMMENT_TEMPLATES.map((comment, index) => ({
    ...comment,
    message:
      index === 0
        ? `This perspective pairs beautifully with ${post.category.toLowerCase()} stories. The emphasis on atmosphere and intuitive comfort feels especially aligned with what guests are expecting now.`
        : `The note about ${post.tags[0].toLowerCase()} really landed for me. Small refinements often matter more than dramatic gestures, and this article captures that shift well.`,
  }));
}

function getCategorySummary(posts) {
  return Array.from(
    posts.reduce((summaryMap, currentPost) => {
      summaryMap.set(currentPost.category, (summaryMap.get(currentPost.category) ?? 0) + 1);
      return summaryMap;
    }, new Map())
  )
    .map(([label, count]) => ({ label, count }))
    .slice(0, 6);
}

function getAdjacentPosts(posts, currentPost) {
  const currentIndex = posts.findIndex((item) => item.slug === currentPost.slug);

  if (currentIndex === -1 || posts.length < 2) {
    return { previousPost: null, nextPost: null };
  }

  return {
    previousPost: posts[(currentIndex - 1 + posts.length) % posts.length],
    nextPost: posts[(currentIndex + 1) % posts.length],
  };
}

export default function BlogArticleSection({ post, posts = [] }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitMessage, setSubmitMessage] = useState('');

  const storyBlocks = getStoryBlocks(post);
  const commentData = getCommentData(post);
  const categorySummary = getCategorySummary(posts);
  const recentPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const popularTags = Array.from(new Set(posts.flatMap((item) => item.tags))).slice(0, 8);
  const { previousPost, nextPost } = getAdjacentPosts(posts, post);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormState((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitMessage('Thanks, your comment draft has been captured for this demo page.');
    setFormState({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section className="bg-[#fbf8f3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,19rem)] lg:gap-8">
          <div>
            <article className="rounded-[0.55rem] bg-white p-4 shadow-[0_24px_48px_rgba(15,23,42,0.06)] sm:p-5">
              <div className="overflow-hidden rounded-[0.35rem] bg-stone-950">
                <img
                  src={post.image}
                  alt={post.title}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = FALLBACK_BLOG_IMAGE;
                  }}
                  className="h-[16rem] w-full object-cover sm:h-[20rem] lg:h-[22rem]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.76rem] uppercase tracking-[0.14em] text-stone-500">
                <span className="text-[#a66f3a]">{post.category}</span>
                <span>{post.date}</span>
                <span>{post.author}</span>
                <span>{post.readingTime}</span>
              </div>

              <h2 className="mt-4 text-[1.8rem] leading-[1.2] text-stone-950 sm:text-[2.15rem]">
                {post.title}
              </h2>

              <p className="mt-4 text-[0.98rem] leading-8 text-stone-600">{post.excerpt}</p>

              <div className="mt-6 rounded-[0.35rem] border border-[#eadfce] bg-[#fbf6ef] px-5 py-5">
                <p className="text-[0.95rem] leading-7 text-stone-600">
                  {post.quote}
                </p>
              </div>

              <div className="mt-8 space-y-6">
                {storyBlocks.map((block, index) => (
                  <StoryBlock key={`${block.title}-${index}`} index={index} {...block} />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#ebe2d7] pt-6">
                {post.tags.map((tag) => (
                  <TagChip key={tag} label={tag} />
                ))}
              </div>
            </article>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <StoryNavigationCard label="Previous Story" post={previousPost} />
              <StoryNavigationCard label="Next Story" post={nextPost} align="right" />
            </div>

            <section className="mt-12 rounded-[0.55rem] bg-white px-5 py-6 shadow-[0_20px_40px_rgba(15,23,42,0.05)] sm:px-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-[1.45rem] leading-none text-stone-950">
                  {commentData.length} Comments
                </h2>
                <span className="text-[0.72rem] uppercase tracking-[0.14em] text-[#a66f3a]">
                  Guest Voices
                </span>
              </div>

              <div className="mt-8 space-y-6">
                {commentData.map((comment) => (
                  <CommentCard key={comment.name} comment={comment} />
                ))}
              </div>
            </section>

            <section className="mt-10 rounded-[0.55rem] bg-white px-5 py-6 shadow-[0_20px_40px_rgba(15,23,42,0.05)] sm:px-7">
              <div className="max-w-[32rem]">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#a66f3a]">
                  Join The Conversation
                </p>
                <h2 className="mt-3 text-[1.6rem] leading-[1.15] text-stone-950">
                  Leave A Comment
                </h2>
                <p className="mt-3 text-[0.95rem] leading-7 text-stone-600">
                  This form is wired as a front-end demo so we can validate the experience and
                  layout entirely in the browser.
                </p>
              </div>

              <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormInput
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                  />
                  <FormInput
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <FormInput
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formState.subject}
                  onChange={handleChange}
                />

                <FormInput
                  as="textarea"
                  name="message"
                  placeholder="Write Your Comment"
                  value={formState.message}
                  onChange={handleChange}
                  required
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex w-fit items-center justify-center rounded-[0.2rem] bg-[#b8844e] px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white transition duration-300 hover:bg-[#9f6e3d]"
                  >
                    Submit Comment
                  </button>

                  {submitMessage ? (
                    <p className="text-[0.84rem] text-[#8b633a]">{submitMessage}</p>
                  ) : null}
                </div>
              </form>
            </section>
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
                {recentPosts.map((recentPost) => (
                  <RecentPostItem key={recentPost.slug} post={recentPost} />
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

            <article className="overflow-hidden rounded-[0.45rem] bg-[#1f1c18] text-white shadow-[0_20px_38px_rgba(15,23,42,0.16)]">
              <img
                src={post.image}
                alt={post.title}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = FALLBACK_BLOG_IMAGE;
                }}
                className="h-44 w-full object-cover opacity-80"
              />

              <div className="px-6 py-6">
                <p className="text-[0.72rem] uppercase tracking-[0.16em] text-[#e5be92]">
                  Featured Story
                </p>
                <h3 className="mt-3 text-[1.4rem] leading-[1.2] text-white">{post.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-7 text-stone-300">{post.excerpt}</p>
                <Link
                  to="/blog-grid"
                  className="mt-5 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-[#efc99f] hover:text-white"
                >
                  Explore More
                  <ArrowUpRightIcon />
                </Link>
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}
