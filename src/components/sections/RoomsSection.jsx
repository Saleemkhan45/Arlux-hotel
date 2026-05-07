import { useEffect, useRef, useState } from 'react';

import useViewportActivity from '../../hooks/useViewportActivity.js';
import { roomApi } from '../../services/api.js';
import OptimizedImage from '../ui/OptimizedImage.jsx';

const FALLBACK_ROOM_IMAGE =
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80';
const MOBILE_CARD_GAP_REM = 1.1;
const DESKTOP_CARD_WIDTH_REM = 21.75;
const DESKTOP_GAP_REM = 1.9;
const FALLBACK_DISPLAY_ROOMS = [
  {
    id: 'fallback-room-1',
    category: 'Luxury Room',
    title: 'Luxury Signature Suite',
    pricePerNight: '$269 / Night',
    size: '1500 SQ.FT/Rooms',
    guests: '02 Guests',
    image:
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'fallback-room-2',
    category: 'Luxury Room',
    title: 'Oceanview Deluxe Room',
    pricePerNight: '$269 / Night',
    size: '1500 SQ.FT/Rooms',
    guests: '02 Guests',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'fallback-room-3',
    category: 'Luxury Room',
    title: 'Seaside Serenity Suite',
    pricePerNight: '$269 / Night',
    size: '1500 SQ.FT/Rooms',
    guests: '02 Guests',
    image:
      'https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'fallback-room-4',
    category: 'Luxury Room',
    title: 'Look Our Luxury Rooms',
    pricePerNight: '$269 / Night',
    size: '1500 SQ.FT/Rooms',
    guests: '02 Guests',
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'fallback-room-5',
    category: 'Luxury Room',
    title: 'Grand Horizon Retreat',
    pricePerNight: '$269 / Night',
    size: '1500 SQ.FT/Rooms',
    guests: '02 Guests',
    image:
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

const formatGuestCount = (guestCount) =>
  `${String(guestCount).padStart(2, '0')} Guest${guestCount === 1 ? '' : 's'}`;

const formatRoomSize = (sizeSqFt) => (sizeSqFt ? `${sizeSqFt} SQ.FT/Rooms` : 'Luxury Stay');

const getRoomImage = (room) => room.images?.[0] || FALLBACK_ROOM_IMAGE;

const mapRoomForDisplay = (room) => ({
  id: room.id,
  category: room.isFeatured ? 'Featured Suite' : 'Luxury Room',
  title: room.name,
  pricePerNight: `${formatCurrency(room.pricePerNight)} / Night`,
  size: formatRoomSize(room.sizeSqFt),
  guests: formatGuestCount(room.maxGuests),
  image: getRoomImage(room),
});

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[#b8844e]">
      <span className="text-[#c89a66]">
        <svg
          viewBox="0 0 34 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-11"
          aria-hidden="true"
        >
          <path d="M2 7h30" />
          <path d="m2 7 3-3" />
          <path d="m2 7 3 3" />
          <path d="M12 4.6 9.5 7 12 9.4" />
        </svg>
      </span>
      <span className="font-display text-[1.02rem] uppercase tracking-[0.08em]">{children}</span>
    </div>
  );
}

function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M5 10.5A2.5 2.5 0 0 1 7.5 8H10a2 2 0 0 1 2 2v1h1V9.5A2.5 2.5 0 0 1 15.5 7H18a2 2 2 0 0 1 2 2v6h1v2h-1.5v1.5h-2V17h-11v1.5h-2V17H3v-2h2v-4.5Z" />
    </svg>
  );
}

function GuestIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 7.5A5.5 5.5 0 0 1 11.5 14h1A5.5 5.5 0 0 1 18 19.5V20H6v-.5Z" />
    </svg>
  );
}

function RoomMeta({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[1rem] font-medium text-stone-700">
      <span className="text-stone-700">{icon}</span>
      <span>{children}</span>
    </span>
  );
}

function RoomCard({ category, title, pricePerNight, size, guests, image, fullWidth = false }) {
  return (
    <article
      className={`group overflow-hidden rounded-[0.22rem] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.055)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_42px_rgba(188,135,80,0.14)] ${
        fullWidth ? 'w-full' : 'w-[21.75rem] flex-none'
      }`}
    >
      <div className="relative overflow-hidden">
        <OptimizedImage
          alt={title}
          className={`w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.045] ${
            fullWidth ? 'h-[15.2rem] sm:h-[18rem]' : 'h-[15.8rem]'
          }`}
          responsiveWidths={fullWidth ? [480, 720, 960] : [480, 720, 960]}
          sizes={fullWidth ? '(min-width: 640px) 22rem, 88vw' : '21.75rem'}
          src={image}
        />
        <div className="absolute right-4 top-4 rounded-[0.22rem] bg-[#bc8750] px-4 py-2.5 text-[0.95rem] font-semibold uppercase tracking-[0.02em] text-white shadow-[0_14px_26px_rgba(188,135,80,0.24)] sm:right-5 sm:top-5 sm:px-5">
          {pricePerNight}
        </div>
      </div>

      <div className="px-6 pb-8 pt-6 sm:px-7">
        {fullWidth ? (
          <span className="mx-auto -mt-11 mb-4 flex h-7 w-7 items-center justify-center rounded-full border-[6px] border-[#f7f4ee] bg-[#d1a06a] shadow-[0_10px_24px_rgba(188,135,80,0.2)]" />
        ) : null}
        <p className="font-display text-[1.05rem] leading-none text-[#c09261]">{category}</p>
        <h3
          className={`mt-2 tracking-[-0.02em] text-stone-950 ${
            fullWidth
              ? 'min-h-[4.5rem] font-normal text-[1.95rem] leading-[1.08] sm:text-[2.12rem]'
              : 'min-h-[5.05rem] font-normal text-[2rem] leading-[1.12]'
          }`}
        >
          {title}
        </h3>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <RoomMeta icon={<BedIcon />}>{size}</RoomMeta>
          <RoomMeta icon={<GuestIcon />}>{guests}</RoomMeta>
        </div>

        <a
          href="#booking"
          className="mt-8 inline-flex items-center text-[0.95rem] font-semibold uppercase tracking-[0.02em] text-[#bc8750] transition duration-300 hover:text-[#8f653b]"
        >
          Discover More
        </a>
      </div>
    </article>
  );
}

