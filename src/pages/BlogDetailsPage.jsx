import { useLocation } from 'react-router-dom';

import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import BlogArticleSection from '../components/sections/BlogArticleSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import { blogPosts, getBlogPostBySlug } from '../blogPosts.js';

export default function BlogDetailsPage() {
  const location = useLocation();
  const activePost = getBlogPostBySlug(location.state?.slug);

  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Blog Details"
        image={activePost.image}
        imageAlt={activePost.title}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Blog Details' },
        ]}
        variant="immersive"
      />

      <BlogArticleSection post={activePost} posts={blogPosts} />
      <AboutInstagramThemeSection showHeader={false} />
    </div>
  );
}
