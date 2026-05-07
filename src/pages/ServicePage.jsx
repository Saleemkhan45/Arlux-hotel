import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import RestaurantShowcaseSection from '../components/sections/RestaurantShowcaseSection.jsx';
import ServiceFacilitiesSection from '../components/sections/ServiceFacilitiesSection.jsx';
import ServiceOfferingsSection from '../components/sections/ServiceOfferingsSection.jsx';

export default function ServicePage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Services"
        description=""
        image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury resort with immersive tropical architecture"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        variant="immersive"
      />

      <ServiceFacilitiesSection />
      <ServiceOfferingsSection />
      <RestaurantShowcaseSection readMoreTo="/restaurant" />
      <AboutInstagramThemeSection />
    </div>
  );
}