function StatusPanel({ message, tone = 'neutral' }) {
  const toneClassName =
    tone === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-[#eadfce] bg-white text-stone-700';

  return (
    <div className={`rounded-[0.8rem] border px-6 py-8 text-center ${toneClassName}`}>
      <p className="text-[1rem]">{message}</p>
    </div>
  );
}

function MobileRoomsShowcase({ rooms }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (rooms.length <= 1) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % rooms.length);
    }, 2600);

    return () => window.clearInterval(intervalId);
  }, [rooms.length]);

  return (
    <div className="lg:hidden">
      <div className="overflow-hidden px-3 pb-2">
        <div
          className="flex gap-[1.1rem] transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(calc(-${activeIndex} * (100vw - 1.5rem + ${MOBILE_CARD_GAP_REM}rem)))`,
          }}
        >
          {rooms.map((room) => (
            <div key={room.id} className="w-[calc(100vw-1.5rem)] flex-none">
              <RoomCard {...room} fullWidth />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DesktopRoomsCarousel({ isActive, rooms }) {
  const duplicatedRooms = rooms.length > 1 ? [...rooms, ...rooms] : rooms;
  const startOffsetRem = (DESKTOP_CARD_WIDTH_REM + DESKTOP_GAP_REM) * 0.48;

  return (
    <div className="relative hidden lg:block">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#f7f4ee] via-[#f7f4ee]/96 to-transparent xl:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#f7f4ee] via-[#f7f4ee]/96 to-transparent xl:w-32" />

      <div className="overflow-hidden">
        <div
          className="rooms-marquee flex w-max gap-[1.9rem] py-2"
          data-animate={isActive && rooms.length > 1 ? 'true' : 'false'}
          style={{
            '--rooms-animation-duration': `${Math.max(28, rooms.length * 7)}s`,
            '--rooms-scroll-start': `-${startOffsetRem}rem`,
            '--rooms-scroll-distance': `-${rooms.length * (DESKTOP_CARD_WIDTH_REM + DESKTOP_GAP_REM)}rem`,
          }}
        >
          {duplicatedRooms.map((room, index) => (
            <RoomCard key={`${room.id}-${index}`} {...room} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RoomsSection({ sectionId = 'rooms' }) {
  const sectionRef = useRef(null);
  const isMarqueeActive = useViewportActivity(sectionRef, {
    rootMargin: '180px 0px',
    threshold: 0.08,
  });
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadRooms = async () => {
      try {
        const response = await roomApi.getRooms({
          status: 'available',
          limit: 8,
        });

        if (!isMounted) {
          return;
        }

        const fetchedRooms = (response.rooms || []).map(mapRoomForDisplay);

        setRooms(fetchedRooms.length > 0 ? fetchedRooms : FALLBACK_DISPLAY_ROOMS);
        setErrorMessage('');
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setRooms(FALLBACK_DISPLAY_ROOMS);
        setErrorMessage('');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadRooms();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f4ee] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[20rem] sm:max-w-[46rem]">
          <SectionEyebrow>Rooms</SectionEyebrow>
          <h2 className="mt-5 text-[2.6rem] font-normal leading-[1.04] tracking-[-0.045em] text-stone-950 sm:mt-6 sm:text-[3.65rem] lg:text-[4rem]">
            Reste&apos;s Rooms &amp; Suites
          </h2>
        </div>
      </div>

      <div className="mt-12">
        <div className="mx-auto max-w-[1500px] px-0">
          {isLoading ? <StatusPanel message="Loading available rooms..." /> : null}
          {!isLoading && errorMessage ? <StatusPanel message={errorMessage} tone="error" /> : null}
          {!isLoading && !errorMessage && rooms.length === 0 ? (
            <StatusPanel message="No rooms are available right now. Please check back soon." />
          ) : null}
          {!isLoading && !errorMessage && rooms.length > 0 ? (
            <>
              <MobileRoomsShowcase rooms={rooms} />
              <DesktopRoomsCarousel isActive={isMarqueeActive} rooms={rooms} />
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
