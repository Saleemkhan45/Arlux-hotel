import { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import DeferredSection from '../performance/DeferredSection.jsx';
import SectionPlaceholder from '../performance/SectionPlaceholder.jsx';
import LuxuryNavbar from './LuxuryNavbar.jsx';

const LuxuryFooter = lazy(() => import('./LuxuryFooter.jsx'));

export default function AppShell({ children }) {
  const location = useLocation();

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      if (!location.hash) {
        if (window.scrollY === 0) {
          return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        return;
      }

      const targetElement = document.getElementById(location.hash.slice(1));

      if (!targetElement) {
        return;
      }

      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-[#f7f3ed]">
      <LuxuryNavbar />

      <main className="w-full overflow-hidden">{children}</main>

      <DeferredSection
        rootMargin="0px 0px 180px 0px"
        fallback={
          <SectionPlaceholder
            className="min-h-[24rem] bg-[#1f1f1d]"
            containerClassName="max-w-[1360px]"
          />
        }
      >
        <Suspense
          fallback={
            <SectionPlaceholder
              className="min-h-[24rem] bg-[#1f1f1d]"
              containerClassName="max-w-[1360px]"
            />
          }
        >
          <LuxuryFooter />
        </Suspense>
      </DeferredSection>
    </div>
  );
}
