/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PharaonicBackground3D } from './components/PharaonicBackground3D';
import { HomePage } from './pages/HomePage';
import { AcademyPage } from './pages/AcademyPage';
import { TimelinePage } from './pages/TimelinePage';
import { KingsPage } from './pages/KingsPage';
import { MuseumPage } from './pages/MuseumPage';
import { MapPage } from './pages/MapPage';
import { HistorianPage } from './pages/HistorianPage';
import { QuestPage } from './pages/QuestPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { GalleriesPage } from './pages/GalleriesPage';
import { ImagesLibraryPage } from './pages/ImagesLibraryPage';
import { HieroglyphsAcademyPage } from './pages/HieroglyphsAcademyPage';

const AppShell: React.FC = () => {
  const {
    currentPage,
    reducedMotion,
    qualityTier,
    explore3D,
    setExplore3D,
    pauseBackground3D,
    lang,
  } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'academy':
        return <AcademyPage />;
      case 'hieroglyphs':
        return <HieroglyphsAcademyPage />;
      case 'timeline':
        return <TimelinePage />;
      case 'kings':
        return <KingsPage />;
      case 'museum':
        return <MuseumPage />;
      case 'map':
        return <MapPage />;
      case 'historian':
        return <HistorianPage />;
      case 'quest':
        return <QuestPage />;
      case 'discover':
        return <DiscoverPage />;
      case 'galleries':
        return <GalleriesPage />;
      case 'images-library':
        return <ImagesLibraryPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#07090F] text-[#F5EFE2] selection:bg-[#D4AF37]/30 selection:text-[#F5EFE2]">
      <PharaonicBackground3D
        currentPage={currentPage}
        reducedMotion={reducedMotion}
        qualityTier={qualityTier}
        explore3D={explore3D}
        onExitExplore3D={() => setExplore3D(false)}
        paused={pauseBackground3D}
        lang={lang}
      />
      <div
        className={`relative z-10 flex-1 flex flex-col transition-opacity duration-200 ${
          explore3D ? 'opacity-0 pointer-events-none select-none' : 'opacity-100'
        }`}
      >
        <Header />
        <main className="flex-1">{renderPage()}</main>
        <Footer />
      </div>
      {!explore3D && <OfflineIndicator />}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
