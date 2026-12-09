/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { IntroSplash } from './components/IntroSplash';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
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
import { AboutPage } from './pages/AboutPage';

function shouldSkipSplashInitially(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1' || params.get('skipIntro') === '1';
}

const AppShell: React.FC = () => {
  const { currentPage, lang } = useApp();
  const [showSplash, setShowSplash] = useState<boolean>(() => !shouldSkipSplashInitially());

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'academy':
        return <AcademyPage />;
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
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090B0F] text-[#F5EFE2] selection:bg-[#D4AF37]/30 selection:text-[#F5EFE2]">
      {showSplash && (
        <IntroSplash lang={lang} onComplete={() => setShowSplash(false)} />
      )}
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <OfflineIndicator />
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
