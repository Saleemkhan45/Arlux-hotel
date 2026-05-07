import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import RestaurantGallerySection from '../components/sections/RestaurantGallerySection.jsx';
import RestaurantGuestReviewsSection from '../components/sections/RestaurantGuestReviewsSection.jsx';
import RestaurantMenuSection from '../components/sections/RestaurantMenuSection.jsx';
import RestaurantShowcaseSection from '../components/sections/RestaurantShowcaseSection.jsx';

export default function RestaurantPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Restaurant"
        description=""
        image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury restaurant dining room"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Restaurant' },
        ]}
        variant="immersive"
      />

      <RestaurantShowcaseSection />
      <RestaurantGallerySection />
      <RestaurantMenuSection />
      <RestaurantGuestReviewsSection />
    </div>
  );
}
