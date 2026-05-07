import AboutUsShowcaseSection from '../components/sections/AboutUsShowcaseSection.jsx';
import AboutGuestVoicesSection from '../components/sections/AboutGuestVoicesSection.jsx';
import AboutInstagramThemeSection from '../components/sections/AboutInstagramThemeSection.jsx';
import AboutLatestNewsSection from '../components/sections/AboutLatestNewsSection.jsx';
import HighlightsTickerSection from '../components/sections/HighlightsTickerSection.jsx';

export default function AboutUsPage() {
  return (
    <div className="bg-[#f7f3ed]">
      <HighlightsTickerSection
        items={[
          'Luxury Hotel In California',
          'Health And Fitness',
          'Health And Fitness',
          'Modern City Hotel',
          'Best Luxury Resort',
        ]}
      />
      <AboutUsShowcaseSection />
      <AboutGuestVoicesSection />
      <AboutLatestNewsSection />
      <AboutInstagramThemeSection />
    </div>
  );
}
