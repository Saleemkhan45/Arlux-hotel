import { Suspense, lazy } from 'react';

import DeferredSection from '../components/performance/DeferredSection.jsx';
import SectionPlaceholder from '../components/performance/SectionPlaceholder.jsx';
import LuxuryHeroSection from '../components/sections/LuxuryHeroSection.jsx';

const AboutSection = lazy(() => import('../components/sections/AboutSection.jsx'));
const FacilitiesSection = lazy(() => import('../components/sections/FacilitiesSection.jsx'));
const RoomsSection = lazy(() => import('../components/sections/RoomsSection.jsx'));
const BookingSearchSection = lazy(() => import('../components/sections/BookingSearchSection.jsx'));
const SpecialOffersSection = lazy(() => import('../components/sections/SpecialOffersSection.jsx'));
const StatsSection = lazy(() => import('../components/sections/StatsSection.jsx'));
const TestimonialsSection = lazy(() => import('../components/sections/TestimonialsSection.jsx'));
const HighlightsTickerSection = lazy(() => import('../components/sections/HighlightsTickerSection.jsx'));
const BlogSection = lazy(() => import('../components/sections/BlogSection.jsx'));
const GallerySection = lazy(() => import('../components/sections/GallerySection.jsx'));

export default function HomePage() {
  return (
    <div className="bg-[#f7f3ed]">
      <LuxuryHeroSection />

      <DeferredSection
        rootMargin="0px 0px 48px 0px"
        fallback={
          <SectionPlaceholder
            sectionId="services"
            className="bg-white"
            containerClassName="max-w-[1120px]"
            minHeightClassName="min-h-[28rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              sectionId="services"
              className="bg-white"
              containerClassName="max-w-[1120px]"
              minHeightClassName="min-h-[28rem]"
            />
          }
        >
          <FacilitiesSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 120px 0px"
        fallback={
          <SectionPlaceholder
            className="bg-white"
            containerClassName="max-w-[1230px]"
            minHeightClassName="min-h-[44rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              className="bg-white"
              containerClassName="max-w-[1230px]"
              minHeightClassName="min-h-[44rem]"
            />
          }
        >
          <AboutSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 120px 0px"
        fallback={
          <SectionPlaceholder
            sectionId="rooms"
            className="bg-[#fbf8f3]"
            containerClassName="max-w-[1360px]"
            minHeightClassName="min-h-[34rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              sectionId="rooms"
              className="bg-[#fbf8f3]"
              containerClassName="max-w-[1360px]"
              minHeightClassName="min-h-[34rem]"
            />
          }
        >
          <RoomsSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 160px 0px"
        fallback={
          <SectionPlaceholder
            sectionId="booking"
            className="bg-[#fbf8f3]"
            containerClassName="max-w-[1360px]"
            minHeightClassName="min-h-[36rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              sectionId="booking"
              className="bg-[#fbf8f3]"
              containerClassName="max-w-[1360px]"
              minHeightClassName="min-h-[36rem]"
            />
          }
        >
          <BookingSearchSection layout="compact" />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 160px 0px"
        fallback={
          <SectionPlaceholder
            sectionId="offers"
            className="bg-[#fbf8f3]"
            containerClassName="max-w-[1360px]"
            minHeightClassName="min-h-[40rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              sectionId="offers"
              className="bg-[#fbf8f3]"
              containerClassName="max-w-[1360px]"
              minHeightClassName="min-h-[40rem]"
            />
          }
        >
          <SpecialOffersSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 180px 0px"
        fallback={
          <SectionPlaceholder
            className="bg-[#ece4d8]"
            containerClassName="max-w-[1180px]"
            minHeightClassName="min-h-[24rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              className="bg-[#ece4d8]"
              containerClassName="max-w-[1180px]"
              minHeightClassName="min-h-[24rem]"
            />
          }
        >
          <StatsSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 180px 0px"
        fallback={
          <SectionPlaceholder
            className="bg-[#fbf8f3]"
            containerClassName="max-w-[1220px]"
            minHeightClassName="min-h-[40rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              className="bg-[#fbf8f3]"
              containerClassName="max-w-[1220px]"
              minHeightClassName="min-h-[40rem]"
            />
          }
        >
          <TestimonialsSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 180px 0px"
        fallback={<SectionPlaceholder className="bg-[#1f1f1d]" minHeightClassName="min-h-[12rem]" />}
      >
        <Suspense
          fallback={<SectionPlaceholder className="bg-[#1f1f1d]" minHeightClassName="min-h-[12rem]" />}
        >
          <HighlightsTickerSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 220px 0px"
        fallback={
          <SectionPlaceholder
            sectionId="blog"
            className="bg-white"
            containerClassName="max-w-[1320px]"
            minHeightClassName="min-h-[32rem]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              sectionId="blog"
              className="bg-white"
              containerClassName="max-w-[1320px]"
              minHeightClassName="min-h-[32rem]"
            />
          }
        >
          <BlogSection />
        </Suspense>
      </DeferredSection>

      <DeferredSection
        rootMargin="0px 0px 240px 0px"
        fallback={<SectionPlaceholder minHeightClassName="min-h-[20rem]" />}
      >
        <Suspense fallback={<SectionPlaceholder minHeightClassName="min-h-[20rem]" />}>
          <GallerySection />
        </Suspense>
      </DeferredSection>
    </div>
  );
}
