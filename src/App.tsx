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
  const { currentPage } = useApp();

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
    <div className="min-h-screen flex flex-col bg-[#090B0F] text-[#F5EFE2] selection:bg-[#D4AF37]/30 selection:text-[#F5EFE2]">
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
