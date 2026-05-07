import BookingSearchSection from '../components/sections/BookingSearchSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import RoomOverviewSection from '../components/sections/RoomOverviewSection.jsx';

export default function Room01Page() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Room 01"
        title="Oceanview Deluxe Room"
        description="A bright and elegant retreat with panoramic views, warm textures, and the calm atmosphere needed for a deeply restful stay."
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Oceanview deluxe hotel room"
      />

      <RoomOverviewSection
        category="Luxury Room"
        title="Oceanview Deluxe"
        description="This room combines soft finishes, expansive views, and comfortable proportions to create a polished guest experience from morning light to evening rest."
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"
        pricePerNight="$269 / Night"
        size="1500 SQ.FT"
        guests="02 Guests"
        amenities={['Ocean View', 'King Bed', 'Private Lounge Area', 'Luxury Bathroom']}
      />

      <BookingSearchSection eyebrow="Reserve Room 01" title="Book The Oceanview Deluxe Room" />
    </div>
  );
}
