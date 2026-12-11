import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TAHRIR_MUSEUM_HALLS, MONUMENTS_ENCYCLOPEDIA, MonumentEncyclopediaEntry } from '../data/galleriesData';
import type { EraPhoto } from '../types';
import { EraPhotoLightbox } from '../components/EraPhotoLightbox';
import { SafeImage } from '../components/SafeImage';
import { normalizeBilingualText, normalizeImageRecord } from '../utils/imageRegistry';
import {
  Image as ImageIcon,
  Search,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

export const GalleriesPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [activeTab, setActiveTab] = useState<'tahrir' | 'monuments'>('tahrir');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeMonument, setActiveMonument] = useState<MonumentEncyclopediaEntry | null>(null);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [currentPhotosList, setCurrentPhotosList] = useState<EraPhoto[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState<number>(0);

  // Read-only Firestore dynamic gallery photos (if curated entries exist)
  const [customPhotos, setCustomPhotos] = useState<EraPhoto[]>([]);

  useEffect(() => {
    let active = true;
    const fetchCustomGalleries = async () => {
      try {
        const snap = await getDocs(collection(db, 'galleries'));
        const items: EraPhoto[] = [];
        snap.forEach((d) => {
          const data = d.data() as Record<string, unknown>;
          const norm = normalizeImageRecord(data, {
            fallbackUrl: '/site-photos/egyptian-museum-tahrir.jpg',
          });
          items.push({
            id: d.id,
            src: norm.imageUrl,
            title: norm.title,
            description: norm.description,
            periodOrDate: normalizeBilingualText(data.periodOrDate, 'صورة أرشيفية موثقة', 'Verified archival photo'),
            sourceName: normalizeBilingualText(data.sourceName, 'موسوعة EGYPT 360', 'EGYPT 360 Encyclopedia'),
            sourceUrl: norm.sourceUrl,
            license: norm.license,
            licenseUrl: norm.licenseUrl || 'https://creativecommons.org/licenses/by-sa/4.0/',
            attribution: norm.attribution || 'EGYPT 360 Archive',
          });
        });
        if (active) setCustomPhotos(items);
      } catch (err) {
        console.error('Error fetching galleries from Firestore:', err);
      }
    };
    fetchCustomGalleries();
    return () => {
      active = false;
    };
  }, []);

  const openLightbox = (photos: EraPhoto[], index: number) => {
    setCurrentPhotosList(photos);
    setCurrentPhotoIndex(index);
    setLightboxOpen(true);
  };

  // Filter monuments
  const filteredMonuments = MONUMENTS_ENCYCLOPEDIA.filter((m) => {
    const matchesCat = selectedCategory === 'all' || m.category === selectedCategory;
    const matchesQuery =
      !searchQuery ||
      m.title.ar.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.location.ar.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#090B0F] text-[#F5EFE2] pb-24 pt-20 px-4 md:px-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm mb-4">
          <Sparkles className="w-4 h-4" />
          <span>{isAr ? 'الموسوعة البصرية ومعارض الآثار الكبرى' : 'Visual Encyclopedia & Monument Galleries'}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#F5EFE2] mb-4">
          {isAr ? 'EGYPT 360 — معرض الصور والموسوعة الأثرية' : 'EGYPT 360 — Photo Galleries & Encyclopedia'}
        </h1>
        <p className="text-lg text-[#F5EFE2]/70 max-w-3xl mx-auto">
          {isAr
            ? 'موسوعة بصرية شاملة تضم أكثر من 15 معلماً أثرياً رئيسياً بأرشيف فوتوغرافي حقيقي، وقاعات المتحف المصري بالتحرير.'
            : 'A comprehensive visual encyclopedia featuring 15+ major monuments with authentic photography and Tahrir Museum halls.'}
        </p>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <button
            onClick={() => setActiveTab('tahrir')}
            className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeTab === 'tahrir'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20 font-bold'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#D4AF37]/20 hover:bg-[#1C212D]'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span>{isAr ? 'المتحف المصري بالتحرير (القاعات)' : 'Egyptian Museum Tahrir'}</span>
          </button>
          <button
            onClick={() => setActiveTab('monuments')}
            className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeTab === 'monuments'
                ? 'bg-[#D4AF37] text-[#090B0F] shadow-lg shadow-[#D4AF37]/20 font-bold'
                : 'bg-[#151922] text-[#F5EFE2] border border-[#D4AF37]/20 hover:bg-[#1C212D]'
            }`}
          >
            <MapPin className="w-5 h-5" />
            <span>{isAr ? 'موسوعة المعالم الأثرية (15+ معلم)' : 'Monuments Encyclopedia'}</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto">
        {/* TAB 1: TAHRIR MUSEUM INTERIOR HALLS */}
        {activeTab === 'tahrir' && (
          <div className="space-y-8">
            <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold">
                    {isAr ? 'المتحف التاريخي الأم في التحرير' : 'The Historic Mother Museum'}
                  </div>
                  <h2 className="text-3xl font-bold text-[#F5EFE2]">
                    {TAHRIR_MUSEUM_HALLS.title[lang]}
                  </h2>
                  <p className="text-[#F5EFE2]/80 leading-relaxed">
                    {TAHRIR_MUSEUM_HALLS.description[lang]}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-[#D4AF37] pt-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {TAHRIR_MUSEUM_HALLS.location[lang]}
                    </span>
                    <span className="flex items-center gap-1">
                      <ImageIcon className="w-4 h-4" /> {TAHRIR_MUSEUM_HALLS.photos.length} {isAr ? 'صورة أثرية موثقة' : 'Verified Photos'}
                    </span>
                  </div>
                </div>
                <div className="relative h-64 rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl group cursor-pointer" onClick={() => openLightbox(TAHRIR_MUSEUM_HALLS.photos, 0)}>
                  <SafeImage
                    src={TAHRIR_MUSEUM_HALLS.coverImage}
                    alt="Tahrir Museum"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                    <span className="text-sm font-medium text-[#F5EFE2] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" /> {isAr ? 'انقر لعرض الموسوعة البصرية' : 'Click to View Gallery'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Photos Grid for Tahrir Museum */}
            <h3 className="text-2xl font-bold text-[#F5EFE2] mb-6 flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-[#D4AF37]" />
              {isAr ? 'مقتنيات وقاعات المتحف المصري بالتحرير' : 'Collections & Halls of Tahrir Museum'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...TAHRIR_MUSEUM_HALLS.photos, ...customPhotos].map((photo, idx, list) => (
                <div
                  key={photo.id}
                  onClick={() => openLightbox(list, idx)}
                  className="bg-[#151922] border border-[#2A3447] rounded-xl overflow-hidden hover:border-[#D4AF37]/50 transition-all cursor-pointer group flex flex-col shadow-lg hover:shadow-xl"
                >
                  <div className="relative h-48 overflow-hidden bg-black">
                    <SafeImage
                      src={photo.src}
                      fallbackSrc={TAHRIR_MUSEUM_HALLS.coverImage}
                      alt={photo.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] text-[#D4AF37] border border-[#D4AF37]/30">
                      {photo.license}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h4 className="font-bold text-[#F5EFE2] text-base line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                        {photo.title[lang]}
                      </h4>
                      <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-1">
                        {photo.description[lang]}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/50">
                      <span>{photo.periodOrDate[lang]}</span>
                      <span className="text-[#D4AF37] font-medium">{isAr ? 'تكبير' : 'Zoom'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MONUMENTS ENCYCLOPEDIA */}
        {activeTab === 'monuments' && (
          <div className="space-y-8">
            {/* Search and Category Filter */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#12161F] p-4 rounded-2xl border border-[#D4AF37]/20">
              <div className="relative w-full md:w-96">
                <Search className="absolute right-3 top-3.5 w-5 h-5 text-[#F5EFE2]/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAr ? 'ابحث في المعالم والآثار...' : 'Search monuments and antiquities...'}
                  className="w-full bg-[#1A202C] border border-[#2A3447] rounded-xl px-4 py-2.5 pr-10 text-[#F5EFE2] placeholder-[#F5EFE2]/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                {[
                  { id: 'all', label: { ar: 'الكل', en: 'All' } },
                  { id: 'pyramids', label: { ar: 'الأهرامات', en: 'Pyramids' } },
                  { id: 'temples', label: { ar: 'المعابد', en: 'Temples' } },
                  { id: 'tombs', label: { ar: 'المقابر', en: 'Tombs' } },
                  { id: 'museums', label: { ar: 'المتاحف', en: 'Museums' } },
                  { id: 'islamic', label: { ar: 'إسلامي', en: 'Islamic' } },
                  { id: 'modern', label: { ar: 'تاريخي وحديث', en: 'Modern' } },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-[#D4AF37] text-[#090B0F] font-bold'
                        : 'bg-[#1A202C] text-[#F5EFE2] border border-[#2A3447] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Monument Details View or Grid */}
            {activeMonument ? (
              <div className="space-y-6">
                <button
                  onClick={() => setActiveMonument(null)}
                  className="px-4 py-2 rounded-xl bg-[#151922] border border-[#D4AF37]/30 text-[#D4AF37] text-sm hover:bg-[#1C212D] transition-colors"
                >
                  ← {isAr ? 'العودة إلى قائمة المعالم' : 'Back to Monuments List'}
                </button>

                <div className="bg-[#12161F] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2 space-y-4">
                      <span className="px-3 py-1 rounded bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold">
                        {activeMonument.era[lang]}
                      </span>
                      <h2 className="text-3xl font-bold text-[#F5EFE2]">{activeMonument.title[lang]}</h2>
                      <p className="text-lg text-[#D4AF37] font-medium">{activeMonument.subtitle[lang]}</p>
                      <p className="text-[#F5EFE2]/80 leading-relaxed">{activeMonument.description[lang]}</p>
                      <div className="flex items-center gap-2 text-sm text-[#F5EFE2]/60">
                        <MapPin className="w-4 h-4 text-[#D4AF37]" />
                        <span>{activeMonument.location[lang]}</span>
                      </div>
                    </div>
                    <div className="relative h-64 rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
                      <SafeImage
                        src={activeMonument.coverImage}
                        alt={activeMonument.title[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[#F5EFE2] mt-8 mb-4">
                  {isAr ? 'معرض الصور الفوتوغرافية الحقيقية' : 'Authentic Photographic Gallery'} ({activeMonument.photos.length})
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {activeMonument.photos.map((photo, idx) => (
                    <div
                      key={photo.id}
                      onClick={() => openLightbox(activeMonument.photos, idx)}
                      className="bg-[#151922] border border-[#2A3447] rounded-xl overflow-hidden hover:border-[#D4AF37]/50 transition-all cursor-pointer group flex flex-col shadow-lg"
                    >
                      <div className="relative h-48 overflow-hidden bg-black">
                        <SafeImage
                          src={photo.src}
                          fallbackSrc={activeMonument.coverImage}
                          alt={photo.title[lang]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] text-[#D4AF37]">
                          {photo.license}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <h4 className="font-bold text-[#F5EFE2] text-sm line-clamp-1 group-hover:text-[#D4AF37]">
                            {photo.title[lang]}
                          </h4>
                          <p className="text-xs text-[#F5EFE2]/70 line-clamp-2 mt-1">
                            {photo.description[lang]}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/50">
                          <span>{photo.attribution}</span>
                          <span className="text-[#D4AF37]">{isAr ? 'تكبير' : 'Zoom'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMonuments.map((monument) => (
                  <div
                    key={monument.id}
                    onClick={() => setActiveMonument(monument)}
                    className="bg-[#151922] border border-[#2A3447] rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition-all cursor-pointer group flex flex-col shadow-xl hover:shadow-2xl"
                  >
                    <div className="relative h-56 overflow-hidden bg-black">
                      <SafeImage
                        src={monument.coverImage}
                        alt={monument.title[lang]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151922] via-transparent to-transparent opacity-80" />
                      <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                        {monument.era[lang]}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#F5EFE2] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                          {monument.title[lang]}
                        </h3>
                        <p className="text-sm text-[#F5EFE2]/70 line-clamp-2 mt-2">
                          {monument.description[lang]}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-[#2A3447] flex items-center justify-between text-xs text-[#F5EFE2]/60">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {monument.location[lang]}
                        </span>
                        <span className="text-[#D4AF37] font-bold group-hover:underline">
                          {monument.photos.length} {isAr ? 'صورة ↗' : 'Photos ↗'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && currentPhotosList.length > 0 && (
        <EraPhotoLightbox
          photos={currentPhotosList}
          initialIndex={currentPhotoIndex}
          eraTitle={activeMonument ? activeMonument.title[lang] : (isAr ? 'المتحف المصري بالتحرير' : 'Egyptian Museum Tahrir')}
          onClose={() => setLightboxOpen(false)}
          lang={lang}
        />
      )}
    </div>
  );
};
export default GalleriesPage;
