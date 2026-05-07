import BookingSearchSection from '../components/sections/BookingSearchSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import RoomOverviewSection from '../components/sections/RoomOverviewSection.jsx';

export default function Room02Page() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Room 02"
        title="Industry Experience Suite"
        description="A more contemporary suite experience with dramatic mood, modern styling, and a confident luxury look for elevated city stays."
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80&sat=-15&hue=12"
        imageAlt="Modern contemporary luxury suite"
      />

      <RoomOverviewSection
        category="Luxury Room"
        title="Industry Experience"
        description="Built for travelers who enjoy sleek materials, dramatic lighting, and a modern boutique mood, this suite delivers both comfort and a strong visual identity."
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80&sat=-15&hue=12"
        pricePerNight="$289 / Night"
        size="1540 SQ.FT"
        guests="02 Guests"
        amenities={['Executive Workspace', 'Mood Lighting', 'City View', 'Premium Bath']}
      />

      <BookingSearchSection eyebrow="Reserve Room 02" title="Book The Industry Experience Suite" />
    </div>
  );
}
