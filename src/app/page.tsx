import { useEffect, useState } from 'react';
import { SiteHeader } from '../components/layout/SiteHeader';
import { SearchModal } from '../components/search/SearchModal';
import { HeroSection } from '../features/home/components/HeroSection';
import { HomeScrollShowcase } from '../features/home/components/HomeScrollShowcase';
import { DistrictsDirectoryPage } from '../features/districts/DistrictsDirectoryPage';
import { DistrictDetailPage } from '../features/districts/DistrictDetailPage';
import { DestinationsDirectoryPage } from '../features/destinations/DestinationsDirectoryPage';
import { DestinationDetailPage } from '../features/destinations/DestinationDetailPage';
import { TripPlannerPage } from '../features/plan/TripPlannerPage';
import { usePathname } from '../hooks/usePathname';
import type { CloudMoodId } from '../features/home/parasnath/parasnathTypes';

export function HomePage() {
  const [pathname, navigate] = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  // Clouds breathe naturally low-to-medium with calm mountain drift — lighting mode is selectable
  const [moodId, setMoodId] = useState<CloudMoodId>('dawn');

  const isHome = pathname === '/';

  // Global keyboard shortcut (Ctrl/Cmd+K) for instant search across cities, districts & places
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderContent = () => {
    if (pathname === '/explore' || pathname === '/destinations') {
      return <DestinationsDirectoryPage onNavigate={navigate} />;
    }
    if (pathname === '/districts') {
      return <DistrictsDirectoryPage onNavigate={navigate} />;
    }
    if (pathname.startsWith('/districts/')) {
      const slug = decodeURIComponent(pathname.slice('/districts/'.length).replace(/\/+$/, ''));
      if (slug && !slug.includes('/')) {
        return <DistrictDetailPage slug={slug} onNavigate={navigate} />;
      }
      return <DistrictsDirectoryPage onNavigate={navigate} />;
    }
    if (pathname.startsWith('/destinations/')) {
      const rest = pathname.slice('/destinations/'.length).replace(/\/+$/, '');
      const segments = rest.split('/').filter(Boolean);
      if (segments.length >= 1) {
        return (
          <DestinationDetailPage
            slug={decodeURIComponent(segments[0])}
            onNavigate={navigate}
          />
        );
      }
      return <DestinationsDirectoryPage onNavigate={navigate} />;
    }
    if (pathname === '/plan') {
      return <TripPlannerPage onNavigate={navigate} />;
    }

    // Full-bleed Parasnath sunrise cloud hero flowing into transparent scroll-reveal showcase
    return (
      <>
        <HeroSection moodId={moodId} />
        <HomeScrollShowcase onNavigate={navigate} />
      </>
    );
  };

  return (
    <div className="relative flex min-h-screen flex-col text-warm-white">
      {/* Continuous drifting blue-mist cloud sea & warm dawn glow across all inner pages */}
      {!isHome && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict] [transform:translateZ(0)]"
        >
          <div className="ambient-dawn-glow absolute -left-36 top-[4%] h-[46rem] w-[48rem] rounded-full bg-[radial-gradient(circle,rgba(242,210,162,0.18)_0%,rgba(242,210,162,0.06)_38%,transparent_68%)] [will-change:transform]" />
          <div className="ambient-ridge-mist absolute -right-32 top-[18%] h-[48rem] w-[50rem] rounded-full bg-[radial-gradient(circle,rgba(192,222,244,0.20)_0%,rgba(192,222,244,0.07)_40%,transparent_70%)] [will-change:transform]" />
          <div className="ambient-mist-veil absolute inset-x-[-10%] bottom-[-8%] h-[34rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(226,238,248,0.16)_0%,transparent_70%)] [will-change:transform]" />
          <div className="ambient-mist-veil absolute left-[18%] top-[48%] h-[36rem] w-[52rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(154,194,220,0.16)_0%,transparent_72%)] [will-change:transform]" />
        </div>
      )}

      <SiteHeader
        pathname={pathname}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        cloudSettings={{ moodId, setMoodId }}
      />

      <main className="relative z-10 flex-1 w-full">
        {renderContent()}
      </main>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
