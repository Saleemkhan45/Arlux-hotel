import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import ContactDetailsSection from '../components/sections/ContactDetailsSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';

export default function ContactUsPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        title="Contact Us"
        description=""
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Luxury hotel exterior at dusk"
        imagePosition="center 18%"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact Us' },
        ]}
        variant="immersive"
      />

      <ContactDetailsSection />
      <AboutInstagramThemeSection showHeader={false} />
    </div>
  );
}
