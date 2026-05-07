import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

import AppShell from '../components/layout/AppShell.jsx';
import RouteFallback from '../components/performance/RouteFallback.jsx';
import HomePage from '../pages/HomePage.jsx';

const AboutUsPage = lazy(() => import('../pages/AboutUsPage.jsx'));
const BlogGridPage = lazy(() => import('../pages/BlogGridPage.jsx'));
const BlogStandardPage = lazy(() => import('../pages/BlogStandardPage.jsx'));
const BlogDetailsPage = lazy(() => import('../pages/BlogDetailsPage.jsx'));
const ContactUsPage = lazy(() => import('../pages/ContactUsPage.jsx'));
const OurTeamPage = lazy(() => import('../pages/OurTeamPage.jsx'));
const RestaurantPage = lazy(() => import('../pages/RestaurantPage.jsx'));
const OurTestimonialPage = lazy(() => import('../pages/OurTestimonialPage.jsx'));
const ServicePage = lazy(() => import('../pages/ServicePage.jsx'));
const ServiceDetailsPage = lazy(() => import('../pages/ServiceDetailsPage.jsx'));
const TeamDetailsPage = lazy(() => import('../pages/TeamDetailsPage.jsx'));
const Room01Page = lazy(() => import('../pages/Room01Page.jsx'));
const Room02Page = lazy(() => import('../pages/Room02Page.jsx'));
const Room03Page = lazy(() => import('../pages/Room03Page.jsx'));
const MyBookingsPage = lazy(() => import('../pages/MyBookingsPage.jsx'));
const BookingDetailsPage = lazy(() => import('../pages/BookingDetailsPage.jsx'));
const PaymentSuccessPage = lazy(() => import('../pages/PaymentSuccessPage.jsx'));
const PaymentCancelledPage = lazy(() => import('../pages/PaymentCancelledPage.jsx'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'));

export default function AppRouter() {
  return (
    <AppShell>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/blog-grid" element={<BlogGridPage />} />
          <Route path="/blog-standard" element={<BlogStandardPage />} />
          <Route path="/blog-details" element={<BlogDetailsPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/our-team" element={<OurTeamPage />} />
          <Route path="/restaurant" element={<RestaurantPage />} />
          <Route path="/our-testimonial" element={<OurTestimonialPage />} />
          <Route path="/service-page" element={<ServicePage />} />
          <Route path="/service-details" element={<ServiceDetailsPage />} />
          <Route path="/team-details" element={<TeamDetailsPage />} />
          <Route path="/room-01" element={<Room01Page />} />
          <Route path="/room-02" element={<Room02Page />} />
          <Route path="/room-03" element={<Room03Page />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
          <Route path="/my-bookings/:bookingId" element={<BookingDetailsPage />} />
          <Route path="/payments/success" element={<PaymentSuccessPage />} />
          <Route path="/payments/cancel" element={<PaymentCancelledPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}
