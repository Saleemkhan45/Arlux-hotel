import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import RestaurantGuestReviewsSection from '../components/sections/RestaurantGuestReviewsSection.jsx';
import StatsSection from '../components/sections/StatsSection.jsx';

export default function OurTestimonialPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Testimonial"
        description=""
        image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury resort exterior at dusk"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Testimonial' },
        ]}
        variant="immersive"
      />

      <RestaurantGuestReviewsSection sectionId="testimonial-highlights" showStrip={false} />
      <StatsSection />
      <AboutInstagramThemeSection />
    </div>
  );
}
