import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import BlogGridSection from '../components/sections/BlogGridSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import { blogPosts } from '../blogPosts.js';

export default function BlogGridPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="News Grid"
        description=""
        image="https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury hotel lounge with warm atmospheric lighting"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'News Grid' },
        ]}
        variant="immersive"
      />

      <BlogGridSection posts={blogPosts} />
      <AboutInstagramThemeSection showHeader={false} />
    </div>
  );
}
