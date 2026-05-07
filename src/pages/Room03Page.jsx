import BookingSearchSection from '../components/sections/BookingSearchSection.jsx';
import PageHeroSection from '../components/sections/PageHeroSection.jsx';
import RoomOverviewSection from '../components/sections/RoomOverviewSection.jsx';

export default function Room03Page() {
  return (
    <div className="bg-[#f7f3ed]">
      <PageHeroSection
        eyebrow="Room 03"
        title="Royal Family Room"
        description="A spacious room designed for families and longer stays, balancing generous comfort with refined details and an inviting atmosphere."
        image="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Royal family hotel room"
      />

      <RoomOverviewSection
        category="Luxury Room"
        title="Royal Family Room"
        description="With more room to unwind, flexible sleeping arrangements, and warm hospitality-focused design, this suite is ideal for relaxed family travel."
        image="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80"
        pricePerNight="$329 / Night"
        size="1820 SQ.FT"
        guests="04 Guests"
        amenities={['Family Lounge Area', 'Two Bed Setup', 'Dining Corner', 'Premium Storage']}
      />

      <BookingSearchSection eyebrow="Reserve Room 03" title="Book The Royal Family Room" />
    </div>
  );
}
