import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import BlogStandardSection from '../components/sections/BlogStandardSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import { blogPosts } from '../blogPosts.js';

export default function BlogStandardPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Blog Standard"
        description=""
        image="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury resort evening exterior"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Blog Standard' },
        ]}
        variant="immersive"
      />

      <BlogStandardSection posts={blogPosts.slice(0, 9)} />
      <AboutInstagramThemeSection showHeader={false} />
    </div>
  );
}
