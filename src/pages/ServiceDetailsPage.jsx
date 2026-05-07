import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import ServiceDetailsContentSection from '../components/sections/ServiceDetailsContentSection.jsx';

export default function ServiceDetailsPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Service Details"
        description=""
        image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury tropical hotel at dusk"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/service-page' },
          { label: 'Service Details' },
        ]}
        variant="immersive"
      />

      <ServiceDetailsContentSection />
    </div>
  );
}
